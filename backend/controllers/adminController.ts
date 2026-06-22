import { Request, Response } from 'express';
import User from '../models/User';
import Project from '../models/Project';
import Payment from '../models/Payment';
import Invoice from '../models/Invoice';
import Service from '../models/Service';
import { sendEmail } from '../utils/emailService';

export const getDashboardStats = async (_req: Request, res: Response) => {
  try {
    // User statistics
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });
    const newUsersThisMonth = await User.countDocuments({
      createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
    });

    // Project statistics
    const totalProjects = await Project.countDocuments();
    const activeProjects = await Project.countDocuments({ status: 'active' });
    const completedProjects = await Project.countDocuments({ status: 'completed' });

    // Payment statistics
    const totalRevenue = await Payment.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    
    const monthlyRevenue = await Payment.aggregate([
      { 
        $match: { 
          status: 'completed',
          completedAt: { 
            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) 
          } 
        } 
      },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const pendingPayments = await Payment.countDocuments({ status: 'pending' });

    // Invoice statistics
    const totalInvoices = await Invoice.countDocuments();
    const paidInvoices = await Invoice.countDocuments({ status: 'paid' });
    const overdueInvoices = await Invoice.countDocuments({ 
      status: 'pending',
      dueDate: { $lt: new Date() }
    });

    // Service statistics
    const totalServices = await Service.countDocuments();
    const activeServices = await Service.countDocuments({ isActive: true });

    return res.json({
      status: 'success',
      data: {
        stats: {
          users: {
            total: totalUsers,
            active: activeUsers,
            newThisMonth: newUsersThisMonth,
          },
          projects: {
            total: totalProjects,
            active: activeProjects,
            completed: completedProjects,
          },
          payments: {
            totalRevenue: totalRevenue[0]?.total || 0,
            monthlyRevenue: monthlyRevenue[0]?.total || 0,
            pending: pendingPayments,
          },
          invoices: {
            total: totalInvoices,
            paid: paidInvoices,
            overdue: overdueInvoices,
          },
          services: {
            total: totalServices,
            active: activeServices,
          },
        },
      },
    });
  } catch (error: any) {
    console.error('Get dashboard stats error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch dashboard statistics',
      error: error.message,
    });
  }
};

export const getRecentActivities = async (req: Request, res: Response) => {
  try {
    const { limit = 10 } = req.query;

    // Get recent payments
    const recentPayments = await Payment.find({ status: 'completed' })
      .populate('user', 'name email')
      .populate('project', 'title')
      .sort({ completedAt: -1 })
      .limit(Number(limit));

    // Get recent projects
    const recentProjects = await Project.find()
      .populate('client.userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(Number(limit));

    // Get recent users
    const recentUsers = await User.find()
      .select('name email role createdAt')
      .sort({ createdAt: -1 })
      .limit(Number(limit));

    // Combine and sort all activities
    const activities = [
      ...recentPayments.map(payment => ({
        type: 'payment' as const,
        description: `Payment received from ${(payment.user as any)?.name || 'User'} for ${(payment.project as any)?.title || 'service'}`,
        amount: payment.amount,
        currency: payment.currency,
        timestamp: payment.completedAt,
        user: payment.user,
      })),
      ...recentProjects.map(project => ({
        type: 'project' as const,
        description: `New project created: ${project.title}`,
        client: project.client,
        status: project.status,
        timestamp: project.createdAt,
      })),
      ...recentUsers.map(user => ({
        type: 'user' as const,
        description: `New ${user.role} registered: ${user.name}`,
        user: { name: user.name, email: user.email, role: user.role },
        timestamp: user.createdAt,
      })),
    ].sort((a, b) => new Date(b.timestamp as Date).getTime() - new Date(a.timestamp as Date).getTime())
     .slice(0, Number(limit));

    return res.json({
      status: 'success',
      data: {
        activities,
      },
    });
  } catch (error: any) {
    console.error('Get recent activities error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch recent activities',
      error: error.message,
    });
  }
};

export const getRevenueAnalytics = async (req: Request, res: Response) => {
  try {
    const { period = 'month' } = req.query; // month, quarter, year

    let dateRange: any = {};
    const now = new Date();

    switch (period) {
      case 'month':
        dateRange = {
          $gte: new Date(now.getFullYear(), now.getMonth(), 1),
          $lte: now,
        };
        break;
      case 'quarter':
        const quarterStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
        dateRange = {
          $gte: quarterStart,
          $lte: now,
        };
        break;
      case 'year':
        dateRange = {
          $gte: new Date(now.getFullYear(), 0, 1),
          $lte: now,
        };
        break;
      default:
        dateRange = {
          $gte: new Date(now.getFullYear(), now.getMonth(), 1),
          $lte: now,
        };
    }

    // Revenue by date
    const revenueByDate = await Payment.aggregate([
      {
        $match: {
          status: 'completed',
          completedAt: dateRange,
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: '%Y-%m-%d',
              date: '$completedAt',
            },
          },
          revenue: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Revenue by service type
    const revenueByService = await Payment.aggregate([
      {
        $match: {
          status: 'completed',
          completedAt: dateRange,
        },
      },
      {
        $group: {
          _id: '$serviceType',
          revenue: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ]);

    // Revenue by payment method
    const revenueByMethod = await Payment.aggregate([
      {
        $match: {
          status: 'completed',
          completedAt: dateRange,
        },
      },
      {
        $group: {
          _id: '$paymentMethod',
          revenue: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ]);

    return res.json({
      status: 'success',
      data: {
        period,
        revenueByDate,
        revenueByService,
        revenueByMethod,
      },
    });
  } catch (error: any) {
    console.error('Get revenue analytics error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch revenue analytics',
      error: error.message,
    });
  }
};

export const getProjectAnalytics = async (_req: Request, res: Response) => {
  try {
    // Projects by status
    const projectsByStatus = await Project.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    // Projects by timeline (completion rate)
    const currentDate = new Date();
    const projectsTimeline = await Project.aggregate([
      {
        $project: {
          title: 1,
          status: 1,
          'timeline.startDate': 1,
          'timeline.endDate': 1,
          isOnTrack: {
            $cond: {
              if: {
                $and: [
                  { $ne: ['$status', 'completed'] },
                  { $gt: [{ $ifNull: ['$timeline.endDate', currentDate] }, currentDate] },
                ],
              },
              then: true,
              else: false,
            },
          },
          isOverdue: {
            $cond: {
              if: {
                $and: [
                  { $ne: ['$status', 'completed'] },
                  { $lt: [{ $ifNull: ['$timeline.endDate', currentDate] }, currentDate] },
                ],
              },
              then: true,
              else: false,
            },
          },
        },
      },
      {
        $group: {
          _id: null,
          onTrack: { $sum: { $cond: ['$isOnTrack', 1, 0] } },
          overdue: { $sum: { $cond: ['$isOverdue', 1, 0] } },
          completed: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } },
        },
      },
    ]);

    // Projects by client type (new vs returning)
    const projectsByClientType = await Project.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: 'client.userId',
          foreignField: '_id',
          as: 'clientData',
        },
      },
      {
        $unwind: '$clientData',
      },
      {
        $group: {
          _id: '$clientData._id',
          clientName: { $first: '$clientData.name' },
          projectCount: { $sum: 1 },
          totalSpent: {
            $sum: {
              $cond: [
                { $eq: ['$paymentStatus', 'paid'] },
                '$budget.amount',
                0,
              ],
            },
          },
        },
      },
      {
        $sort: { projectCount: -1 },
      },
      {
        $limit: 10,
      },
    ]);

    return res.json({
      status: 'success',
      data: {
        projectsByStatus,
        projectsTimeline: projectsTimeline[0] || { onTrack: 0, overdue: 0, completed: 0 },
        topClients: projectsByClientType,
      },
    });
  } catch (error: any) {
    console.error('Get project analytics error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch project analytics',
      error: error.message,
    });
  }
};

export const systemHealthCheck = async (_req: Request, res: Response) => {
  try {
    const health = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      services: {} as any,
    };

    // Database connection check
    try {
      await User.findOne().limit(1);
      health.services.database = 'connected';
    } catch (error) {
      health.services.database = 'disconnected';
      health.status = 'unhealthy';
    }

    // Payment providers check
    try {
      // Check Paystack
      const Paystack = require('paystack')(process.env.PAYSTACK_SECRET_KEY!);
      await Paystack.transaction.list({ perPage: 1 });
      health.services.paystack = 'connected';
    } catch (error) {
      health.services.paystack = 'disconnected';
      health.status = 'unhealthy';
    }

    try {
      // Check Stripe
      const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY!);
      await stripe.balance.retrieve();
      health.services.stripe = 'connected';
    } catch (error) {
      health.services.stripe = 'disconnected';
      health.status = 'unhealthy';
    }

    // Email service check (simplified)
    health.services.email = process.env.EMAIL_HOST ? 'configured' : 'not configured';

    // System resources
    health.services.memory = {
      used: process.memoryUsage().heapUsed / 1024 / 1024,
      total: process.memoryUsage().heapTotal / 1024 / 1024,
    };

    health.services.uptime = process.uptime();

    return res.json({
      status: 'success',
      data: {
        health,
      },
    });
  } catch (error: any) {
    console.error('System health check error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to perform system health check',
      error: error.message,
    });
  }
};

export const bulkOperations = async (req: Request, res: Response) => {
  try {
    const { operation, data, ids } = req.body;

    let result: any;

    switch (operation) {
      case 'activate_users':
        result = await User.updateMany(
          { _id: { $in: ids } },
          { isActive: true }
        );
        break;

      case 'deactivate_users':
        result = await User.updateMany(
          { _id: { $in: ids } },
          { isActive: false }
        );
        break;

      case 'update_project_status':
        result = await Project.updateMany(
          { _id: { $in: ids } },
          { status: data.status }
        );
        break;

      case 'send_bulk_email':
        // Implement bulk email sending
        result = await sendBulkEmail(ids, data);
        break;

      default:
        return res.status(400).json({
          status: 'error',
          message: 'Invalid operation specified',
        });
    }

    return res.json({
      status: 'success',
      message: `Bulk operation '${operation}' completed successfully`,
      data: {
        result,
      },
    });
  } catch (error: any) {
    console.error('Bulk operations error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to perform bulk operations',
      error: error.message,
    });
  }
};

// Helper function for bulk email
async function sendBulkEmail(userIds: string[], emailData: any): Promise<any[]> {
  try {
    const users = await User.find({ _id: { $in: userIds } });
    
    const results: any[] = [];
    
    for (const user of users) {
      try {
        await sendEmail({
          to: user.email,
          subject: emailData.subject,
          template: emailData.template || 'generic',
          context: {
            name: user.name,
            ...emailData.context,
          },
        });
        results.push({ userId: user._id, status: 'sent' });
      } catch (error: any) {
        results.push({ userId: user._id, status: 'failed', error: error.message });
      }
    }
    
    return results;
  } catch (error: any) {
    console.error('sendBulkEmail error:', error);
    // Return an empty array in case of error
    return [];
  }
}