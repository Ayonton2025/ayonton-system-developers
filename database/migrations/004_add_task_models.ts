// database/migrations/004_add_task_models.ts
import { Db } from 'mongodb';
import { migrationLogger } from '../utils/logger';

export const up = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('004_add_task_models');

    // Create Tasks collection
    await db.createCollection('tasks', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['title', 'projectId', 'status', 'reporterId'],
          properties: {
            title: { bsonType: 'string' },
            projectId: { bsonType: 'objectId' },
            status: { 
              enum: ['todo', 'in-progress', 'review', 'done'] 
            },
            priority: { 
              enum: ['low', 'medium', 'high', 'critical'] 
            },
            assigneeId: { bsonType: 'objectId' },
            reporterId: { bsonType: 'objectId' }
          }
        }
      }
    });

    // Create TimeEntries collection
    await db.createCollection('timeentries', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['userId', 'projectId', 'description', 'startTime', 'status'],
          properties: {
            userId: { bsonType: 'objectId' },
            projectId: { bsonType: 'objectId' },
            description: { bsonType: 'string' },
            startTime: { bsonType: 'date' },
            status: { 
              enum: ['running', 'paused', 'stopped'] 
            }
          }
        }
      }
    });

    // Create indexes
    await db.collection('tasks').createIndex({ projectId: 1, status: 1 });
    await db.collection('tasks').createIndex({ assigneeId: 1, status: 1 });
    await db.collection('tasks').createIndex({ dueDate: 1 });
    
    await db.collection('timeentries').createIndex({ userId: 1, startTime: -1 });
    await db.collection('timeentries').createIndex({ projectId: 1, status: 1 });

    migrationLogger.success('004_add_task_models');
  } catch (error) {
    migrationLogger.error('004_add_task_models', error);
    throw error;
  }
};

export const down = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('Rolling back 004_add_task_models');
    
    await db.collection('tasks').drop();
    await db.collection('timeentries').drop();
    
    migrationLogger.success('Rollback 004_add_task_models completed');
  } catch (error) {
    migrationLogger.error('Rollback 004_add_task_models failed', error);
    throw error;
  }
};