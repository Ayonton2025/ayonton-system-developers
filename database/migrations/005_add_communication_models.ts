// database/migrations/005_add_communication_models.ts
import { Db } from 'mongodb';
import { migrationLogger } from '../utils/logger';

export const up = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('005_add_communication_models');

    // Create Messages collection
    await db.createCollection('messages', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['senderId', 'content', 'type'],
          properties: {
            senderId: { bsonType: 'objectId' },
            content: { bsonType: 'string' },
            type: { 
              enum: ['text', 'file', 'system'] 
            }
          }
        }
      }
    });

    // Create Notifications collection
    await db.createCollection('notifications', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['userId', 'type', 'title', 'message'],
          properties: {
            userId: { bsonType: 'objectId' },
            type: { 
              enum: ['project', 'task', 'payment', 'message', 'system'] 
            },
            title: { bsonType: 'string' },
            message: { bsonType: 'string' }
          }
        }
      }
    });

    // Create Comments collection
    await db.createCollection('comments', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['content', 'authorId'],
          properties: {
            content: { bsonType: 'string' },
            authorId: { bsonType: 'objectId' }
          }
        }
      }
    });

    // Create indexes
    await db.collection('messages').createIndex({ senderId: 1, receiverId: 1, createdAt: -1 });
    await db.collection('messages').createIndex({ projectId: 1, createdAt: -1 });
    
    await db.collection('notifications').createIndex({ userId: 1, read: 1, createdAt: -1 });
    await db.collection('notifications').createIndex({ createdAt: 1 }, { expireAfterSeconds: 2592000 });
    
    await db.collection('comments').createIndex({ projectId: 1, createdAt: -1 });
    await db.collection('comments').createIndex({ taskId: 1, createdAt: -1 });

    migrationLogger.success('005_add_communication_models');
  } catch (error) {
    migrationLogger.error('005_add_communication_models', error);
    throw error;
  }
};

export const down = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('Rolling back 005_add_communication_models');
    
    await db.collection('messages').drop();
    await db.collection('notifications').drop();
    await db.collection('comments').drop();
    
    migrationLogger.success('Rollback 005_add_communication_models completed');
  } catch (error) {
    migrationLogger.error('Rollback 005_add_communication_models failed', error);
    throw error;
  }
};