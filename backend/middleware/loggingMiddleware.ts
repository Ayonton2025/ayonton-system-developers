import { Request, Response, NextFunction } from 'express';
import winston from 'winston';
import morgan from 'morgan';
import path from 'path';
import fs from 'fs';

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Configure Winston logger
export const logger = winston.createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss'
    }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json()
  ),
  defaultMeta: { service: 'ayonton-backend' },
  transports: [
    // Write all logs with importance level of 'error' or less to error.log
    new winston.transports.File({ 
      filename: path.join(logsDir, 'error.log'), 
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5
    }),
    // Write all logs with importance level of 'info' or less to combined.log
    new winston.transports.File({ 
      filename: path.join(logsDir, 'combined.log'),
      maxsize: 5242880, // 5MB
      maxFiles: 5
    }),
    // Also log to console in development
    ...(process.env.NODE_ENV !== 'production' ? [
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.simple()
        )
      })
    ] : [])
  ]
});

// HTTP request logging middleware using Morgan
export const httpLogger = morgan(
  process.env.NODE_ENV === 'production' ? 'combined' : 'dev',
  {
    stream: {
      write: (message: string) => {
        logger.info(message.trim());
      }
    }
  }
);

// Database logger (for your migrations/seeds)
export const dbLogger = {
  info: (message: string, ...args: any[]): void => {
    logger.info(`[DB] ${message}`, ...args);
  },
  error: (message: string, ...args: any[]): void => {
    logger.error(`[DB] ${message}`, ...args);
  },
  warn: (message: string, ...args: any[]): void => {
    logger.warn(`[DB] ${message}`, ...args);
  }
};

// API logger for structured API logging
export const apiLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  
  // Log request start
  const logData: any = {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get('user-agent')
  };

  // Safely check for user data
  if ((req as any).user) {
    logData.userId = (req as any).user._id;
    logData.userRole = (req as any).user.role;
  }

  logger.info('API Request Started', logData);

  // Capture response finish
  res.on('finish', () => {
    const duration = Date.now() - start;
    
    const responseLogData: any = {
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip
    };

    if ((req as any).user) {
      responseLogData.userId = (req as any).user._id;
      responseLogData.userRole = (req as any).user.role;
    }

    if (res.statusCode >= 400) {
      logger.warn('API Error Response', responseLogData);
    } else {
      logger.info('API Request Completed', responseLogData);
    }
  });

  next();
};

// Audit logger for sensitive operations
export const auditLogger = {
  user: {
    login: (userId: string, ip: string, success: boolean) => {
      logger.info('User Login', { 
        userId, 
        ip, 
        success,
        timestamp: new Date().toISOString()
      });
    },
    register: (userId: string, email: string, ip: string) => {
      logger.info('User Registration', { 
        userId, 
        email, 
        ip,
        timestamp: new Date().toISOString()
      });
    },
    passwordChange: (userId: string, ip: string) => {
      logger.info('Password Change', { 
        userId, 
        ip,
        timestamp: new Date().toISOString()
      });
    }
  },
  payment: {
    created: (paymentId: string, userId: string, amount: number, currency: string) => {
      logger.info('Payment Created', { 
        paymentId, 
        userId, 
        amount, 
        currency,
        timestamp: new Date().toISOString()
      });
    },
    completed: (paymentId: string, userId: string, amount: number, provider: string) => {
      logger.info('Payment Completed', { 
        paymentId, 
        userId, 
        amount, 
        provider,
        timestamp: new Date().toISOString()
      });
    },
    failed: (paymentId: string, userId: string, amount: number, reason: string) => {
      logger.error('Payment Failed', { 
        paymentId, 
        userId, 
        amount, 
        reason,
        timestamp: new Date().toISOString()
      });
    }
  },
  project: {
    created: (projectId: string, userId: string, title: string, budget: number) => {
      logger.info('Project Created', { 
        projectId, 
        userId, 
        title, 
        budget,
        timestamp: new Date().toISOString()
      });
    },
    statusChanged: (projectId: string, oldStatus: string, newStatus: string, changedBy: string) => {
      logger.info('Project Status Changed', { 
        projectId, 
        oldStatus, 
        newStatus, 
        changedBy,
        timestamp: new Date().toISOString()
      });
    }
  },
  admin: {
    action: (adminId: string, action: string, target: string, details: any) => {
      logger.info('Admin Action', { 
        adminId, 
        action, 
        target, 
        details,
        timestamp: new Date().toISOString()
      });
    }
  }
};

// Error logger wrapper
export const errorLogger = (error: any, context?: string) => {
  logger.error(`Error${context ? ` in ${context}` : ''}:`, {
    message: error.message,
    stack: error.stack,
    code: error.code,
    name: error.name,
    timestamp: new Date().toISOString()
  });
};

// Performance logger
export const performanceLogger = {
  start: (operation: string) => {
    const startTime = Date.now();
    return {
      end: () => {
        const duration = Date.now() - startTime;
        logger.debug(`Performance: ${operation}`, {
          operation,
          duration: `${duration}ms`,
          timestamp: new Date().toISOString()
        });
        return duration;
      }
    };
  }
};

// Export a simple logger for backward compatibility
export const simpleLogger = {
  info: (message: string, ...args: any[]): void => {
    console.log(`[${new Date().toISOString()}] INFO: ${message}`, ...args);
  },
  error: (message: string, ...args: any[]): void => {
    console.error(`[${new Date().toISOString()}] ERROR: ${message}`, ...args);
  },
  warn: (message: string, ...args: any[]): void => {
    console.warn(`[${new Date().toISOString()}] WARN: ${message}`, ...args);
  }
};