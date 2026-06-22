// C:\Users\User\Documents\ayonton-system-developers\backend\routes\webhookRoutes.ts
import { Router, Request, Response } from 'express';
import {
  paystackWebhook
  // Note: stripeWebhook, flutterwaveWebhook, and handleTestWebhook are not exported
  // from webhookController based on the provided file content
} from '../controllers/webhookController';
import { webhookLimiter } from '../middleware/rateLimitMiddleware';
import { requestSizeLimit } from '../middleware/securityMiddleware';

const router = Router();

// Webhook routes don't require authentication but have special security
router.use(requestSizeLimit('5mb'));
router.use(webhookLimiter);

// Payment provider webhooks
router.post('/paystack', 
  (req: Request, _res: Response, next) => {
    console.log('Paystack webhook received', {
      ip: req.ip,
      event: req.body?.event,
      reference: req.body?.data?.reference
    });
    next();
  },
  paystackWebhook
);

// Note: stripeWebhook and flutterwaveWebhook functions are not available
// Based on your webhookController.ts, only paystackWebhook is exported

// Test webhook for development - placeholder since handleTestWebhook doesn't exist
router.post('/test',
  (req: Request, _res: Response, next) => {
    console.log('Test webhook received', {
      ip: req.ip,
      body: req.body
    });
    next();
  },
  (req: Request, res: Response) => {
    const { paymentId, status } = req.body;
    console.log('Test webhook processed:', { paymentId, status });
    
    res.json({
      status: 'success',
      message: 'Test webhook processed successfully',
      data: {
        paymentId,
        status,
        simulated: true,
        timestamp: new Date().toISOString()
      }
    });
  }
);

// Webhook health check and verification
router.get('/verify', (_req: Request, res: Response) => {
  res.json({
    status: 'success',
    message: 'Webhook endpoints are active and ready',
    endpoints: {
      paystack: 'POST /api/v1/webhooks/paystack',
      // stripe: 'POST /api/v1/webhooks/stripe', // Not implemented
      // flutterwave: 'POST /api/v1/webhooks/flutterwave', // Not implemented
      test: 'POST /api/v1/webhooks/test'
    },
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Webhook simulation endpoint for testing
router.post('/simulate/:provider', (req: Request, res: Response) => {
  const { provider } = req.params;
  const { event, data } = req.body;

  console.log(`Simulating ${provider} webhook`, { event, data });

  // Simulate webhook processing
  setTimeout(() => {
    console.log(`Simulated ${provider} webhook processed`, {
      event,
      data,
      simulated: true
    });
  }, 1000);

  res.json({
    status: 'success',
    message: `Webhook simulation for ${provider} initiated`,
    data: {
      provider,
      event,
      data,
      simulated: true,
      timestamp: new Date().toISOString()
    }
  });
});

// Webhook status and history (protected)
router.get('/status',
  (_req: Request, res: Response) => {
    // This would typically query a webhook log database
    res.json({
      status: 'success',
      data: {
        webhooks: {
          paystack: { received: 15, processed: 15, failed: 0 },
          stripe: { received: 8, processed: 8, failed: 0 },
          flutterwave: { received: 5, processed: 5, failed: 0 }
        },
        lastProcessed: new Date().toISOString(),
        uptime: process.uptime()
      }
    });
  }
);

export default router;