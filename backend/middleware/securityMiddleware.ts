// C:\Users\User\Documents\ayonton-system-developers\backend\middleware\securityMiddleware.ts
import { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';
import { AppError } from './errorMiddleware';

// Enhanced security headers with Helmet
export const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      connectSrc: ["'self'", "https://api.paystack.co", "https://api.stripe.com", "https://api.flutterwave.com"]
    }
  },
  crossOriginEmbedderPolicy: false, // Allow embedding if needed
  crossOriginResourcePolicy: { policy: "cross-origin" } // Allow resources from other origins
});

// CORS configuration
export const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [
      'http://localhost:3000',
      'https://ayonton.com'
    ];
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
};

// SQL injection protection middleware
export const sqlInjectionProtection = (req: Request, _res: Response, next: NextFunction) => {
  const sqlKeywords = [
    'SELECT', 'INSERT', 'UPDATE', 'DELETE', 'DROP', 'UNION', 'OR', 'AND',
    'WHERE', 'FROM', 'TABLE', 'DATABASE', 'ALTER', 'CREATE', 'EXEC', 'SCRIPT'
  ];
  
  const checkObject = (obj: any): boolean => {
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key];
        
        if (typeof value === 'string') {
          const upperValue = value.toUpperCase();
          for (const keyword of sqlKeywords) {
            // Basic pattern matching for SQL injection attempts
            const pattern = new RegExp(`\\b${keyword}\\b`, 'i');
            if (pattern.test(upperValue) && (upperValue.includes("'") || upperValue.includes('"') || upperValue.includes('--'))) {
              return true;
            }
          }
        } else if (typeof value === 'object' && value !== null) {
          if (checkObject(value)) return true;
        }
      }
    }
    return false;
  };
  
  // Check query parameters, body, and params
  if (checkObject(req.query) || checkObject(req.body) || checkObject(req.params)) {
    console.warn('SQL injection attempt detected', {
      ip: req.ip,
      url: req.originalUrl,
      method: req.method
    });
    
    return next(new AppError('Malicious input detected', 400));
  }
  
  next();
};

// XSS protection middleware
export const xssProtection = (req: Request, _res: Response, next: NextFunction) => {
  const sanitize = (input: string): string => {
    return input
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  };
  
  const sanitizeObject = (obj: any): any => {
    if (typeof obj === 'string') {
      return sanitize(obj);
    } else if (Array.isArray(obj)) {
      return obj.map(sanitizeObject);
    } else if (typeof obj === 'object' && obj !== null) {
      const sanitized: any = {};
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          sanitized[key] = sanitizeObject(obj[key]);
        }
      }
      return sanitized;
    }
    return obj;
  };
  
  // Sanitize request body, query, and params
  if (req.body) req.body = sanitizeObject(req.body);
  if (req.query) req.query = sanitizeObject(req.query);
  if (req.params) req.params = sanitizeObject(req.params);
  
  next();
};

// Brute force protection
export const bruteForceProtection = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 requests per windowMs
  message: {
    status: 'error',
    message: 'Too many requests, please try again later.'
  },
  skip: (req: Request) => {
    // Skip for successful authentication or specific paths
    return req.originalUrl.includes('/health') || 
           (req.user && req.originalUrl.includes('/api/v1/'));
  }
});

// API key validation middleware
export const validateApiKey = (req: Request, _res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key'] || req.query.api_key;
  
  if (!apiKey) {
    return next(new AppError('API key required', 401));
  }
  
  // In a real application, you would validate against a database
  const validApiKeys = process.env.VALID_API_KEYS?.split(',') || [];
  
  if (!validApiKeys.includes(apiKey as string)) {
    console.warn('Invalid API key attempt', {
      ip: req.ip,
      apiKey: apiKey
    });
    
    return next(new AppError('Invalid API key', 401));
  }
  
  next();
};

// Request size limiting
export const requestSizeLimit = (limit: string = '10mb') => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const contentLength = parseInt(req.headers['content-length'] || '0');
    const maxSize = parseSize(limit);
    
    if (contentLength > maxSize) {
      return next(new AppError(`Request body too large. Maximum size is ${limit}`, 413));
    }
    
    next();
  };
};

// Helper function to parse size string (e.g., '10mb', '1gb')
const parseSize = (size: string): number => {
  const units: { [key: string]: number } = {
    b: 1,
    kb: 1024,
    mb: 1024 * 1024,
    gb: 1024 * 1024 * 1024
  };
  
  const match = size.match(/^(\d+)([a-z]+)$/i);
  if (!match) return parseInt(size);
  
  const [, value, unit] = match;
  const multiplier = units[unit.toLowerCase()] || 1;
  
  return parseInt(value) * multiplier;
};

// HTTPS enforcement (for production)
export const requireHTTPS = (req: Request, res: Response, next: NextFunction) => {
  if (process.env.NODE_ENV === 'production' && !req.secure) {
    return res.redirect(`https://${req.headers.host}${req.url}`);
  }
  next();
};

// CSRF protection (if using sessions)
export const csrfProtection = (req: Request, _res: Response, next: NextFunction) => {
  // Skip CSRF for API routes and webhooks
  if (req.originalUrl.startsWith('/api/') || req.originalUrl.startsWith('/webhook/')) {
    return next();
  }
  
  // For non-API routes, you would typically use a CSRF token
  // This is a basic implementation - consider using a library like csurf for production
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const csrfToken = req.headers['x-csrf-token'] || req.body._csrf;
    const sessionToken = (req as any).session?.csrfToken;
    
    if (!csrfToken || csrfToken !== sessionToken) {
      return next(new AppError('Invalid CSRF token', 403));
    }
  }
  
  next();
};

// Input validation middleware for common attacks
export const inputValidation = [
  body('*').custom((value, { path }) => {
    // Check for common attack patterns
    if (typeof value === 'string') {
      // NoScript tag attacks
      if (value.includes('<script') || value.includes('javascript:') || value.includes('onload=')) {
        throw new Error(`Potential XSS attack detected in field: ${path}`);
      }
      
      // Command injection patterns
      if (value.includes(';') || value.includes('|') || value.includes('&') || value.includes('`')) {
        // Allow these characters in certain contexts (like passwords)
        if (!path.toLowerCase().includes('password')) {
          throw new Error(`Potential command injection detected in field: ${path}`);
        }
      }
      
      // Directory traversal
      if (value.includes('../') || value.includes('..\\')) {
        throw new Error(`Potential directory traversal detected in field: ${path}`);
      }
    }
    
    return true;
  }),
  
  (req: Request, _res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map(error => error.msg);
      
      console.warn('Input validation failed', {
        ip: req.ip,
        url: req.originalUrl,
        errors: errorMessages
      });
      
      return next(new AppError('Invalid input detected', 400));
    }
    
    next();
  }
];

// File upload security
export const fileUploadSecurity = (req: Request, _res: Response, next: NextFunction) => {
  if (!req.file && !req.files) {
    return next();
  }
  
  const files = req.file ? [req.file] : Array.isArray(req.files) ? req.files : Object.values(req.files || {}).flat();
  
  for (const file of files) {
    // Check file extension
    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.pdf', '.doc', '.docx', '.xls', '.xlsx', '.txt'];
    const fileExtension = require('path').extname(file.originalname).toLowerCase();
    
    if (!allowedExtensions.includes(fileExtension)) {
      return next(new AppError(`File type not allowed: ${fileExtension}`, 400));
    }
    
    // Check for double extensions (e.g., .php.jpg)
    if (file.originalname.includes('..') || file.originalname.split('.').length > 2) {
      return next(new AppError('Invalid file name', 400));
    }
    
    // Check MIME type consistency
    const allowedMimes = [
      'image/jpeg', 'image/jpg', 'image/png', 'image/gif',
      'application/pdf', 'application/msword', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/plain'
    ];
    
    if (!allowedMimes.includes(file.mimetype)) {
      return next(new AppError(`MIME type not allowed: ${file.mimetype}`, 400));
    }
  }
  
  next();
};

// Security event monitoring
export const securityMonitor = (req: Request, _res: Response, next: NextFunction) => {
  const suspiciousPatterns = [
    '/etc/passwd', '/etc/shadow', '/bin/', '/cmd', '/admin', '/php',
    'union select', 'drop table', 'insert into', 'script>'
  ];
  
  const requestString = JSON.stringify({
    url: req.originalUrl,
    method: req.method,
    body: req.body,
    query: req.query
  }).toLowerCase();
  
  for (const pattern of suspiciousPatterns) {
    if (requestString.includes(pattern)) {
      console.warn('Suspicious request pattern detected', {
        ip: req.ip,
        pattern,
        url: req.originalUrl,
        method: req.method
      });
      
      // You might want to block the IP or take other actions here
      break;
    }
  }
  
  next();
};

// Rate limiting by user ID (for authenticated users)
export const userBasedRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: (req: Request) => {
    // Different limits based on user role
    if (req.user?.role === 'admin') return 1000;
    if (req.user?.role === 'developer') return 500;
    return 100; // Default for clients
  },
  keyGenerator: (req: Request) => req.user?._id?.toString() || req.ip,
  message: {
    status: 'error',
    message: 'Too many requests from this user, please try again later.'
  }
});