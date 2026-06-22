// C:\Users\User\Documents\ayonton-system-developers\backend\routes\adminRoutes.ts
import { Router } from 'express';
import {
  getDashboardStats,
  getRecentActivities,
  getRevenueAnalytics,
  getProjectAnalytics,
  systemHealthCheck,
  bulkOperations
} from '../controllers/adminController';
import {
  authenticate,
  authorize
} from '../middleware/authMiddleware';
import {
  validatePagination
} from '../middleware/validationMiddleware';
import { cache } from '../middleware/cacheMiddleware';

const router = Router();

// All admin routes require admin authentication
router.use(authenticate);
router.use(authorize('admin'));

// Dashboard and analytics
router.get('/dashboard/stats',
  cache(300), // Cache for 5 minutes
  getDashboardStats
);

router.get('/dashboard/activities',
  validatePagination,
  cache(180), // Cache for 3 minutes
  getRecentActivities
);

router.get('/analytics/revenue',
  cache(900), // Cache for 15 minutes
  getRevenueAnalytics
);

router.get('/analytics/projects',
  cache(900), // Cache for 15 minutes
  getProjectAnalytics
);

// System management
router.get('/system/health', systemHealthCheck);

// Bulk operations
router.post('/bulk-operations', bulkOperations);

// System settings (placeholder routes)
router.get('/settings', (_req, res) => {
  res.json({
    status: 'success',
    data: {
      settings: {
        siteName: 'Ayonton Systems',
        currency: 'USD',
        timezone: 'UTC',
        maintenanceMode: false
      }
    }
  });
});

router.put('/settings', (_req, res) => {
  // Settings update logic would be implemented here
  res.json({
    status: 'success',
    message: 'Settings updated successfully'
  });
});

// Backup and restore routes (placeholder)
router.post('/backup', (_req, res) => {
  res.json({
    status: 'success',
    message: 'Backup initiated successfully'
  });
});

router.post('/restore', (_req, res) => {
  res.json({
    status: 'success',
    message: 'Restore initiated successfully'
  });
});

export default router;