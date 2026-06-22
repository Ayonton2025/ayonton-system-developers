// C:\Users\User\Documents\ayonton-system-developers\backend\routes\projectRoutes.ts
import { Router, Request, Response, NextFunction } from 'express';
import {
  createProject,
  getProjects,
  getProjectDetails,
  updateProject,
  updateProjectStatus,
  assignTeam,
  addMilestone,
  updateMilestone,
  uploadProjectFile
} from '../controllers/projectController';
import {
  authenticate,
  authorize,
  checkProjectOwnership
} from '../middleware/authMiddleware';
import {
  validateProject,
  validateProjectUpdate,
  validateMilestone,
  validateProjectId,
  validatePagination
} from '../middleware/validationMiddleware';
import {
  projectFilesUpload
} from '../middleware/uploadMiddleware';
import { cache, invalidateCache, cachePatterns } from '../middleware/cacheMiddleware';

const router = Router();

// All project routes require authentication
router.use(authenticate);

// Project CRUD operations
router.post('/',
  // Simple audit logging
  (req: Request, _res: Response, next: NextFunction) => {
    console.log('Project created:', {
      projectTitle: req.body.title,
      budget: req.body.budget?.amount
    });
    return next();
  },
  validateProject,
  invalidateCache([cachePatterns.projects]),
  createProject
);

router.get('/',
  validatePagination,
  cache(600), // Cache for 10 minutes
  getProjects
);

router.get('/:projectId',
  validateProjectId,
  checkProjectOwnership,
  cache(600), // Cache for 10 minutes
  getProjectDetails
);

router.put('/:projectId',
  validateProjectId,
  checkProjectOwnership,
  validateProjectUpdate,
  invalidateCache([cachePatterns.projects]),
  updateProject
);

// Project management routes
router.patch('/:projectId/status',
  authorize('admin'),
  validateProjectId,
  invalidateCache([cachePatterns.projects]),
  updateProjectStatus
);

router.post('/:projectId/team',
  authorize('admin'),
  validateProjectId,
  invalidateCache([cachePatterns.projects]),
  assignTeam
);

// Milestone management
router.post('/:projectId/milestones',
  validateProjectId,
  checkProjectOwnership,
  validateMilestone,
  invalidateCache([cachePatterns.projects]),
  addMilestone
);

router.patch('/:projectId/milestones/:milestoneId',
  validateProjectId,
  checkProjectOwnership,
  invalidateCache([cachePatterns.projects]),
  updateMilestone
);

// File upload
router.post('/:projectId/files',
  validateProjectId,
  checkProjectOwnership,
  projectFilesUpload,
  // Simple file validation
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.file) {
      return res.status(400).json({
        status: 'error',
        message: 'File is required'
      });
    }
    return next();
  },
  invalidateCache([cachePatterns.projects]),
  uploadProjectFile
);

// Admin routes for project management
router.get('/admin/all',
  authorize('admin'),
  validatePagination,
  getProjects
);

export default router;