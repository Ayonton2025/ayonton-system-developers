// C:\Users\User\Documents\ayonton-system-developers\backend\middleware\validationMiddleware.ts
import { Request, Response, NextFunction } from 'express';
import { validationResult, body, param, query } from 'express-validator';
import { logger } from './loggingMiddleware';

// Validation error handler
export const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(error => {
      if ('type' in error && error.type === 'field') {
        return {
          field: error.path,
          message: error.msg,
          value: error.value
        };
      }
      return {
        field: 'unknown',
        message: error.msg,
        value: 'unknown'
      };
    });
    
    // Log validation errors for debugging
    logger.error('Validation failed', {
      path: req.path,
      method: req.method,
      body: req.body,
      errors: formattedErrors
    });
    
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: formattedErrors
    });
  }
  
  return next();
};

// Auth validations
export const validateRegister = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  
  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .custom((value) => {
      if (value && !/^[\d\s\-\+\(\)]+$/.test(value)) {
        throw new Error('Please provide a valid phone number');
      }
      return true;
    }),
  
  body('company')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 100 })
    .withMessage('Company name must not exceed 100 characters'),
  
  handleValidationErrors
];

export const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  
  handleValidationErrors
];

export const validateForgotPassword = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  handleValidationErrors
];

export const validateResetPassword = [
  body('token')
    .notEmpty()
    .withMessage('Reset token is required'),
  
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  
  handleValidationErrors
];

// Payment validations
export const validatePayment = [
  body('packageId')
    .notEmpty()
    .withMessage('Package ID is required'),
  
  body('addonIds')
    .optional()
    .isArray()
    .withMessage('Addon IDs must be an array'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('paymentMethod')
    .isIn(['paystack', 'flutterwave'])
    .withMessage('Invalid payment method'),
  
  handleValidationErrors
];

export const validatePaymentVerification = [
  body('paymentId')
    .optional()
    .isMongoId()
    .withMessage('Invalid payment ID'),
  
  body('reference')
    .optional()
    .notEmpty()
    .withMessage('Payment reference is required'),
  
  body('provider')
    .optional()
    .isIn(['paystack', 'stripe', 'flutterwave'])
    .withMessage('Invalid payment provider'),
  
  handleValidationErrors
];

// Project validations
export const validateProject = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  
  body('budget.amount')
    .isFloat({ min: 0 })
    .withMessage('Budget amount must be a positive number'),
  
  body('budget.currency')
    .isIn(['USD', 'EUR', 'GBP', 'NGN', 'KES', 'GHS'])
    .withMessage('Invalid currency'),
  
  body('timeline.startDate')
    .optional()
    .isISO8601()
    .withMessage('Start date must be a valid date'),
  
  body('timeline.endDate')
    .optional()
    .isISO8601()
    .withMessage('End date must be a valid date'),
  
  body('technologies')
    .optional()
    .isArray()
    .withMessage('Technologies must be an array'),
  
  handleValidationErrors
];

export const validateProjectUpdate = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  
  handleValidationErrors
];

export const validateMilestone = [
  body('milestone.title')
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Milestone title must be between 3 and 50 characters'),
  
  body('milestone.description')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Milestone description must be between 5 and 200 characters'),
  
  body('milestone.dueDate')
    .isISO8601()
    .withMessage('Due date must be a valid date'),
  
  body('milestone.amount')
    .isFloat({ min: 0 })
    .withMessage('Milestone amount must be a positive number'),
  
  handleValidationErrors
];

// Service validations
export const validateService = [
  body('name')
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Service name must be between 3 and 50 characters'),
  
  body('description')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters'),
  
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required'),
  
  body('pricing.type')
    .isIn(['fixed', 'hourly', 'custom'])
    .withMessage('Pricing type must be fixed, hourly, or custom'),
  
  body('pricing.amount')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  
  body('deliveryTime')
    .trim()
    .notEmpty()
    .withMessage('Delivery time is required'),
  
  body('technologies')
    .isArray({ min: 1 })
    .withMessage('At least one technology is required'),
  
  handleValidationErrors
];

// Invoice validations
export const validateInvoice = [
  body('projectId')
    .optional()
    .isMongoId()
    .withMessage('Invalid project ID'),
  
  body('clientId')
    .isMongoId()
    .withMessage('Invalid client ID'),
  
  body('items')
    .isArray({ min: 1 })
    .withMessage('At least one invoice item is required'),
  
  body('items.*.description')
    .trim()
    .notEmpty()
    .withMessage('Item description is required'),
  
  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('Item quantity must be at least 1'),
  
  body('items.*.unitPrice')
    .isFloat({ min: 0 })
    .withMessage('Unit price must be a positive number'),
  
  body('dueDate')
    .isISO8601()
    .withMessage('Due date must be a valid date'),
  
  body('taxRate')
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage('Tax rate must be between 0 and 100'),
  
  body('discount')
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage('Discount must be between 0 and 100'),
  
  handleValidationErrors
];

// User validations
export const validateUserUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  
  body('phone')
    .optional()
    .isMobilePhone('any')
    .withMessage('Please provide a valid phone number'),
  
  body('company')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Company name must not exceed 100 characters'),
  
  body('position')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Position must not exceed 50 characters'),
  
  handleValidationErrors
];

export const validatePasswordChange = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
  
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('New password must contain at least one lowercase letter, one uppercase letter, and one number'),
  
  handleValidationErrors
];

// Query parameter validations
export const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  
  handleValidationErrors
];

export const validateIdParam = [
  param('id')
    .isMongoId()
    .withMessage('Invalid ID format'),
  
  handleValidationErrors
];

export const validateProjectId = [
  param('projectId')
    .isMongoId()
    .withMessage('Invalid project ID format'),
  
  handleValidationErrors
];

export const validatePaymentId = [
  param('paymentId')
    .isMongoId()
    .withMessage('Invalid payment ID format'),
  
  handleValidationErrors
];

export const validateInvoiceId = [
  param('invoiceId')
    .isMongoId()
    .withMessage('Invalid invoice ID format'),
  
  handleValidationErrors
];

export const validateServiceId = [
  param('serviceId')
    .isMongoId()
    .withMessage('Invalid service ID format'),
  
  handleValidationErrors
];

// File upload validation
export const validateFileUpload = [
  body('file')
    .custom((_value: any, { req }) => {
      if (!req.file) {
        throw new Error('File is required');
      }
      return true;
    }),
  
  handleValidationErrors
];