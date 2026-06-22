// frontend/pages/dashboard/reports/index.tsx

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  BarChart3,
  PieChart,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  Printer,
  Filter,
  Calendar,
  RefreshCw,
  MoreHorizontal,
  Eye,
  Share2,
  FileText,
  Target,
  Award,
  Star,
  Heart,
  Zap,
  Activity,
  Layers,
  Settings,
  ChevronRight,
  ChevronDown,
  Plus,
  Search,
  Grid,
  List,
  PieChart as PieChartIcon,
  BarChart2,
  LineChart,
  TrendingUp as TrendingUpIcon,
  Target as TargetIcon,
  Award as AwardIcon,
  DollarSign as DollarSignIcon,
  Users as UsersIcon,
  Clock as ClockIcon,
  CheckCircle as CheckCircleIcon,
  AlertCircle as AlertCircleIcon,
  FileText as FileTextIcon,
  Share2 as Share2Icon,
  Download as DownloadIcon,
  Printer as PrinterIcon,
  Filter as FilterIcon,
  Calendar as CalendarIcon,
  RefreshCw as RefreshCwIcon,
  MoreHorizontal as MoreHorizontalIcon,
  Eye as EyeIcon,
  Settings as SettingsIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
  Plus as PlusIcon,
  Search as SearchIcon,
  Grid as GridIcon,
  List as ListIcon
} from 'lucide-react';
import { useApi } from '../../../utils/hooks/useApi';
import { formatCurrency, formatDate } from '../../../utils/helpers/format';

interface AnalyticsData {
  overview: {
    totalRevenue: number;
    activeProjects: number;
    completedProjects: number;
    teamProductivity: number;
    clientSatisfaction: number;
    overdueTasks: number;
  };
  revenue: {
    monthly: Array<{ month: string; revenue: number; growth: number }>;
    byService: Array<{ service: string; revenue: number; percentage: number }>;
  };
  projects: {
    byStatus: Array<{ status: string; count: number; color: string }>;
    byPriority: Array<{ priority: string; count: number; color: string }>;
    timelinePerformance: Array<{ month: string; onTime: number; delayed: number }>;
  };
  team: {
    performance: Array<{ name: string; role: string; hours: number; tasks: number; rating: number }>;
    availability: { available: number; busy: number; away: number; offline: number };
  };
  clients: {
    satisfaction: Array<{ client: string; project: string; rating: number; feedback: string }>;
    retention: number;
    acquisition: number;
  };
}

export default function ReportsPage() {
  const { data: analyticsData, loading, refetch } = useApi<{ analytics: AnalyticsData }>('/dashboard/analytics');
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [viewMode, setViewMode] = useState<'overview' | 'revenue' | 'projects' | 'team' | 'clients'>('overview');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (analyticsData?.analytics) {
      setData(analyticsData.analytics);
    }
  }, [analyticsData]);

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    setExporting(true);
    // Simulate export
    setTimeout(() => {
      console.log(`Exporting as ${format}...`);
      setExporting(false);
    }, 1500);
  };

  if (loading || !data) {
    return (
      <DashboardLayout title="Analytics" subtitle="Loading analytics data...">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading analytics data...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const timeRanges = [
    { id: 'week', label: 'Last 7 Days' },
    { id: 'month', label: 'Last 30 Days' },
    { id: 'quarter', label: 'Last Quarter' },
    { id: 'year', label: 'Last Year' },
  ];

  const viewModes = [
    { id: 'overview', label: 'Overview', icon: GridIcon },
    { id: 'revenue', label: 'Revenue', icon: DollarSignIcon },
    { id: 'projects', label: 'Projects', icon: TargetIcon },
    { id: 'team', label: 'Team', icon: UsersIcon },
    { id: 'clients', label: 'Clients', icon: AwardIcon },
  ];

  return (
    <>
      <Head>
        <title>Analytics & Reports | Dashboard</title>
        <meta name="description" content="Comprehensive analytics and reporting dashboard" />
      </Head>

      <DashboardLayout
        title="Analytics & Reports"
        subtitle="Comprehensive insights into your business performance"
        actions={
          <div className="flex items-center space-x-3">
            <button className="hidden md:flex items-center px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300">
              <RefreshCwIcon className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <div className="relative">
              <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 flex items-center">
                <DownloadIcon className="w-4 h-4 mr-2" />
                Export
                <ChevronDownIcon className="w-4 h-4 ml-2" />
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg opacity-0 invisible hover:opacity-100 hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  <button onClick={() => handleExport('pdf')} className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50">
                    <FileTextIcon className="w-4 h-4 mr-3" />
                    Export as PDF
                  </button>
                  <button onClick={() => handleExport('excel')} className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50">
                    <FileTextIcon className="w-4 h-4 mr-3" />
                    Export as Excel
                  </button>
                  <button onClick={() => handleExport('csv')} className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50">
                    <FileTextIcon className="w-4 h-4 mr-3" />
                    Export as CSV
                  </button>
                </div>
              </div>
            </div>
            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 flex items-center">
              <PrinterIcon className="w-4 h-4 mr-2" />
              Print
            </button>
          </div>
        }
      >
        {/* Controls */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Time Range Selector */}
            <div className="flex items-center space-x-2">
              {timeRanges.map((range) => (
                <button
                  key={range.id}
                  onClick={() => setTimeRange(range.id as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    timeRange === range.id
                      ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white'
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>

            {/* View Mode Selector */}
            <div className="flex items-center space-x-2">
              {viewModes.map((mode) => {
                const ModeIcon = mode.icon;
                return (
                  <button
                    key={mode.id}
                    onClick={() => setViewMode(mode.id as any)}
                    className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                      viewMode === mode.id
                        ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white'
                        : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <ModeIcon className="w-4 h-4 mr-2" />
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        {viewMode === 'overview' && (
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                    <DollarSignIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex items-center text-green-600 dark:text-green-400">
                    <TrendingUpIcon className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">+12.5%</span>
                  </div>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {formatCurrency(data.overview.totalRevenue, 'USD', 0)}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Total Revenue</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-2">From last period</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20">
                    <TargetIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="flex items-center text-green-600 dark:text-green-400">
                    <TrendingUpIcon className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">+8.2%</span>
                  </div>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {data.overview.activeProjects}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Active Projects</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-2">
                  {data.overview.completedProjects} completed this period
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                    <UsersIcon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="flex items-center text-green-600 dark:text-green-400">
                    <TrendingUpIcon className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">+5.7%</span>
                  </div>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {data.overview.teamProductivity}%
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Team Productivity</div>
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-4">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    style={{ width: `${data.overview.teamProductivity}%` }}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500/20 to-yellow-500/20">
                    <Star className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="flex items-center text-green-600 dark:text-green-400">
                    <TrendingUpIcon className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">+3.4%</span>
                  </div>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {data.overview.clientSatisfaction}/10
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Client Satisfaction</div>
                <div className="flex items-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                  <span className="text-xs text-slate-600 dark:text-slate-400 ml-2">
                    ({data.overview.clientSatisfaction}/10)
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Charts Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Revenue Trend */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Revenue Trend</h3>
                    <p className="text-slate-600 dark:text-slate-400">Monthly revenue and growth</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                      <MoreHorizontalIcon className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                </div>
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600 dark:text-slate-400">Revenue Chart Visualization</p>
                    <p className="text-slate-500 dark:text-slate-500 text-sm mt-2">
                      Monthly revenue data would appear here
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-slate-900 dark:text-white">
                        {formatCurrency(
                          data.revenue.monthly.reduce((sum, month) => sum + month.revenue, 0),
                          'USD',
                          0
                        )}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Total this period</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600 dark:text-green-400">
                        +{data.revenue.monthly[data.revenue.monthly.length - 1]?.growth || 0}%
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Growth rate</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Project Status Distribution */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Project Status</h3>
                    <p className="text-slate-600 dark:text-slate-400">Distribution by status</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                      <MoreHorizontalIcon className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                </div>
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center">
                    <PieChartIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600 dark:text-slate-400">Project Status Chart</p>
                    <p className="text-slate-500 dark:text-slate-500 text-sm mt-2">
                      Pie chart visualization would appear here
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                  <div className="grid grid-cols-2 gap-4">
                    {data.projects.byStatus.map((status) => (
                      <div key={status.status} className="flex items-center">
                        <div
                          className="w-3 h-3 rounded-full mr-3"
                          style={{ backgroundColor: status.color }}
                        />
                        <div>
                          <div className="font-medium text-slate-900 dark:text-white">{status.count}</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">{status.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Team Performance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Team Performance</h3>
                  <p className="text-slate-600 dark:text-slate-400">Individual performance metrics</p>
                </div>
                <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                  View All <ChevronRightIcon className="w-4 h-4 inline ml-1" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Team Member</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Role</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Hours</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Tasks</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Rating</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.team.performance.map((member, index) => (
                      <tr key={index} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="py-4 px-4">
                          <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                              <span className="font-bold text-white text-xs">{member.name.charAt(0)}</span>
                            </div>
                            <span className="font-medium">{member.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-slate-600 dark:text-slate-400">{member.role}</td>
                        <td className="py-4 px-4">
                          <div className="font-medium">{member.hours}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium">{member.tasks}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                            <span className="font-medium">{member.rating}/5</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="w-24 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                              style={{ width: `${(member.rating / 5) * 100}%` }}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}

        {/* Revenue View */}
        {viewMode === 'revenue' && (
          <div className="space-y-8">
            {/* Revenue Overview */}
            <div className="grid lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Revenue Analysis</h3>
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center">
                    <LineChart className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600 dark:text-slate-400">Revenue Analysis Chart</p>
                    <p className="text-slate-500 dark:text-slate-500 text-sm mt-2">
                      Detailed revenue trends and analysis
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Revenue by Service</h3>
                <div className="space-y-4">
                  {data.revenue.byService.map((service, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{service.service}</span>
                        <span className="text-sm font-medium">{service.percentage}%</span>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                          style={{ width: `${service.percentage}%` }}
                        />
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {formatCurrency(service.revenue, 'USD', 0)}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Revenue Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
            >
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Monthly Revenue</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Month</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Revenue</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Growth</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Projects</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Avg. Project Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.revenue.monthly.map((month, index) => (
                      <tr key={index} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="py-4 px-4 font-medium">{month.month}</td>
                        <td className="py-4 px-4">
                          <div className="font-semibold">{formatCurrency(month.revenue, 'USD', 0)}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className={`flex items-center ${month.growth >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                            {month.growth >= 0 ? (
                              <TrendingUpIcon className="w-4 h-4 mr-1" />
                            ) : (
                              <TrendingDown className="w-4 h-4 mr-1" />
                            )}
                            <span>{Math.abs(month.growth)}%</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium">{Math.floor(month.revenue / 2500)}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium">{formatCurrency(month.revenue / Math.max(1, Math.floor(month.revenue / 2500)), 'USD', 0)}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}

        {/* Projects View */}
        {viewMode === 'projects' && (
          <div className="space-y-8">
            {/* Project Metrics */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { label: 'On-Time Delivery', value: data.projects.timelinePerformance.reduce((acc, curr) => acc + curr.onTime, 0), total: 100, color: 'from-green-500 to-emerald-500' },
                { label: 'Budget Adherence', value: 92, total: 100, color: 'from-blue-500 to-cyan-500' },
                { label: 'Client Satisfaction', value: data.overview.clientSatisfaction * 10, total: 100, color: 'from-purple-500 to-pink-500' },
              ].map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
                >
                  <div className="text-center">
                    <div className={`text-4xl font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent mb-2`}>
                      {metric.value}%
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-4">{metric.label}</div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${metric.color}`}
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Project Performance */}
            <div className="grid lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Timeline Performance</h3>
                <div className="space-y-4">
                  {data.projects.timelinePerformance.map((timeline, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{timeline.month}</span>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-green-600 dark:text-green-400">{timeline.onTime}% on time</span>
                          <span className="text-sm text-red-600 dark:text-red-400">{timeline.delayed}% delayed</span>
                        </div>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                          style={{ width: `${timeline.onTime}%` }}
                        />
                        <div
                          className="h-full bg-gradient-to-r from-red-500 to-pink-500"
                          style={{ width: `${timeline.delayed}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Project Priority Distribution</h3>
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center">
                    <PieChartIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600 dark:text-slate-400">Priority Distribution Chart</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  {data.projects.byPriority.map((priority, index) => (
                    <div key={index} className="flex items-center">
                      <div
                        className="w-3 h-3 rounded-full mr-3"
                        style={{ backgroundColor: priority.color }}
                      />
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">{priority.count} projects</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400 capitalize">{priority.priority}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {/* Team View */}
        {viewMode === 'team' && (
          <div className="space-y-8">
            {/* Team Overview */}
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Team Availability</h3>
                <div className="space-y-6">
                  {Object.entries(data.team.availability).map(([status, count], index) => (
                    <div key={status}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-slate-900 dark:text-white capitalize">{status}</span>
                        <span className="text-sm font-medium">{count} members</span>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            status === 'available' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                            status === 'busy' ? 'bg-gradient-to-r from-yellow-500 to-amber-500' :
                            status === 'away' ? 'bg-gradient-to-r from-orange-500 to-red-500' :
                            'bg-gradient-to-r from-gray-500 to-gray-400'
                          }`}
                          style={{ width: `${(count / Object.values(data.team.availability).reduce((a, b) => a + b, 0)) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Performance Leaders</h3>
                <div className="space-y-4">
                  {data.team.performance
                    .sort((a, b) => b.rating - a.rating)
                    .slice(0, 3)
                    .map((member, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                            <span className="font-bold text-white">{member.name.charAt(0)}</span>
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">{member.name}</div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">{member.role}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-slate-900 dark:text-white">{member.rating}/5</div>
                          <div className="flex items-center justify-end">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(member.rating) ? 'text-yellow-500 fill-current' : 'text-slate-300'}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {/* Clients View */}
        {viewMode === 'clients' && (
          <div className="space-y-8">
            {/* Client Metrics */}
            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <div className="text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent mb-2">
                    {data.clients.retention}%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Client Retention Rate</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <div className="text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mb-2">
                    {data.clients.acquisition}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">New Clients This Period</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <div className="text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
                    {data.overview.clientSatisfaction}/10
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Average Satisfaction</div>
                </div>
              </motion.div>
            </div>

            {/* Client Feedback */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
            >
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Client Satisfaction</h3>
              <div className="space-y-6">
                {data.clients.satisfaction.map((client, index) => (
                  <div key={index} className="flex items-start p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{client.client}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{client.project}</p>
                        </div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < client.rating ? 'text-yellow-500 fill-current' : 'text-slate-300'}`}
                            />
                          ))}
                          <span className="ml-2 font-medium">{client.rating}/5</span>
                        </div>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">{client.feedback}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {/* Export Indicator */}
        {exporting && (
          <div className="fixed bottom-4 right-4 bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-lg flex items-center">
            <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mr-3"></div>
            <span className="text-sm text-slate-700 dark:text-slate-300">Exporting report...</span>
          </div>
        )}
      </DashboardLayout>
    </>
  );
}