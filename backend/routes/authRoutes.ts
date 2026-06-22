// C:\Users\User\Documents\ayonton-system-developers\backend\routes\authRoutes.ts
import { Router } from 'express';
import {
  register,
  login,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
  changePassword
} from '../controllers/authController';
import {
  authenticate,
  authorize
  // optionalAuth is not used, removed
} from '../middleware/authMiddleware';
import {
  validateRegister,
  validateLogin,
  validateForgotPassword,
  validateResetPassword,
  validateUserUpdate,
  validatePasswordChange
} from '../middleware/validationMiddleware';
import { authLimiter, passwordResetLimiter } from '../middleware/rateLimitMiddleware';

const router = Router();

// Public routes
router.post('/register', authLimiter, validateRegister, register);
router.post('/login', authLimiter, validateLogin, login);
router.post('/forgot-password', passwordResetLimiter, validateForgotPassword, forgotPassword);
router.post('/reset-password', passwordResetLimiter, validateResetPassword, resetPassword);

// Protected routes
router.use(authenticate); // All routes below require authentication

router.get('/profile', getProfile);
router.put('/profile', validateUserUpdate, updateProfile);
router.put('/change-password', validatePasswordChange, changePassword);

// Admin only routes
router.get('/admin/users', authorize('admin'), getProfile); // This would use a different controller in reality

export default router;