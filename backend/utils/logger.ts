// Simple logger for database operations
export const logger = {
  info: (message: string, ...args: any[]): void => {
    console.log(`[${new Date().toISOString()}] DB INFO: ${message}`, ...args);
  },
  
  error: (message: string, ...args: any[]): void => {
    console.error(`[${new Date().toISOString()}] DB ERROR: ${message}`, ...args);
  },
  
  warn: (message: string, ...args: any[]): void => {
    console.warn(`[${new Date().toISOString()}] DB WARN: ${message}`, ...args);
  }
};