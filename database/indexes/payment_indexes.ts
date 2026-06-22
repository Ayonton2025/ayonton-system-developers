import { Db } from 'mongodb';

export const createPaymentIndexes = async (db: Db): Promise<void> => {
  try {
    console.log('Creating payment indexes...');

    // Primary index for payment queries by user and date
    await db.collection('payments').createIndex(
      { 
        user: 1, 
        createdAt: -1 
      },
      {
        name: 'user_created_desc',
        background: true,
        partialFilterExpression: { status: { $in: ['completed', 'pending'] } }
      }
    );

    // Provider reference index (unique for idempotency)
    await db.collection('payments').createIndex(
      { 
        provider: 1, 
        providerReference: 1 
      },
      {
        name: 'provider_reference_unique',
        unique: true,
        sparse: true, // Allow null for pending payments
        background: true
      }
    );

    // Status and date index for dashboard queries
    await db.collection('payments').createIndex(
      { 
        status: 1, 
        completedAt: -1 
      },
      {
        name: 'status_completed_desc',
        background: true,
        partialFilterExpression: { 
          status: { $in: ['completed', 'failed', 'refunded'] },
          completedAt: { $exists: true }
        }
      }
    );

    // Project-based payment queries
    await db.collection('payments').createIndex(
      { 
        project: 1, 
        status: 1 
      },
      {
        name: 'project_status',
        background: true,
        sparse: true // Allow payments without projects
      }
    );

    // Payment method and currency analytics
    await db.collection('payments').createIndex(
      { 
        paymentMethod: 1, 
        currency: 1, 
        createdAt: -1 
      },
      {
        name: 'method_currency_created_desc',
        background: true
      }
    );

    // Amount range queries for reporting
    await db.collection('payments').createIndex(
      { 
        amount: 1, 
        currency: 1 
      },
      {
        name: 'amount_currency',
        background: true
      }
    );

    // Service type and date for service analytics
    await db.collection('payments').createIndex(
      { 
        serviceType: 1, 
        createdAt: -1 
      },
      {
        name: 'service_type_created_desc',
        background: true
      }
    );

    // Composite index for admin dashboard
    await db.collection('payments').createIndex(
      { 
        status: 1, 
        provider: 1, 
        createdAt: -1 
      },
      {
        name: 'status_provider_created_desc',
        background: true
      }
    );

    // Refund tracking index
    await db.collection('payments').createIndex(
      { 
        refundedAmount: 1, 
        status: 1 
      },
      {
        name: 'refund_tracking',
        background: true,
        partialFilterExpression: { 
          refundedAmount: { $gt: 0 } 
        }
      }
    );

    // Metadata search index for custom fields
    await db.collection('payments').createIndex(
      { 
        'metadata.clientNote': 'text',
        'metadata.customField': 'text'
      },
      {
        name: 'metadata_search',
        background: true,
        weights: {
          'metadata.clientNote': 10,
          'metadata.customField': 5
        },
        default_language: 'english'
      }
    );

    // Date range queries for financial reporting
    await db.collection('payments').createIndex(
      { 
        completedAt: 1 
      },
      {
        name: 'completed_asc',
        background: true,
        partialFilterExpression: { 
          completedAt: { $exists: true } 
        }
      }
    );

    // Real-time payment monitoring
    await db.collection('payments').createIndex(
      { 
        status: 1, 
        updatedAt: -1 
      },
      {
        name: 'status_updated_desc',
        background: true,
        expireAfterSeconds: 2592000 // Auto-delete failed payments after 30 days
      }
    );

    console.log('✅ Payment indexes created successfully');

  } catch (error: any) {
    console.error('❌ Payment indexes creation failed:', error.message || error);
    throw error;
  }
};

export const getPaymentIndexStats = async (db: Db): Promise<any> => {
  try {
    const stats = await db.collection('payments').indexes();
    
    const indexStats = {
      totalIndexes: stats.length,
      indexes: stats.map((index: any) => ({
        name: index.name,
        key: index.key,
        unique: index.unique || false,
        sparse: index.sparse || false,
        background: index.background || false
      }))
    };

    console.log(`Payment index statistics retrieved. Total indexes: ${stats.length}`);
    return indexStats;

  } catch (error: any) {
    console.error('Error getting payment index stats:', error.message || error);
    return null;
  }
};

export const optimizePaymentQueries = async (db: Db): Promise<void> => {
  try {
    console.log('Optimizing payment queries...');

    // Create compound index for common payment report queries
    await db.collection('payments').createIndex(
      { 
        status: 1,
        currency: 1,
        completedAt: -1,
        amount: 1
      },
      {
        name: 'payment_reports_optimized',
        background: true,
        partialFilterExpression: { 
          status: 'completed',
          completedAt: { $exists: true }
        }
      }
    );

    // Index for reconciliation queries
    await db.collection('payments').createIndex(
      { 
        provider: 1,
        providerReference: 1,
        completedAt: 1
      },
      {
        name: 'reconciliation_queries',
        background: true
      }
    );

    console.log('✅ Payment query optimization completed');

  } catch (error: any) {
    console.error('❌ Payment query optimization failed:', error.message || error);
    throw error;
  }
};