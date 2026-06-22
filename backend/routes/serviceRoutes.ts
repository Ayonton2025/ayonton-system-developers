import { Router } from 'express';
import {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
  toggleServiceStatus,
  getServiceCategories,
  getFeaturedServices
} from '../controllers/serviceController';
import {
  authenticate,
  authorize,
  optionalAuth
} from '../middleware/authMiddleware';
import {
  validateService,
  validateServiceId,
  validatePagination
} from '../middleware/validationMiddleware';
import { cache, invalidateCache, cachePatterns } from '../middleware/cacheMiddleware';

const router = Router();

// Public routes (cached)
router.get('/',
  optionalAuth,
  validatePagination,
  cache(900), // Cache for 15 minutes
  getServices
);

router.get('/categories',
  cache(1800), // Cache for 30 minutes
  getServiceCategories
);

router.get('/featured',
  cache(900), // Cache for 15 minutes
  getFeaturedServices
);

router.get('/:serviceId',
  optionalAuth,
  validateServiceId,
  cache(900), // Cache for 15 minutes
  getServiceById
);

// Protected routes (require authentication)
router.use(authenticate);

// Admin-only routes for service management
router.post('/',
  authorize('admin'),
  validateService,
  invalidateCache([cachePatterns.services]),
  createService
);

router.put('/:serviceId',
  authorize('admin'),
  validateServiceId,
  validateService,
  invalidateCache([cachePatterns.services]),
  updateService
);

router.delete('/:serviceId',
  authorize('admin'),
  validateServiceId,
  invalidateCache([cachePatterns.services]),
  deleteService
);

router.patch('/:serviceId/toggle-status',
  authorize('admin'),
  validateServiceId,
  invalidateCache([cachePatterns.services]),
  toggleServiceStatus
);

export default router;