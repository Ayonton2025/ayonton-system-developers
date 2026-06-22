// C:\Users\User\Documents\ayonton-system-developers\backend\routes\paymentRoutes.ts
import { Router, Request, Response } from 'express';
import {
  initializePayment,
  verifyPayment,
  getPaymentHistory,
  getPaymentDetails,
  calculatePaymentBreakdown,
  getServicePackages,
  getAddonServices,
} from '../controllers/paymentController';
import {
  authenticate,
  authorize,
  checkPaymentOwnership,
  optionalAuth,
} from '../middleware/authMiddleware';
import {
  validatePayment,
  validatePaymentVerification,
  validatePagination,
  validatePaymentId,
} from '../middleware/validationMiddleware';
import { paymentLimiter } from '../middleware/rateLimitMiddleware';
import { cache, invalidateCache, cachePatterns } from '../middleware/cacheMiddleware';

const router = Router();

// ===== Public Routes (Pricing/Packages) =====
router.get(
  '/packages',
  optionalAuth,
  cache(600), // Cache for 10 minutes
  getServicePackages
);

router.get(
  '/addons',
  optionalAuth,
  cache(600), // Cache for 10 minutes
  getAddonServices
);

// ===== Protected Routes =====
// All payment routes require authentication
router.use(authenticate);

// Payment calculation
router.post(
  '/calculate-breakdown',
  paymentLimiter,
  calculatePaymentBreakdown
);

// Payment initialization and verification
router.post(
  '/initialize',
  paymentLimiter,
  validatePayment,
  initializePayment
);
router.post('/verify', validatePaymentVerification, verifyPayment);

// Payment history and details
router.get(
  '/history',
  validatePagination,
  cache(300), // Cache for 5 minutes
  getPaymentHistory
);

router.get(
  '/:paymentId',
  validatePaymentId,
  checkPaymentOwnership,
  cache(300), // Cache for 5 minutes
  getPaymentDetails
);

// Admin routes for payment management
router.get(
  '/admin/all',
  authorize('admin'),
  validatePagination,
  getPaymentHistory
);

// Invalidate cache on payment updates
router.post(
  '/:paymentId/refund',
  authorize('admin'),
  validatePaymentId,
  invalidateCache([cachePatterns.payments]),
  (_req: Request, res: Response) => {
    // Refund logic would be implemented here
    res.json({ status: 'success', message: 'Refund processed' });
  }
);

export default router;