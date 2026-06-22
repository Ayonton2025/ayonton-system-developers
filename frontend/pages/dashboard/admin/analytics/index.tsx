'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Head from 'next/head';
import { useRouter } from 'next/navigation';
import DashboardLayout from '../../Layout';
import StatsCard from '../../../../components/Dashboard/StatsCard';
import RevenueChart from '../../../../components/Admin/RevenueChart';
import {
  Users,
  Folder,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  Filter,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Target,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { formatCurrency } from '../../../../utils/helpers/format';

export default function AnalyticsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [serviceData, setServiceData] = useState<any[]>([]);

  // Mock data - Replace with API calls
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      // Simulate API delay
      setTimeout(() => {
        // Revenue data
        const mockRevenueData = [
          { date: 'Jan', revenue: 45000, projects: 12, averageTicket: 3750 },
          { date: 'Feb', revenue: 52000, projects: 15, averageTicket: 3467 },
          { date: 'Mar', revenue: 48000, projects: 14, averageTicket: 3429 },
          { date: 'Apr', revenue: 61000, projects: 18, averageTicket: 3389 },
          { date: 'May', revenue: 55000, projects: 16, averageTicket: 3438 },
          { date: 'Jun', revenue: 72000, projects: 20, averageTicket: 3600 },
        ];

        // Service data
        const mockServiceData = [
          { name: 'Web Development', value: 185000, color: '#8B5CF6' },
          { name: 'Mobile Apps', value: 125000, color: '#10B981' },
          { name: 'AI Solutions', value: 95000, color: '#F59E0B' },
          { name: 'Cloud Services', value: 75000, color: '#3B82F6' },
          { name: 'Consulting', value: 60000, color: '#EF4444' },
        ];

        setRevenueData(mockRevenueData);
        setServiceData(mockServiceData);
        setLoading(false);
      }, 1000);
    };

    fetchData();
  }, [period]);

  const stats = [
    {
      title: 'Total Revenue',
      value: formatCurrency(580000, 'USD', 0),
      icon: DollarSign,
      iconColor: 'text-green-600 dark:text-green-400',
      iconBg: 'bg-green-500/10',
      change: { value: 12.5, type: 'increase' as const }
    },
    {
      title: 'Active Projects',
      value: '24',
      icon: Folder,
      iconColor: 'text-blue-600 dark:text-blue-400',
      iconBg: 'bg-blue-500/10',
      change: { value: 8, type: 'increase' as const }
    },
    {
      title: 'Total Users',
      value: '156',
      icon: Users,
      iconColor: 'text-purple-600 dark:text-purple-400',
      iconBg: 'bg-purple-500/10',
      change: { value: 5.2, type: 'increase' as const }
    },
    {
      title: 'Avg. Response Time',
      value: '2.4h',
      icon: Clock,
      iconColor: 'text-yellow-600 dark:text-yellow-400',
      iconBg: 'bg-yellow-500/10',
      change: { value: 15, type: 'decrease' as const }
    }
  ];

  const kpis = [
    {
      title: 'Project Completion Rate',
      value: '92%',
      target: '95%',
      status: 'on-track',
      icon: CheckCircle,
      color: 'bg-green-500/10 text-green-600 dark:text-green-400'
    },
    {
      title: 'Client Satisfaction',
      value: '4.8',
      target: '4.7',
      status: 'exceeding',
      icon: TrendingUp,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
    },
    {
      title: 'Revenue Growth',
      value: '+18%',
      target: '+15%',
      status: 'exceeding',
      icon: ArrowUpRight,
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400'
    },
    {
      title: 'Overdue Projects',
      value: '2',
      target: '0',
      status: 'needs-attention',
      icon: AlertCircle,
      color: 'bg-red-500/10 text-red-600 dark:text-red-400'
    }
  ];

  const topClients = [
    { name: 'TechCorp Inc.', revenue: 85000, projects: 3, growth: '+25%' },
    { name: 'FinancePro', revenue: 72000, projects: 2, growth: '+18%' },
    { name: 'Health Systems', revenue: 65000, projects: 4, growth: '+12%' },
    { name: 'Retail Solutions', revenue: 58000, projects: 3, growth: '+8%' },
    { name: 'Startup.io', revenue: 42000, projects: 2, growth: '+32%' },
  ];

  return (
    <>
      <Head>
        <title>Analytics Dashboard | Admin</title>
        <meta name="description" content="Analytics and insights dashboard" />
      </Head>

      <DashboardLayout
        title="Analytics Dashboard"
        subtitle="Track performance metrics and business insights"
        actions={
          <div className="flex items-center space-x-3">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as any)}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        }
      >
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              iconColor={stat.iconColor}
              iconBg={stat.iconBg}
              change={stat.change}
              loading={loading}
            />
          ))}
        </div>

        {/* Revenue Chart */}
        <div className="mb-8">
          <RevenueChart
            data={revenueData}
            serviceData={serviceData}
            loading={loading}
            period={period}
            onPeriodChange={(p) => setPeriod(p as any)}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - KPIs */}
          <div className="lg:col-span-2 space-y-8">
            {/* Key Performance Indicators */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  Key Performance Indicators
                </h3>
                <Target className="w-5 h-5 text-slate-400" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {kpis.map((kpi, index) => (
                  <motion.div
                    key={kpi.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-xl ${kpi.color} border border-transparent hover:border-current transition-colors cursor-pointer`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {kpi.title}
                      </div>
                      <kpi.icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-baseline justify-between">
                      <div className="text-2xl font-bold text-slate-900 dark:text-white">
                        {kpi.value}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        Target: {kpi.target}
                      </div>
                    </div>
                    <div className="mt-3 text-xs">
                      {kpi.status === 'exceeding' && (
                        <span className="text-green-600 dark:text-green-400 flex items-center">
                          <ArrowUpRight className="w-3 h-3 mr-1" />
                          Exceeding target
                        </span>
                      )}
                      {kpi.status === 'on-track' && (
                        <span className="text-blue-600 dark:text-blue-400">
                          On track
                        </span>
                      )}
                      {kpi.status === 'needs-attention' && (
                        <span className="text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Needs attention
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Top Clients */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  Top Clients
                </h3>
                <Users className="w-5 h-5 text-slate-400" />
              </div>

              <div className="space-y-4">
                {topClients.map((client, index) => (
                  <motion.div
                    key={client.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors cursor-pointer"
                    onClick={() => router.push(`/dashboard/admin/users?search=${client.name}`)}
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                        <span className="font-bold text-white">
                          {client.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {client.name}
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {client.projects} active projects
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {formatCurrency(client.revenue, 'USD', 0)}
                      </div>
                      <div className={`text-sm ${client.growth.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {client.growth} growth
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Insights */}
          <div className="space-y-8">
            {/* Performance Summary */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
                Performance Summary
              </h3>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    Monthly Recurring Revenue
                  </div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {formatCurrency(48500, 'USD', 0)}
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center">
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                    +8.2% from last month
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    Customer Acquisition Cost
                  </div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {formatCurrency(1250, 'USD', 0)}
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center">
                    <ArrowDownRight className="w-4 h-4 mr-1" />
                    -12% optimization
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    Customer Lifetime Value
                  </div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {formatCurrency(24500, 'USD', 0)}
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center">
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                    +15% increase
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Insights */}
            <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl border border-primary-500/20 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                Quick Insights
              </h3>

              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Activity className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-0.5" />
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">
                      Peak hours: 10AM - 2PM
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Most support tickets created
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <BarChart3 className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5" />
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">
                      Web Development trending
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      +25% increase in inquiries
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <PieChart className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">
                      High retention rate
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      92% client retention this quarter
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 py-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors text-sm font-medium">
                View detailed insights →
              </button>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                Recent Activity
              </h3>

              <div className="space-y-3">
                {[
                  { action: 'Project completed', client: 'E-commerce Platform', time: '2 hours ago' },
                  { action: 'New client onboarded', client: 'Healthcare Systems', time: '4 hours ago' },
                  { action: 'Payment received', client: 'FinancePro', time: '6 hours ago' },
                  { action: 'Milestone achieved', client: 'AI Chatbot', time: '1 day ago' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg transition-colors">
                    <div className="w-2 h-2 rounded-full bg-primary-500 mt-2"></div>
                    <div className="flex-1">
                      <div className="font-medium text-slate-900 dark:text-white">
                        {activity.action}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {activity.client}
                      </div>
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}