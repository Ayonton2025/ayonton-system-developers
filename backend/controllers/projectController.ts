import { Request, Response } from 'express';
import Project from '../models/Project';
import User from '../models/User';
import { sendEmail } from '../utils/emailService';

export const createProject = async (req: Request, res: Response) => {
  try {
    const {
      title,
      description,
      budget,
      timeline,
      technologies,
      requirements,
      clientInfo,
    } = req.body;

    const userId = (req as any).user._id;

    const project = await Project.create({
      title,
      description,
      budget,
      timeline,
      technologies,
      requirements,
      client: {
        ...clientInfo,
        userId: userId,
      },
      status: 'draft',
      team: [], // Will be assigned by admin
    });

    // Notify admin about new project
    const admins = await User.find({ role: 'admin' });
    
    for (const admin of admins) {
      await sendEmail({
        to: admin.email,
        subject: 'New Project Proposal - Ayonton Systems',
        template: 'new-project-proposal',
        context: {
          adminName: admin.name,
          projectTitle: title,
          clientName: clientInfo.name,
          budget: budget.amount,
          currency: budget.currency,
          company: 'Ayonton Systems',
        },
      });
    }

    return res.status(201).json({
      status: 'success',
      message: 'Project created successfully',
      data: {
        project,
      },
    });
  } catch (error: any) {
    console.error('Create project error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to create project',
      error: error.message,
    });
  }
};

export const getProjects = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const userRole = (req as any).user.role;
    const { page = 1, limit = 10, status } = req.query;

    let filter: any = {};
    
    if (userRole === 'client') {
      filter['client.userId'] = userId;
    }
    
    if (status) {
      filter.status = status;
    }

    const projects = await Project.find(filter)
      .populate('client.userId', 'name email profile')
      .populate('team.userId', 'name email profile')
      .sort({ createdAt: -1 })
      .limit(Number(limit) * 1)
      .skip((Number(page) - 1) * Number(limit));

    const total = await Project.countDocuments(filter);

    return res.json({
      status: 'success',
      data: {
        projects,
        pagination: {
          current: Number(page),
          pages: Math.ceil(total / Number(limit)),
          total,
        },
      },
    });
  } catch (error: any) {
    console.error('Get projects error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch projects',
      error: error.message,
    });
  }
};

export const getProjectDetails = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const userId = (req as any).user._id;
    const userRole = (req as any).user.role;

    let filter: any = { _id: projectId };
    
    if (userRole === 'client') {
      filter['client.userId'] = userId;
    }

    const project = await Project.findOne(filter)
      .populate('client.userId', 'name email profile phone')
      .populate('team.userId', 'name email profile position');

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found',
      });
    }

    return res.json({
      status: 'success',
      data: {
        project,
      },
    });
  } catch (error: any) {
    console.error('Get project details error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch project details',
      error: error.message,
    });
  }
};

export const updateProject = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const updateData = req.body;
    const userId = (req as any).user._id;
    const userRole = (req as any).user.role;

    let filter: any = { _id: projectId };
    
    if (userRole === 'client') {
      filter['client.userId'] = userId;
      // Clients can only update certain fields
      delete updateData.status;
      delete updateData.team;
      delete updateData.budget;
    }

    const project = await Project.findOneAndUpdate(
      filter,
      updateData,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found or access denied',
      });
    }

    return res.json({
      status: 'success',
      message: 'Project updated successfully',
      data: {
        project,
      },
    });
  } catch (error: any) {
    console.error('Update project error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to update project',
      error: error.message,
    });
  }
};

export const updateProjectStatus = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const { status, notes } = req.body;

    // Only admins can update project status
    const project = await Project.findByIdAndUpdate(
      projectId,
      { 
        status,
        ...(notes && { adminNotes: notes })
      },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found',
      });
    }

    // Notify client about status change
    const client = await User.findById(project.client.userId);
    
    if (client) {
      await sendEmail({
        to: client.email,
        subject: `Project Status Update - ${project.title}`,
        template: 'project-status-update',
        context: {
          clientName: client.name,
          projectTitle: project.title,
          newStatus: status,
          notes: notes || 'No additional notes provided.',
          company: 'Ayonton Systems',
        },
      });
    }

    return res.json({
      status: 'success',
      message: 'Project status updated successfully',
      data: {
        project,
      },
    });
  } catch (error: any) {
    console.error('Update project status error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to update project status',
      error: error.message,
    });
  }
};

export const assignTeam = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const { teamMembers } = req.body;

    const project = await Project.findByIdAndUpdate(
      projectId,
      { 
        team: teamMembers,
        status: 'active', // Project becomes active when team is assigned
      },
      { new: true, runValidators: true }
    ).populate('team.userId', 'name email profile');

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found',
      });
    }

    // Notify team members
    for (const member of teamMembers) {
      const user = await User.findById(member.userId);
      if (user) {
        await sendEmail({
          to: user.email,
          subject: `New Project Assignment - ${project.title}`,
          template: 'project-assignment',
          context: {
            teamMemberName: user.name,
            projectTitle: project.title,
            clientName: project.client.name,
            role: member.role,
            company: 'Ayonton Systems',
          },
        });
      }
    }

    return res.json({
      status: 'success',
      message: 'Team assigned successfully',
      data: {
        project,
      },
    });
  } catch (error: any) {
    console.error('Assign team error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to assign team',
      error: error.message,
    });
  }
};

export const addMilestone = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const { milestone } = req.body;

    const project = await Project.findByIdAndUpdate(
      projectId,
      {
        $push: {
          'timeline.milestones': {
            ...milestone,
            status: 'pending',
          },
        },
      },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found',
      });
    }

    return res.json({
      status: 'success',
      message: 'Milestone added successfully',
      data: {
        project,
      },
    });
  } catch (error: any) {
    console.error('Add milestone error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to add milestone',
      error: error.message,
    });
  }
};

export const updateMilestone = async (req: Request, res: Response) => {
  try {
    const { projectId, milestoneId } = req.params;
    const { status, notes, completedDate } = req.body;

    const updateData: any = {};
    
    if (status) updateData['timeline.milestones.$.status'] = status;
    if (notes) updateData['timeline.milestones.$.notes'] = notes;
    if (completedDate) updateData['timeline.milestones.$.completedDate'] = completedDate;

    const project = await Project.findOneAndUpdate(
      {
        _id: projectId,
        'timeline.milestones._id': milestoneId,
      },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project or milestone not found',
      });
    }

    // If milestone is completed, notify client
    if (status === 'completed') {
      const client = await User.findById(project.client.userId);
      const milestone = project.timeline.milestones.find(m => m._id.toString() === milestoneId);
      
      if (client && milestone) {
        await sendEmail({
          to: client.email,
          subject: `Milestone Completed - ${project.title}`,
          template: 'milestone-completed',
          context: {
            clientName: client.name,
            projectTitle: project.title,
            milestoneTitle: milestone.title,
            notes: notes || 'Milestone has been completed successfully.',
            company: 'Ayonton Systems',
          },
        });
      }
    }

    return res.json({
      status: 'success',
      message: 'Milestone updated successfully',
      data: {
        project,
      },
    });
  } catch (error: any) {
    console.error('Update milestone error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to update milestone',
      error: error.message,
    });
  }
};

export const uploadProjectFile = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        status: 'error',
        message: 'No file uploaded',
      });
    }

    const project = await Project.findByIdAndUpdate(
      projectId,
      {
        $push: {
          files: {
            name: file.originalname,
            url: file.path,
            uploadDate: new Date(),
            uploadedBy: (req as any).user._id,
          },
        },
      },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found',
      });
    }

    return res.json({
      status: 'success',
      message: 'File uploaded successfully',
      data: {
        file: {
          name: file.originalname,
          url: file.path,
          uploadDate: new Date(),
        },
      },
    });
  } catch (error: any) {
    console.error('Upload project file error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to upload file',
      error: error.message,
    });
  }
};