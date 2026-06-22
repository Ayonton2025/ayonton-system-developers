// C:\Users\User\Documents\ayonton-system-developers\backend\middleware\authMiddleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

// Extend Express Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined;

    // Check for token in headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }
    // Check for token in cookies
    else if (req.cookies?.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({
        status: 'error',
        message: 'Access denied. No token provided.',
      });
    }

    // Verify token
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    
    // Check if user still exists
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'User no longer exists.',
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        status: 'error',
        message: 'Account has been deactivated.',
      });
    }

    // Attach user to request
    req.user = user;
    return next();
  } catch (error: any) {
    console.error('Authentication error:', error);

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid token.',
      });
    }

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        status: 'error',
        message: 'Token expired.',
      });
    }

    return res.status(500).json({
      status: 'error',
      message: 'Authentication failed.',
    });
  }
};

export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required.',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Insufficient permissions.',
      });
    }

    return next();
  };
};

export const optionalAuth = async (req: Request, _res: Response, next: NextFunction) => {
  try {
    let token: string | undefined;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies?.token) {
      token = req.cookies.token;
    }

    if (token) {
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
      const user = await User.findById(decoded.userId);
      
      if (user && user.isActive) {
        req.user = user;
      }
    }

    return next();
  } catch (error) {
    // If token is invalid, continue without user
    return next();
  }
};

export const requireEmailVerification = async (_req: Request, _res: Response, next: NextFunction) => {
  // This middleware can be implemented when email verification is added
  // For now, it just passes through
  return next();
};

export const checkProjectOwnership = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projectId = req.params.projectId || req.body.projectId;
    
    if (!projectId) {
      return next();
    }

    const Project = require('../models/Project').default;
    const project = await Project.findOne({
      _id: projectId,
      'client.userId': req.user._id
    });

    if (!project && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. You do not own this project.',
      });
    }

    return next();
  } catch (error) {
    console.error('Project ownership check error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to verify project ownership.',
    });
  }
};

export const checkPaymentOwnership = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const paymentId = req.params.paymentId || req.body.paymentId;
    
    if (!paymentId) {
      return next();
    }

    const Payment = require('../models/Payment').default;
    const payment = await Payment.findOne({
      _id: paymentId,
      user: req.user._id
    });

    if (!payment && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. You do not own this payment.',
      });
    }

    return next();
  } catch (error) {
    console.error('Payment ownership check error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to verify payment ownership.',
    });
  }
};