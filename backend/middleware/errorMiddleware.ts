// C:\Users\User\Documents\ayonton-system-developers\backend\middleware\errorMiddleware.ts
import { Request, Response, NextFunction } from 'express';

// Custom error class
export class AppError extends Error {
  public statusCode: number;
  public status: string;
  public isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

// 404 Not Found middleware
export const notFound = (req: Request, _res: Response, next: NextFunction) => {
  const error = new AppError(`Route not found - ${req.originalUrl}`, 404);
  next(error);
};

// Global error handler
export const globalErrorHandler = (
  error: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  // Log error
  console.error('Error:', error);

  // Default error response
  let statusCode = 500;
  let status = 'error';
  let message = 'Internal server error';
  let errors: any[] | undefined;

  // Handle AppError instances
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    status = error.status;
    message = error.message;
  }

  // Handle MongoDB duplicate key errors
  if ((error as any).code === 11000) {
    statusCode = 400;
    status = 'fail';
    message = 'Duplicate field value entered';
    
    const field = Object.keys((error as any).keyValue)[0];
    errors = [{
      field,
      message: `${field} already exists`,
      value: (error as any).keyValue[field]
    }];
  }

  // Handle MongoDB validation errors
  if (error.name === 'ValidationError') {
    statusCode = 400;
    status = 'fail';
    message = 'Validation failed';
    
    errors = Object.values((error as any).errors).map((err: any) => ({
      field: err.path,
      message: err.message,
      value: err.value
    }));
  }

  // Handle MongoDB CastError (invalid ObjectId)
  if (error.name === 'CastError') {
    statusCode = 400;
    status = 'fail';
    message = 'Invalid ID format';
  }

  // Handle JWT errors
  if (error.name === 'JsonWebTokenError') {
    statusCode = 401;
    status = 'fail';
    message = 'Invalid token';
  }

  if (error.name === 'TokenExpiredError') {
    statusCode = 401;
    status = 'fail';
    message = 'Token expired';
  }

  // Send error response
  const errorResponse: any = {
    status,
    message,
    ...(errors && { errors }),
    ...(process.env.NODE_ENV === 'development' && {
      stack: error.stack,
      error: error.message
    })
  };

  // Include path in development
  if (process.env.NODE_ENV === 'development') {
    errorResponse.path = req.originalUrl;
    errorResponse.method = req.method;
  }

  res.status(statusCode).json(errorResponse);
};

// Async error handler wrapper
export const catchAsync = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
};

// Database connection error handler
export const handleDatabaseError = (error: any) => {
  console.error('Database error:', error);
  
  if (error.name === 'MongoNetworkError') {
    return new AppError('Database connection failed', 503);
  }
  
  if (error.name === 'MongoTimeoutError') {
    return new AppError('Database operation timed out', 504);
  }
  
  return new AppError('Database operation failed', 500);
};

// Payment provider error handler
export const handlePaymentError = (error: any, provider: string) => {
  console.error(`${provider} payment error:`, error);
  
  if (error.response?.data?.message) {
    return new AppError(error.response.data.message, 400);
  }
  
  if (error.code === 'STRIPE_ERROR') {
    return new AppError(error.message, 400);
  }
  
  return new AppError(`Payment processing failed with ${provider}`, 500);
};

// File upload error handler
export const handleFileUploadError = (error: any) => {
  console.error('File upload error:', error);
  
  if (error.code === 'LIMIT_FILE_SIZE') {
    return new AppError('File size too large', 400);
  }
  
  if (error.code === 'LIMIT_FILE_COUNT') {
    return new AppError('Too many files', 400);
  }
  
  if (error.code === 'LIMIT_UNEXPECTED_FILE') {
    return new AppError('Unexpected file field', 400);
  }
  
  return new AppError('File upload failed', 500);
};