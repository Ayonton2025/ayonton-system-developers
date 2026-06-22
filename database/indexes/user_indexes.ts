import { Db } from 'mongodb';

export const createUserIndexes = async (db: Db): Promise<void> => {
  try {
    console.log('Creating user indexes...');

    // Unique email index
    await db.collection('users').createIndex(
      { email: 1 },
      { 
        unique: true,
        name: 'email_unique',
        background: true
      }
    );

    // Role-based query index
    await db.collection('users').createIndex(
      { role: 1, isActive: 1 },
      {
        name: 'role_active',
        background: true
      }
    );

    // Search index for user search functionality
    await db.collection('users').createIndex(
      { 
        name: 'text',
        email: 'text',
        'profile.company': 'text'
      },
      {
        name: 'user_search',
        background: true,
        weights: {
          name: 10,
          email: 5,
          'profile.company': 3
        }
      }
    );

    // Date-based queries
    await db.collection('users').createIndex(
      { createdAt: -1 },
      {
        name: 'created_desc',
        background: true
      }
    );

    // Last login for active user tracking
    await db.collection('users').createIndex(
      { lastLogin: -1 },
      {
        name: 'last_login_desc',
        background: true
      }
    );

    console.log('✅ User indexes created successfully');

  } catch (error: any) {
    console.error('❌ User indexes creation failed:', error.message || error);
    throw error;
  }
};

export const getUserIndexStats = async (db: Db): Promise<any> => {
  try {
    const stats = await db.collection('users').indexes();
    
    const indexStats = {
      totalIndexes: stats.length,
      indexes: stats.map((index: any) => ({
        name: index.name,
        key: index.key,
        unique: index.unique || false,
        sparse: index.sparse || false,
        background: index.background || false,
        textIndex: index.weights ? true : false
      }))
    };

    console.log(`User index statistics retrieved. Total indexes: ${stats.length}`);
    return indexStats;

  } catch (error: any) {
    console.error('Error getting user index stats:', error.message || error);
    return null;
  }
};