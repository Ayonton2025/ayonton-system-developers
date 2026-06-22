// C:\Users\User\Documents\ayonton-system-developers\backend\middleware\index.ts
// Export all middleware selectively to avoid duplicate exports
export { authenticate, authorize, optionalAuth, requireEmailVerification, checkProjectOwnership, checkPaymentOwnership } from './authMiddleware';
export * from './validationMiddleware';
export * from './errorMiddleware';
export { generalLimiter, authLimiter, paymentLimiter, passwordResetLimiter, apiKeyLimiter, fileUploadLimiter, webhookLimiter, suspiciousActivityLimiter, createRoleBasedLimiter, createEndpointLimiter } from './rateLimitMiddleware';
export * from './uploadMiddleware';
export * from './cacheMiddleware';
export * from './loggingMiddleware';
export * from './securityMiddleware';

// Common middleware combinations
export { default as commonMiddleware } from './commonMiddleware';