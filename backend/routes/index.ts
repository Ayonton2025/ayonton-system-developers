import { Router } from 'express';
import authRoutes from './authRoutes';
import paymentRoutes from './paymentRoutes';
import projectRoutes from './projectRoutes';
import serviceRoutes from './serviceRoutes';
import userRoutes from './userRoutes';
import invoiceRoutes from './invoiceRoutes';
import webhookRoutes from './webhookRoutes';
import adminRoutes from './adminRoutes';
import commonMiddleware from '../middleware/commonMiddleware';
import { notFound } from '../middleware/errorMiddleware';

const router = Router();

// Apply common middleware to all routes
router.use(commonMiddleware as any);

// API routes
router.use('/auth', authRoutes);
router.use('/payments', paymentRoutes);
router.use('/projects', projectRoutes);
router.use('/services', serviceRoutes);
router.use('/users', userRoutes);
router.use('/invoices', invoiceRoutes);
router.use('/webhooks', webhookRoutes);
router.use('/admin', adminRoutes);

// Health check endpoint
router.get('/health', (_, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Ayonton Systems API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

// API documentation endpoint
router.get('/docs', (_, res) => {
  res.json({
    status: 'success',
    data: {
      message: 'API Documentation',
      endpoints: {
        auth: {
          'POST /api/v1/auth/register': 'Register a new user',
          'POST /api/v1/auth/login': 'Login user',
          'GET /api/v1/auth/profile': 'Get user profile (protected)',
          'PUT /api/v1/auth/profile': 'Update user profile (protected)'
        },
        payments: {
          'POST /api/v1/payments/initialize': 'Initialize payment (protected)',
          'POST /api/v1/payments/verify': 'Verify payment (protected)',
          'GET /api/v1/payments/history': 'Get payment history (protected)'
        },
        projects: {
          'POST /api/v1/projects': 'Create project (protected)',
          'GET /api/v1/projects': 'Get user projects (protected)',
          'GET /api/v1/projects/:id': 'Get project details (protected)'
        },
        services: {
          'GET /api/v1/services': 'Get all services (public)',
          'GET /api/v1/services/:id': 'Get service details (public)'
        },
        webhooks: {
          'POST /api/v1/webhooks/paystack': 'Paystack webhook',
          'POST /api/v1/webhooks/stripe': 'Stripe webhook'
        }
      }
    }
  });
});

// 404 handler for API routes
router.use('*', notFound);

export default router;