// C:\Users\User\Documents\ayonton-system-developers\backend\routes\userRoutes.ts
import { Router, Request, Response, NextFunction } from 'express';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deactivateUser,
  activateUser,
  updateUserRole,
  getUsersStats
} from '../controllers/userController';
import {
  authenticate,
  authorize
} from '../middleware/authMiddleware';
import {
  validateIdParam,
  validatePagination,
  validateUserUpdate
} from '../middleware/validationMiddleware';
import { cache, invalidateCache, cachePatterns } from '../middleware/cacheMiddleware';

const router = Router();

// All user routes require authentication
router.use(authenticate);

// User management routes (admin only)
router.get('/',
  authorize('admin'),
  validatePagination,
  cache(300), // Cache for 5 minutes
  getAllUsers
);

router.get('/stats',
  authorize('admin'),
  cache(600), // Cache for 10 minutes
  getUsersStats
);

router.get('/:userId',
  authorize('admin'),
  validateIdParam,
  cache(300), // Cache for 5 minutes
  getUserById
);

router.put('/:userId',
  authorize('admin'),
  validateIdParam,
  validateUserUpdate,
  invalidateCache([cachePatterns.users]),
  updateUser
);

router.patch('/:userId/deactivate',
  authorize('admin'),
  validateIdParam,
  // Simple audit logging
  (req: Request, _res: Response, next: NextFunction) => {
    console.log('User deactivated:', {
      targetUserId: req.params.userId
    });
    next();
  },
  invalidateCache([cachePatterns.users]),
  deactivateUser
);

router.patch('/:userId/activate',
  authorize('admin'),
  validateIdParam,
  // Simple audit logging
  (req: Request, _res: Response, next: NextFunction) => {
    console.log('User activated:', {
      targetUserId: req.params.userId
    });
    next();
  },
  invalidateCache([cachePatterns.users]),
  activateUser
);

router.patch('/:userId/role',
  authorize('admin'),
  validateIdParam,
  // Simple audit logging
  (req: Request, _res: Response, next: NextFunction) => {
    console.log('User role changed:', {
      targetUserId: req.params.userId,
      newRole: req.body.role
    });
    next();
  },
  invalidateCache([cachePatterns.users]),
  updateUserRole
);

// Client routes for self-management (handled in authRoutes)

export default router;