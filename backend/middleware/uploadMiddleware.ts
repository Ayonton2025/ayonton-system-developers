import multer from 'multer';
import path from 'path';
import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { AppError, handleFileUploadError } from './errorMiddleware';

// Configure storage
const storage = multer.diskStorage({
  destination: (_req: Request, _file: Express.Multer.File, cb) => {
    let uploadPath = 'uploads/';
    
    // Since we can't access req here for the dynamic path logic,
    // we'll use a simpler approach
    // You might want to adjust this based on your actual needs
    cb(null, uploadPath);
  },
  filename: (_req: Request, file: Express.Multer.File, cb) => {
    // Generate unique filename
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

// File filter
const fileFilter = (_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimes: { [key: string]: string[] } = {
    image: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
    document: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/plain'
    ],
    archive: ['application/zip', 'application/x-rar-compressed'],
    code: ['text/javascript', 'application/json', 'text/css', 'text/html']
  };

  // Check file type
  const fileType = getFileType(file.mimetype);
  
  if (fileType && allowedMimes[fileType].includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new AppError(`Invalid file type: ${file.mimetype}. Allowed types: ${Object.values(allowedMimes).flat().join(', ')}`, 400));
  }
};

// Helper function to determine file type
const getFileType = (mimetype: string): string | null => {
  if (mimetype.startsWith('image/')) return 'image';
  if (mimetype.startsWith('application/pdf') || 
      mimetype.includes('document') || 
      mimetype.includes('sheet') || 
      mimetype === 'text/plain') return 'document';
  if (mimetype.includes('zip') || mimetype.includes('rar')) return 'archive';
  if (mimetype.includes('javascript') || 
      mimetype.includes('json') || 
      mimetype.includes('css') || 
      mimetype.includes('html')) return 'code';
  return null;
};

// Configure multer with limits
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 5 // Maximum 5 files
  }
});

// Specific upload configurations
export const uploadSingle = (fieldName: string) => {
  return (req: Request, _res: Response, next: any) => {
    upload.single(fieldName)(req, _res, (err) => {
      if (err) {
        return next(handleFileUploadError(err));
      }
      next();
    });
  };
};

export const uploadMultiple = (fieldName: string, maxCount: number = 5) => {
  return (req: Request, _res: Response, next: any) => {
    upload.array(fieldName, maxCount)(req, _res, (err) => {
      if (err) {
        return next(handleFileUploadError(err));
      }
      next();
    });
  };
};

export const uploadFields = (fields: multer.Field[]) => {
  return (req: Request, _res: Response, next: any) => {
    upload.fields(fields)(req, _res, (err) => {
      if (err) {
        return next(handleFileUploadError(err));
      }
      next();
    });
  };
};

// Specialized upload configurations
export const avatarUpload = uploadSingle('avatar');
export const projectFilesUpload = uploadMultiple('files', 10);
export const serviceImageUpload = uploadSingle('image');
export const documentUpload = uploadSingle('document');

// File size validation middleware
export const validateFileSize = (maxSize: number) => {
  return (req: Request, _res: Response, next: any) => {
    if (!req.file) {
      return next();
    }

    if (req.file.size > maxSize) {
      return next(new AppError(`File size exceeds ${maxSize / 1024 / 1024}MB limit`, 400));
    }

    next();
  };
};

// File type validation middleware
export const validateFileType = (allowedTypes: string[]) => {
  return (req: Request, _res: Response, next: any) => {
    if (!req.file) {
      return next();
    }

    if (!allowedTypes.includes(req.file.mimetype)) {
      return next(new AppError(`Invalid file type. Allowed types: ${allowedTypes.join(', ')}`, 400));
    }

    next();
  };
};

// Generate file URL
export const getFileUrl = (req: Request, filename: string): string => {
  return `${req.protocol}://${req.get('host')}/uploads/${filename}`;
};

// Remove file
export const removeFile = (filePath: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const fs = require('fs');
    
    fs.unlink(filePath, (err: any) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
};