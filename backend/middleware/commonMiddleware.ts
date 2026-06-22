// C:\Users\User\Documents\ayonton-system-developers\backend\middleware\commonMiddleware.ts
import { 
  securityHeaders, 
  sqlInjectionProtection, 
  xssProtection,
  requestSizeLimit,
  securityMonitor
} from './securityMiddleware';
import { generalLimiter } from './rateLimitMiddleware';

// Simple logging function since logger might not be available
const simpleLogger = {
  info: (message: string, data: any) => {
    console.log(`[INFO] ${message}:`, data);
  }
};

// Common middleware stack for all routes
const commonMiddleware = [
  securityHeaders,
  requestSizeLimit('10mb'),
  sqlInjectionProtection,
  xssProtection,
  securityMonitor,
  // Simple request logging middleware
  (req: any, res: any, next: any) => {
    const start = Date.now();
    const originalEnd = res.end;
    
    res.end = function(chunk: any, encoding: any) {
      const duration = Date.now() - start;
      simpleLogger.info('HTTP Request', {
        method: req.method,
        url: req.originalUrl,
        ip: req.ip,
        duration: `${duration}ms`,
        statusCode: res.statusCode
      });
      
      originalEnd.call(this, chunk, encoding);
    };
    
    next();
  },
  generalLimiter
];

export default commonMiddleware;

// Auth-required middleware combination
export const authMiddlewareStack = [
  ...commonMiddleware,
  require('./authMiddleware').authenticate,
  require('./authMiddleware').requireEmailVerification
];

// Admin-only middleware combination
export const adminMiddlewareStack = [
  ...authMiddlewareStack,
  require('./authMiddleware').authorize('admin')
];

// Webhook middleware combination
export const webhookMiddlewareStack = [
  requestSizeLimit('5mb'),
  require('./rateLimitMiddleware').webhookLimiter
];