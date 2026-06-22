// C:\Users\User\Documents\ayonton-system-developers\database\indexes\indexManager.ts

export class IndexManager {
  private db: any;

  constructor(db: any) {
    this.db = db;
  }

  public async createAllIndexes(): Promise<void> {
    try {
      console.log('Starting creation of all database indexes...');

      // Create basic indexes
      await this.createUserIndexes();
      await this.createProjectIndexes();
      await this.createPaymentIndexes();

      console.log('✅ All database indexes created successfully');

    } catch (error) {
      console.error('❌ Failed to create all indexes:', error);
      throw error;
    }
  }

  private async createUserIndexes(): Promise<void> {
    await this.db.collection('users').createIndex({ email: 1 }, { unique: true, name: 'email_unique' });
    await this.db.collection('users').createIndex({ role: 1, isActive: 1 }, { name: 'role_active' });
    await this.db.collection('users').createIndex({ createdAt: -1 }, { name: 'created_desc' });
  }

  private async createProjectIndexes(): Promise<void> {
    await this.db.collection('projects').createIndex({ 'client.userId': 1, createdAt: -1 }, { name: 'client_user_created_desc' });
    await this.db.collection('projects').createIndex({ status: 1, updatedAt: -1 }, { name: 'status_updated_desc' });
    await this.db.collection('projects').createIndex({ 'timeline.endDate': 1, status: 1 }, { name: 'end_date_status' });
  }

  private async createPaymentIndexes(): Promise<void> {
    await this.db.collection('payments').createIndex({ user: 1, createdAt: -1 }, { name: 'user_created_desc' });
    await this.db.collection('payments').createIndex({ status: 1, completedAt: -1 }, { name: 'status_completed_desc' });
  }
}

// Export singleton instance
let indexManager: IndexManager;

export const getIndexManager = (db: any): IndexManager => {
  if (!indexManager) {
    indexManager = new IndexManager(db);
  }
  return indexManager;
};