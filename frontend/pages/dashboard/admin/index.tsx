'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  Users,
  FolderKanban,
  CreditCard,
  TrendingUp,
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle,
  Activity,
  PieChart,
  BarChart3,
  Calendar,
  MessageSquare,
  Download,
  Filter,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../../utils/helpers/format';

interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalRevenue: number;
  monthlyRevenue: number;
  pendingPayments: number;
  overdueInvoices: number;
  newMessages: number;
}

interface RecentActivity {
  id: string;
  type: 'payment' | 'project' | 'user' | 'invoice';
  title: string;
  description: string;
  timestamp: Date;
  user: string;
  status: 'success' | 'warning' | 'error' | 'info';
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    activeUsers: 0,
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    totalRevenue: 0,
    monthlyRevenue: 0,
    pendingPayments: 0,
    overdueInvoices: 0,
    newMessages: 0,
  });
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('month');

  useEffect(() => {
    // Fetch dashboard data
    fetchDashboardData();
    fetchRecentActivity();
  }, [timeRange]);

  const fetchDashboardData = async () => {
    try {
      // Simulated API call
      setTimeout(() => {
        setStats({
          totalUsers: 245,
          activeUsers: 189,
          totalProjects: 84,
          activeProjects: 23,
          completedProjects: 48,
          totalRevenue: 156800,
          monthlyRevenue: 32500,
          pendingPayments: 12450,
          overdueInvoices: 3,
          newMessages: 12,
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const fetchRecentActivity = async () => {
    // Simulated activity data
    setRecentActivity([
      {
        id: '1',
        type: 'payment',
        title: 'Payment Received',
        description: 'John Smith paid $4,500 for E-commerce Platform',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        user: 'John Smith',
        status: 'success'
      },
      {
        id: '2',
        type: 'project',
        title: 'Project Started',
        description: 'Mobile Banking App development began',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        user: 'Sarah Williams',
        status: 'info'
      },
      {
        id: '3',
        type: 'user',
        title: 'New User Registered',
        description: 'Emma Davis joined as a client',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        user: 'System',
        status: 'success'
      },
      {
        id: '4',
        type: 'invoice',
        title: 'Invoice Overdue',
        description: 'Invoice INV-2024-003 is 5 days overdue',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        user: 'Finance System',
        status: 'error'
      },
      {
        id: '5',
        type: 'payment',
        title: 'Payment Failed',
        description: 'Payment of $2,500 failed for AI Chatbot System',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        user: 'Mike Wilson',
        status: 'warning'
      }
    ]);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return CheckCircle;
      case 'warning': return AlertCircle;
      case 'error': return AlertCircle;
      default: return Clock;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-600 dark:text-green-400';
      case 'warning': return 'text-yellow-600 dark:text-yellow-400';
      case 'error': return 'text-red-600 dark:text-red-400';
      default: return 'text-blue-600 dark:text-blue-400';
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Admin Dashboard" subtitle="Loading dashboard data...">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Head>
        <title>Admin Dashboard | Ayonton Systems</title>
        <meta name="description" content="Admin dashboard for managing the system" />
      </Head>

      <DashboardLayout
        title="Admin Dashboard"
        subtitle="Monitor and manage your system performance"
        actions={
          <div className="flex items-center space-x-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <Download className="w-4 h-4" />
            </button>
            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        }
      >
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-blue-100">Total Revenue</p>
                <h3 className="text-3xl font-bold mt-2">{formatCurrency(stats.totalRevenue, 'USD', 0)}</h3>
              </div>
              <div className="p-3 bg-white/20 rounded-xl">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center text-blue-100 text-sm">
              <TrendingUp className="w-4 h-4 mr-2" />
              <span>+12.5% from last month</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-green-100">Active Projects</p>
                <h3 className="text-3xl font-bold mt-2">{stats.activeProjects}</h3>
              </div>
              <div className="p-3 bg-white/20 rounded-xl">
                <FolderKanban className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center text-green-100 text-sm">
              <Activity className="w-4 h-4 mr-2" />
              <span>{stats.completedProjects} completed</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-purple-100">Total Users</p>
                <h3 className="text-3xl font-bold mt-2">{stats.totalUsers}</h3>
              </div>
              <div className="p-3 bg-white/20 rounded-xl">
                <Users className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center text-purple-100 text-sm">
              <CheckCircle className="w-4 h-4 mr-2" />
              <span>{stats.activeUsers} active</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-orange-100">Pending Actions</p>
                <h3 className="text-3xl font-bold mt-2">
                  {stats.pendingPayments + stats.overdueInvoices}
                </h3>
              </div>
              <div className="p-3 bg-white/20 rounded-xl">
                <AlertCircle className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center text-orange-100 text-sm">
              <Clock className="w-4 h-4 mr-2" />
              <span>{stats.overdueInvoices} invoices overdue</span>
            </div>
          </motion.div>
        </div>

        {/* Charts and Analytics */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Revenue Overview
                </h3>
                <p className="text-slate-600 dark:text-slate-400">Monthly revenue trends</p>
              </div>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                <MoreHorizontal className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="h-64 flex items-center justify-center">
              {/* Placeholder for chart */}
              <div className="text-center">
                <BarChart3 className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                <p className="text-slate-500 dark:text-slate-400">Revenue chart will be displayed here</p>
              </div>
            </div>
          </div>

          {/* Project Status */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Project Status
                </h3>
                <p className="text-slate-600 dark:text-slate-400">Distribution by status</p>
              </div>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                <MoreHorizontal className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="h-64 flex items-center justify-center">
              {/* Placeholder for pie chart */}
              <div className="text-center">
                <PieChart className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                <p className="text-slate-500 dark:text-slate-400">Project status chart</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Recent Activity
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">Latest system activities</p>
                </div>
                <button
                  onClick={() => router.push('/dashboard/admin/activity')}
                  className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium"
                >
                  View all →
                </button>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const StatusIcon = getStatusIcon(activity.status);
                  return (
                    <div
                      key={activity.id}
                      className="flex items-start p-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg transition-colors"
                    >
                      <div className={`p-2 rounded-lg ${getStatusColor(activity.status)} bg-opacity-10 mr-4`}>
                        <StatusIcon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-slate-900 dark:text-white">
                          {activity.title}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                          {activity.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {formatDate(activity.timestamp, { hour: 'numeric', minute: 'numeric' })}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            by {activity.user}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl border border-primary-500/20 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => router.push('/dashboard/admin/users/new')}
                  className="w-full flex items-center justify-center px-4 py-3 bg-primary-500/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-500/30 transition-colors"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Add New User
                </button>
                <button
                  onClick={() => router.push('/dashboard/admin/projects/assign')}
                  className="w-full flex items-center justify-center px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <FolderKanban className="w-5 h-5 mr-2" />
                  Assign Projects
                </button>
                <button
                  onClick={() => router.push('/dashboard/admin/payments')}
                  className="w-full flex items-center justify-center px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Review Payments
                </button>
                <button
                  onClick={() => router.push('/dashboard/messages/new')}
                  className="w-full flex items-center justify-center px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Send Broadcast
                </button>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                System Status
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300">Database</span>
                  <span className="flex items-center text-green-600 dark:text-green-400">
                    <CheckCircle className="w-4 h-4 mr-1" /> Online
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300">Payment Gateway</span>
                  <span className="flex items-center text-green-600 dark:text-green-400">
                    <CheckCircle className="w-4 h-4 mr-1" /> Active
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300">Email Service</span>
                  <span className="flex items-center text-green-600 dark:text-green-400">
                    <CheckCircle className="w-4 h-4 mr-1" /> Running
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300">Storage</span>
                  <span className="text-slate-700 dark:text-slate-300">65% used</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}