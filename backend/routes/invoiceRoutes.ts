// C:\Users\User\Documents\ayonton-system-developers\backend\routes\invoiceRoutes.ts
import { Router, Request, Response, NextFunction } from 'express';
import {
  createInvoice,
  getInvoices,
  getInvoiceById,
  updateInvoiceStatus,
  downloadInvoicePDF,
  sendInvoiceReminder
} from '../controllers/invoiceController';
import {
  authenticate,
  authorize
} from '../middleware/authMiddleware';
import {
  validateInvoice,
  validateInvoiceId,
  validatePagination
} from '../middleware/validationMiddleware';
import { cache, invalidateCache, cachePatterns } from '../middleware/cacheMiddleware';

const router = Router();

// All invoice routes require authentication
router.use(authenticate);

// Invoice CRUD operations
router.post('/',
  authorize('admin'),
  // Simple audit logging function since auditLogger doesn't exist
  (req: Request, _res: Response, next: NextFunction) => {
    console.log('Invoice created:', {
      clientId: req.body.clientId,
      total: req.body.items?.reduce((sum: number, item: any) => sum + item.total, 0)
    });
    next();
  },
  validateInvoice,
  invalidateCache([cachePatterns.invoices]),
  createInvoice
);

router.get('/',
  validatePagination,
  cache(300), // Cache for 5 minutes
  getInvoices
);

router.get('/:invoiceId',
  validateInvoiceId,
  cache(300), // Cache for 5 minutes
  getInvoiceById
);

// Invoice management
router.patch('/:invoiceId/status',
  authorize('admin'),
  validateInvoiceId,
  // Simple audit logging
  (req: Request, _res: Response, next: NextFunction) => {
    console.log('Invoice status updated:', {
      invoiceId: req.params.invoiceId,
      newStatus: req.body.status
    });
    next();
  },
  invalidateCache([cachePatterns.invoices]),
  updateInvoiceStatus
);

router.post('/:invoiceId/reminder',
  authorize('admin'),
  validateInvoiceId,
  // Simple audit logging
  (req: Request, _res: Response, next: NextFunction) => {
    console.log('Invoice reminder sent:', {
      invoiceId: req.params.invoiceId
    });
    next();
  },
  sendInvoiceReminder
);

// Invoice download
router.get('/:invoiceId/download',
  validateInvoiceId,
  downloadInvoicePDF
);

// Admin routes for invoice management
router.get('/admin/all',
  authorize('admin'),
  validatePagination,
  getInvoices
);

export default router;