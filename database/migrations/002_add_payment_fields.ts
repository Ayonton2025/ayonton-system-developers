import { Db } from 'mongodb';
import { logger, migrationLogger } from '../utils/logger'; // FIXED: Changed import path

export const up = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('002_add_payment_fields'); // FIXED: Using migrationLogger

    // Add new fields to payments collection
    await db.collection('payments').updateMany(
      {},
      [
        {
          $set: {
            providerResponse: {},
            metadata: {},
            refundedAmount: 0,
            refundReason: null
          }
        }
      ]
    );

    // Create new indexes for payment queries
    await db.collection('payments').createIndex({ completedAt: 1 });
    await db.collection('payments').createIndex({ 'metadata.projectId': 1 });

    migrationLogger.success('002_add_payment_fields'); // FIXED: Using migrationLogger
  } catch (error) {
    migrationLogger.error('002_add_payment_fields', error); // FIXED: Using migrationLogger
    throw error;
  }
};

export const down = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('Rolling back 002_add_payment_fields'); // FIXED: Using migrationLogger

    // Remove the added fields
    await db.collection('payments').updateMany(
      {},
      {
        $unset: {
          providerResponse: "",
          metadata: "",
          refundedAmount: "",
          refundReason: ""
        }
      }
    );

    // Drop the indexes
    await db.collection('payments').dropIndex('completedAt_1');
    await db.collection('payments').dropIndex('metadata.projectId_1');

    migrationLogger.success('Rollback 002_add_payment_fields completed'); // FIXED: Using migrationLogger
  } catch (error) {
    migrationLogger.error('Rollback 002_add_payment_fields failed', error); // FIXED: Using migrationLogger
    throw error;
  }
};