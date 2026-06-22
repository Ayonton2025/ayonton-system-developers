import { Db } from 'mongodb';

export const createProjectIndexes = async (db: Db): Promise<void> => {
  try {
    console.log('Creating project indexes...');

    // Primary index for client project queries
    await db.collection('projects').createIndex(
      { 
        'client.userId': 1, 
        createdAt: -1 
      },
      {
        name: 'client_user_created_desc',
        background: true
      }
    );

    // Status-based queries with date sorting
    await db.collection('projects').createIndex(
      { 
        status: 1, 
        updatedAt: -1 
      },
      {
        name: 'status_updated_desc',
        background: true
      }
    );

    // Team member assignment queries
    await db.collection('projects').createIndex(
      { 
        'team.userId': 1, 
        status: 1 
      },
      {
        name: 'team_member_status',
        background: true,
        sparse: true // Allow projects without team assignments
      }
    );

    // Timeline and deadline queries
    await db.collection('projects').createIndex(
      { 
        'timeline.endDate': 1, 
        status: 1 
      },
      {
        name: 'end_date_status',
        background: true,
        partialFilterExpression: { 
          status: { $in: ['active', 'on-hold'] } 
        }
      }
    );

    // Budget range queries
    await db.collection('projects').createIndex(
      { 
        'budget.amount': 1, 
        'budget.currency': 1 
      },
      {
        name: 'budget_amount_currency',
        background: true
      }
    );

    // Technology stack search
    await db.collection('projects').createIndex(
      { 
        technologies: 1 
      },
      {
        name: 'technologies',
        background: true
      }
    );

    // Full-text search for project discovery
    await db.collection('projects').createIndex(
      { 
        title: 'text',
        description: 'text',
        'client.company': 'text'
      },
      {
        name: 'project_search',
        background: true,
        weights: {
          title: 10,
          description: 5,
          'client.company': 3
        },
        default_language: 'english'
      }
    );

    // Payment status and project status combo
    await db.collection('projects').createIndex(
      { 
        paymentStatus: 1, 
        status: 1 
      },
      {
        name: 'payment_project_status',
        background: true
      }
    );

    // Milestone due date queries
    await db.collection('projects').createIndex(
      { 
        'timeline.milestones.dueDate': 1 
      },
      {
        name: 'milestone_due_dates',
        background: true,
        sparse: true
      }
    );

    // Client company and status queries
    await db.collection('projects').createIndex(
      { 
        'client.company': 1, 
        status: 1 
      },
      {
        name: 'client_company_status',
        background: true,
        collation: { locale: 'en', strength: 2 } // Case insensitive
      }
    );

    // Date range queries for reporting
    await db.collection('projects').createIndex(
      { 
        createdAt: 1 
      },
      {
        name: 'created_asc',
        background: true
      }
    );

    // Complex query for admin dashboard
    await db.collection('projects').createIndex(
      { 
        status: 1,
        'budget.amount': 1,
        createdAt: -1,
        'client.userId': 1
      },
      {
        name: 'admin_dashboard_complex',
        background: true
      }
    );

    // Real-time project monitoring
    await db.collection('projects').createIndex(
      { 
        status: 1, 
        'timeline.endDate': 1 
      },
      {
        name: 'status_end_date_monitoring',
        background: true,
        partialFilterExpression: { 
          status: 'active',
          'timeline.endDate': { $exists: true }
        }
      }
    );

    console.log('✅ Project indexes created successfully');

  } catch (error: any) {
    console.error('❌ Project indexes creation failed:', error.message || error);
    throw error;
  }
};

export const createProjectGeospatialIndexes = async (db: Db): Promise<void> => {
  try {
    console.log('Creating project geospatial indexes...');

    // If you add location data to projects in the future
    await db.collection('projects').createIndex(
      { 
        'client.location': '2dsphere' 
      },
      {
        name: 'client_location_geo',
        background: true,
        sparse: true // Allow projects without location data
      }
    );

    console.log('✅ Project geospatial indexes created');

  } catch (error: any) {
    console.error('❌ Project geospatial indexes creation failed:', error.message || error);
    throw error;
  }
};

export const getProjectIndexStats = async (db: Db): Promise<any> => {
  try {
    const stats = await db.collection('projects').indexes();
    
    const indexStats = {
      totalIndexes: stats.length,
      indexes: stats.map((index: any) => ({
        name: index.name,
        key: index.key,
        unique: index.unique || false,
        sparse: index.sparse || false,
        background: index.background || false,
        textIndex: index.weights ? true : false,
        geoIndex: index['2dsphereIndex'] || false
      }))
    };

    console.log(`Project index statistics retrieved. Total indexes: ${stats.length}`);
    return indexStats;

  } catch (error: any) {
    console.error('Error getting project index stats:', error.message || error);
    return null;
  }
};

export const optimizeProjectPerformance = async (db: Db): Promise<void> => {
  try {
    console.log('Optimizing project query performance...');

    // Compound index for project listing with filters
    await db.collection('projects').createIndex(
      { 
        status: 1,
        'budget.currency': 1,
        createdAt: -1,
        technologies: 1
      },
      {
        name: 'project_listing_optimized',
        background: true
      }
    );

    // Index for project analytics and reporting
    await db.collection('projects').createIndex(
      { 
        status: 1,
        paymentStatus: 1,
        'timeline.startDate': 1,
        'timeline.endDate': 1
      },
      {
        name: 'project_analytics_comprehensive',
        background: true
      }
    );

    // Index for team performance tracking
    await db.collection('projects').createIndex(
      { 
        'team.userId': 1,
        status: 1,
        'timeline.endDate': 1
      },
      {
        name: 'team_performance_tracking',
        background: true
      }
    );

    console.log('✅ Project performance optimization completed');

  } catch (error: any) {
    console.error('❌ Project performance optimization failed:', error.message || error);
    throw error;
  }
};

export const createProjectTTLIndexes = async (db: Db): Promise<void> => {
  try {
    console.log('Creating project TTL indexes...');

    // Auto-archive completed projects after 2 years
    await db.collection('projects').createIndex(
      { 
        'metadata.archivedAt': 1 
      },
      {
        name: 'project_auto_archive',
        background: true,
        expireAfterSeconds: 63072000, // 2 years in seconds
        partialFilterExpression: { 
          status: 'completed',
          'metadata.archivedAt': { $exists: true }
        }
      }
    );

    // Auto-clean draft projects after 30 days
    await db.collection('projects').createIndex(
      { 
        createdAt: 1 
      },
      {
        name: 'draft_project_cleanup',
        background: true,
        expireAfterSeconds: 2592000, // 30 days
        partialFilterExpression: { 
          status: 'draft' 
        }
      }
    );

    console.log('✅ Project TTL indexes created successfully');

  } catch (error: any) {
    console.error('❌ Project TTL indexes creation failed:', error.message || error);
    throw error;
  }
};