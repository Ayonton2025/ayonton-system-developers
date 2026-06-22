import mongoose from 'mongoose';
import { logger } from '../utils/logger'; // FIXED: Changed import path

class Database {
  private static instance: Database;
  private isConnected: boolean = false;

  private constructor() {}

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public async connect(): Promise<void> {
    if (this.isConnected) {
      logger.info('Database already connected'); // FIXED: Using logger
      return;
    }

    try {
      const mongoUri = this.getMongoURI();
      
      const options = {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        bufferCommands: false,
      };

      logger.info(`Connecting to MongoDB at: ${mongoUri.substring(0, 50)}...`); // FIXED: Using logger
      await mongoose.connect(mongoUri, options as mongoose.ConnectOptions);

      this.isConnected = true;
      logger.info('✅ MongoDB connected successfully'); // FIXED: Using logger

      // Set up event listeners
      this.setupEventListeners();

    } catch (error: any) {
      logger.error('❌ MongoDB connection error:', error.message); // FIXED: Using logger
      process.exit(1);
    }
  }

  public async disconnect(): Promise<void> {
    if (!this.isConnected) {
      logger.info('Database not connected, skipping disconnect'); // FIXED: Using logger
      return;
    }

    try {
      await mongoose.disconnect();
      this.isConnected = false;
      logger.info('✅ MongoDB disconnected successfully'); // FIXED: Using logger
    } catch (error: any) {
      logger.error('❌ MongoDB disconnection error:', error.message); // FIXED: Using logger
    }
  }

  public getConnection(): mongoose.Connection {
    return mongoose.connection;
  }

  public isDBConnected(): boolean {
    return this.isConnected;
  }

  private getMongoURI(): string {
    const env = (process.env.NODE_ENV as string) || 'development';

    switch (env) {
      case 'production':
        return process.env.MONGODB_URI_PROD || 
              process.env.MONGODB_URI || 'mongodb://localhost:27017/ayonton_production';

      case 'staging':
        return process.env.MONGODB_URI_STAGING || 
              process.env.MONGODB_URI || 'mongodb://localhost:27017/ayonton_staging';

      case 'test':
        return process.env.MONGODB_URI_TEST || 'mongodb://localhost:27017/ayonton_test';

      default:
        return process.env.MONGODB_URI || 'mongodb://localhost:27017/ayonton_development';
    }
  }


  private setupEventListeners(): void {
    const connection = mongoose.connection;

    connection.on('connected', () => {
      logger.info('Mongoose connected to DB'); // FIXED: Using logger
    });

    connection.on('error', (err: any) => {
      logger.error('Mongoose connection error:', err); // FIXED: Using logger
    });

    connection.on('disconnected', () => {
      logger.warn('Mongoose disconnected from DB'); // FIXED: Using logger
      this.isConnected = false;
    });

    process.on('SIGINT', async () => {
      logger.info('SIGINT received, disconnecting database...'); // FIXED: Using logger
      await this.disconnect();
      process.exit(0);
    });
  }

  public async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    
    try {
      // Simple ping command to check database responsiveness
      const db = mongoose.connection.db;
      if (!db) {
        throw new Error('Database connection not established');
      }
      await db.admin().ping();
      const latency = Date.now() - start;
      
      logger.info(`Database health check passed - Latency: ${latency}ms`); // FIXED: Using logger
      return {
        status: 'healthy',
        latency
      };
    } catch (error: any) {
      logger.error('Database health check failed:', error.message); // FIXED: Using logger
      return {
        status: 'unhealthy',
        latency: -1
      };
    }
  }
}

export default Database.getInstance();