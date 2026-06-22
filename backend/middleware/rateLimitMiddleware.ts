import rateLimit from 'express-rate-limit';
import { Request } from 'express';

// General API rate limiter
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    status: 'error',
    message: 'Too many requests from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Auth rate limiter (stricter)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login attempts per windowMs
  message: {
    status: 'error',
    message: 'Too many authentication attempts from this IP, please try again later.'
  },
  skipSuccessfulRequests: true, // Don't count successful requests
  standardHeaders: true,
  legacyHeaders: false,
});

// Payment rate limiter
export const paymentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 payment attempts per windowMs
  message: {
    status: 'error',
    message: 'Too many payment attempts from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Password reset rate limiter
export const passwordResetLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // Limit each IP to 3 password reset attempts per hour
  message: {
    status: 'error',
    message: 'Too many password reset attempts from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// API key creation rate limiter
export const apiKeyLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 2, // Limit each IP to 2 API key creations per hour
  message: {
    status: 'error',
    message: 'Too many API key creation attempts from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// File upload rate limiter
export const fileUploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 file uploads per windowMs
  message: {
    status: 'error',
    message: 'Too many file uploads from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Webhook rate limiter (more generous)
export const webhookLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 30, // Limit each IP to 30 webhook calls per minute
  message: {
    status: 'error',
    message: 'Too many webhook calls from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Dynamic rate limiter based on user role
export const createRoleBasedLimiter = (_role: string) => {
  const limits: { [key: string]: number } = {
    admin: 1000,
    developer: 500,
    client: 100,
    default: 100
  };

  return rateLimit({
    windowMs: 15 * 60 * 1000,
    max: (req: Request) => limits[req.user?.role] || limits.default,
    message: {
      status: 'error',
      message: 'Too many requests from this IP, please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req: Request) => req.user?.id || req.ip
  });
};

// IP-based blocking for suspicious activity
export const suspiciousActivityLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 50, // Limit each IP to 50 requests per hour
  message: {
    status: 'error',
    message: 'Suspicious activity detected from this IP. Access temporarily blocked.'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req: Request) => {
    // Skip rate limiting for trusted IPs or authenticated users
    return req.user || isTrustedIP(req.ip || '');
  }
});

// Helper function to check if IP is trusted
const isTrustedIP = (ip: string): boolean => {
  const trustedIPs = process.env.TRUSTED_IPS?.split(',') || [];
  return trustedIPs.includes(ip);
};

// Rate limit by endpoint
export const createEndpointLimiter = (endpoint: string, max: number, windowMs: number = 15 * 60 * 1000) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      status: 'error',
      message: `Too many requests to ${endpoint} from this IP, please try again later.`
    },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req: Request) => `${req.ip}:${endpoint}`
  });
};