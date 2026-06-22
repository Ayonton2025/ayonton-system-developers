// Database-specific logger for migrations and seeds
export const logger = {
  info: (message: string, ...args: any[]): void => {
    console.log(`[${new Date().toISOString()}] DB INFO: ${message}`, ...args);
  },
  error: (message: string, ...args: any[]): void => {
    console.error(`[${new Date().toISOString()}] DB ERROR: ${message}`, ...args);
  },
  warn: (message: string, ...args: any[]): void => {
    console.warn(`[${new Date().toISOString()}] DB WARN: ${message}`, ...args);
  },
  debug: (message: string, ...args: any[]): void => {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[${new Date().toISOString()}] DB DEBUG: ${message}`, ...args);
    }
  }
};

// Migration-specific logger
export const migrationLogger = {
  start: (migrationName: string): void => {
    logger.info(`🚀 Starting migration: ${migrationName}`);
  },
  success: (migrationName: string): void => {
    logger.info(`✅ Migration completed: ${migrationName}`);
  },
  error: (migrationName: string, error: any): void => {
    logger.error(`❌ Migration failed: ${migrationName}`, error);
  }
};

// Seed-specific logger
export const seedLogger = {
  start: (seedName: string): void => {
    logger.info(`🌱 Starting seed: ${seedName}`);
  },
  success: (seedName: string): void => {
    logger.info(`✅ Seed completed: ${seedName}`);
  },
  error: (seedName: string, error: any): void => {
    logger.error(`❌ Seed failed: ${seedName}`, error);
  }
};