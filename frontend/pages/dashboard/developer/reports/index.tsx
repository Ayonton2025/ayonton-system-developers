// C:\Users\User\Documents\ayonton-system-developers\frontend\pages\dashboard\developer\reports\index.tsx

'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import Sidebar from '../../../../components/Dashboard/Sidebar';
import Topbar from '../../../../components/Dashboard/Topbar';
import StatsCard from '../../../../components/Dashboard/StatsCard';
import {
  TrendingUp,
  Clock,
  DollarSign,
  CheckCircle,
  Download,
  Calendar,
  Filter,
  BarChart3,
  PieChart,
  FileText
} from 'lucide-react';
import { motion } from 'framer-motion';

interface ReportData {
  id: string;
  title: string;
  period: string;
  type: 'weekly' | 'monthly' | 'quarterly';
  status: 'generated' | 'pending' | 'failed';
  createdAt: Date;
  downloadUrl?: string;
}

export default function DeveloperReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter'>('week');
  const [loading, setLoading] = useState(false);

  // Mock data for reports
  const reports: ReportData[] = [
    {
      id: '1',
      title: 'Weekly Performance Report',
      period: 'Dec 1-7, 2024',
      type: 'weekly',
      status: 'generated',
      createdAt: new Date('2024-12-07'),
      downloadUrl: '#'
    },
    {
      id: '2',
      title: 'Project Time Analysis',
      period: 'November 2024',
      type: 'monthly',
      status: 'generated',
      createdAt: new Date('2024-12-01'),
      downloadUrl: '#'
    },
    {
      id: '3',
      title: 'Q4 Developer Performance',
      period: 'Oct-Dec 2024',
      type: 'quarterly',
      status: 'pending',
      createdAt: new Date('2024-12-05')
    },
    {
      id: '4',
      title: 'Task Completion Report',
      period: 'Nov 25-Dec 1, 2024',
      type: 'weekly',
      status: 'generated',
      createdAt: new Date('2024-12-02'),
      downloadUrl: '#'
    }
  ];

  const stats = [
    {
      title: 'Total Hours This Week',
      value: '42.5h',
      icon: Clock,
      iconColor: 'text-blue-500',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30',
      change: { value: 12, type: 'increase' as const }
    },
    {
      title: 'Tasks Completed',
      value: '24/30',
      icon: CheckCircle,
      iconColor: 'text-green-500',
      iconBg: 'bg-green-100 dark:bg-green-900/30',
      change: { value: 8, type: 'increase' as const }
    },
    {
      title: 'Billable Amount',
      value: '$2,125',
      icon: DollarSign,
      iconColor: 'text-purple-500',
      iconBg: 'bg-purple-100 dark:bg-purple-900/30',
      change: { value: 15, type: 'increase' as const }
    },
    {
      title: 'Performance Score',
      value: '92%',
      icon: TrendingUp,
      iconColor: 'text-orange-500',
      iconBg: 'bg-orange-100 dark:bg-orange-900/30',
      change: { value: 5, type: 'increase' as const }
    }
  ];

  const handleGenerateReport = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Report generation started. You will be notified when ready.');
    }, 1000);
  };

  const handleDownloadReport = (reportId: string) => {
    console.log('Downloading report:', reportId);
    // In production: trigger download
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="developer" />
      <Topbar 
        title="Reports & Analytics"
        subtitle="Track your performance and generate detailed reports"
      />

      <main className="lg:pl-64 pt-16">
        <div className="p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
                Developer Reports
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                Analyze your performance, track progress, and generate reports
              </p>
            </div>
            
            <div className="mt-4 md:mt-0 flex items-center space-x-3">
              <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </button>
              <button 
                onClick={handleGenerateReport}
                disabled={loading}
                className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg hover:shadow-lg transition-all flex items-center disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Stats Cards */}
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
                delay={index * 0.1}
              />
            ))}
          </div>

          {/* Period Selector */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Report History
              </h2>
              <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                {(['week', 'month', 'quarter'] as const).map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-4 py-2 rounded-md text-sm transition-colors ${
                      selectedPeriod === period
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {period.charAt(0).toUpperCase() + period.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Reports List */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <div className="grid grid-cols-5 gap-4 text-sm font-semibold text-slate-900 dark:text-white">
                  <div>Report Title</div>
                  <div>Period</div>
                  <div>Type</div>
                  <div>Status</div>
                  <div>Actions</div>
                </div>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-700">
                {reports.map((report, index) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                  >
                    <div className="grid grid-cols-5 gap-4 items-center">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">
                          {report.title}
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                          Created {report.createdAt.toLocaleDateString()}
                        </div>
                      </div>
                      
                      <div className="text-slate-700 dark:text-slate-300">
                        {report.period}
                      </div>
                      
                      <div>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                          report.type === 'weekly' 
                            ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
                            : report.type === 'monthly'
                            ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400'
                            : 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                        }`}>
                          {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                        </span>
                      </div>
                      
                      <div>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                          report.status === 'generated'
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                            : report.status === 'pending'
                            ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400'
                            : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                        }`}>
                          {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {report.downloadUrl && (
                          <button
                            onClick={() => handleDownloadReport(report.id)}
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            title="Download"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        )}
                        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                          <BarChart3 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {reports.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    No reports found
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Generate your first report to get started
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Performance Trends
                </h3>
                <BarChart3 className="w-5 h-5 text-slate-400" />
              </div>
              <div className="space-y-4">
                {['Productivity', 'Task Completion', 'Code Quality', 'Communication'].map((metric, index) => (
                  <div key={metric}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-700 dark:text-slate-300">{metric}</span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {85 + index * 5}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                        style={{ width: `${85 + index * 5}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Report Types
                </h3>
                <PieChart className="w-5 h-5 text-slate-400" />
              </div>
              <div className="space-y-4">
                {[
                  { type: 'Time Tracking', count: 12, color: 'bg-blue-500' },
                  { type: 'Task Reports', count: 8, color: 'bg-green-500' },
                  { type: 'Performance', count: 5, color: 'bg-purple-500' },
                  { type: 'Billing', count: 3, color: 'bg-orange-500' }
                ].map((item) => (
                  <div key={item.type} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full ${item.color} mr-3`}></div>
                      <span className="text-slate-700 dark:text-slate-300">{item.type}</span>
                    </div>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {item.count} reports
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export const getServerSideProps = async () => {
  return { props: {} };
};