import { Db } from 'mongodb';
import { logger, migrationLogger } from '../utils/logger'; // FIXED: Changed import path

export const up = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('003_add_audit_fields'); // FIXED: Using migrationLogger

    // Add audit fields to all collections
    const collections = ['users', 'projects', 'payments', 'services', 'invoices'];
    
    for (const collectionName of collections) {
      await db.collection(collectionName).updateMany(
        {},
        [
          {
            $set: {
              updatedAt: '$createdAt',
              createdBy: null,
              updatedBy: null
            }
          }
        ]
      );
    }

    // Create updatedAt index for better query performance
    await db.collection('projects').createIndex({ updatedAt: -1 });
    await db.collection('payments').createIndex({ updatedAt: -1 });

    migrationLogger.success('003_add_audit_fields'); // FIXED: Using migrationLogger
  } catch (error) {
    migrationLogger.error('003_add_audit_fields', error); // FIXED: Using migrationLogger
    throw error;
  }
};

export const down = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('Rolling back 003_add_audit_fields'); // FIXED: Using migrationLogger

    // Remove audit fields from all collections
    const collections = ['users', 'projects', 'payments', 'services', 'invoices'];
    
    for (const collectionName of collections) {
      await db.collection(collectionName).updateMany(
        {},
        {
          $unset: {
            updatedAt: "",
            createdBy: "",
            updatedBy: ""
          }
        }
      );
    }

    // Drop the indexes
    await db.collection('projects').dropIndex('updatedAt_-1');
    await db.collection('payments').dropIndex('updatedAt_-1');

    migrationLogger.success('Rollback 003_add_audit_fields completed'); // FIXED: Using migrationLogger
  } catch (error) {
    migrationLogger.error('Rollback 003_add_audit_fields failed', error); // FIXED: Using migrationLogger
    throw error;
  }
};