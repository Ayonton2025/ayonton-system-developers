// C:\Users\User\Documents\ayonton-system-developers\frontend\pages\dashboard\developer\time\index.tsx

'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import Sidebar from '../../../../components/Dashboard/Sidebar';
import Topbar from '../../../../components/Dashboard/Topbar';
import TimeTracker from '../../../../components/Developer/TimeTracker';
import StatsCard from '../../../../components/Dashboard/StatsCard';
import {
  Clock,
  DollarSign,
  Calendar,
  TrendingUp,
  Target,
  Download,
  BarChart3,
  Filter
} from 'lucide-react';

interface TimeEntry {
  id: string;
  projectId: string;
  projectName: string;
  projectColor: string;
  task: string;
  description?: string;
  startTime: Date;
  endTime?: Date;
  duration: number;
  billable: boolean;
  rate?: number;
  status: 'running' | 'paused' | 'stopped';
  tags: string[];
}

export default function DeveloperTimePage() {
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Mock time entries
  const timeEntries: TimeEntry[] = [
    {
      id: '1',
      projectId: '1',
      projectName: 'E-commerce Platform',
      projectColor: '#8B5CF6',
      task: 'Frontend Development',
      description: 'Implemented user dashboard components',
      startTime: new Date('2024-12-07T09:00:00'),
      endTime: new Date('2024-12-07T12:30:00'),
      duration: 210, // 3.5 hours
      billable: true,
      rate: 50,
      status: 'stopped',
      tags: ['React', 'UI']
    },
    {
      id: '2',
      projectId: '1',
      projectName: 'E-commerce Platform',
      projectColor: '#8B5CF6',
      task: 'API Integration',
      description: 'Connected frontend to user API endpoints',
      startTime: new Date('2024-12-07T13:30:00'),
      endTime: new Date('2024-12-07T15:45:00'),
      duration: 135, // 2.25 hours
      billable: true,
      rate: 50,
      status: 'stopped',
      tags: ['API', 'Backend']
    },
    {
      id: '3',
      projectId: '2',
      projectName: 'Mobile Banking App',
      projectColor: '#10B981',
      task: 'Bug Fixes',
      description: 'Fixed mobile responsiveness issues',
      startTime: new Date('2024-12-06T10:15:00'),
      endTime: new Date('2024-12-06T11:45:00'),
      duration: 90, // 1.5 hours
      billable: true,
      rate: 50,
      status: 'stopped',
      tags: ['Mobile', 'CSS']
    },
    {
      id: '4',
      projectId: '3',
      projectName: 'AI Chatbot System',
      projectColor: '#F59E0B',
      task: 'Database Optimization',
      startTime: new Date('2024-12-06T14:00:00'),
      endTime: new Date('2024-12-06T17:30:00'),
      duration: 210, // 3.5 hours
      billable: false,
      status: 'stopped',
      tags: ['Database', 'Performance']
    },
    {
      id: '5',
      projectId: '1',
      projectName: 'E-commerce Platform',
      projectColor: '#8B5CF6',
      task: 'Code Review',
      description: 'Reviewing PR #45 from team member',
      startTime: new Date('2024-12-07T16:00:00'),
      endTime: undefined,
      duration: 60, // 1 hour (still running)
      billable: true,
      rate: 50,
      status: 'running',
      tags: ['Review']
    }
  ];

  const stats = [
    {
      title: 'Today\'s Hours',
      value: '6.5h',
      icon: Clock,
      iconColor: 'text-blue-500',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30',
      change: { value: 15, type: 'increase' as const }
    },
    {
      title: 'Billable Amount',
      value: '$325',
      icon: DollarSign,
      iconColor: 'text-green-500',
      iconBg: 'bg-green-100 dark:bg-green-900/30',
      change: { value: 20, type: 'increase' as const }
    },
    {
      title: 'This Week',
      value: '32h',
      icon: Calendar,
      iconColor: 'text-purple-500',
      iconBg: 'bg-purple-100 dark:bg-purple-900/30',
      change: { value: 8, type: 'increase' as const }
    },
    {
      title: 'Productivity',
      value: '92%',
      icon: TrendingUp,
      iconColor: 'text-orange-500',
      iconBg: 'bg-orange-100 dark:bg-orange-900/30',
      change: { value: 5, type: 'increase' as const }
    }
  ];

  const handleStartTimer = (projectId: string, task: string) => {
    console.log('Start timer for:', projectId, task);
    // In production: start timer via API
  };

  const handlePauseTimer = (entryId: string) => {
    console.log('Pause timer:', entryId);
    // In production: pause timer via API
  };

  const handleStopTimer = (entryId: string, description?: string) => {
    console.log('Stop timer:', entryId, description);
    // In production: stop timer via API
  };

  const handleEditEntry = (entryId: string) => {
    console.log('Edit entry:', entryId);
    // In production: open edit modal
  };

  const handleDeleteEntry = (entryId: string) => {
    if (confirm('Are you sure you want to delete this time entry?')) {
      console.log('Delete entry:', entryId);
      // In production: delete via API
    }
  };

  const handleAddManualEntry = () => {
    console.log('Add manual entry');
    // In production: open manual entry modal
  };

  const handleExportData = () => {
    setLoading(true);
    // Simulate export
    setTimeout(() => {
      setLoading(false);
      alert('Time data exported successfully!');
    }, 1000);
  };

  const calculateWeeklySummary = () => {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());
    
    const weekEntries = timeEntries.filter(entry => 
      new Date(entry.startTime) >= weekStart
    );
    
    const totalHours = weekEntries.reduce((sum, entry) => sum + entry.duration, 0) / 60;
    const billableHours = weekEntries
      .filter(entry => entry.billable)
      .reduce((sum, entry) => sum + entry.duration, 0) / 60;
    const revenue = weekEntries
      .filter(entry => entry.billable)
      .reduce((sum, entry) => sum + (entry.duration / 60) * (entry.rate || 50), 0);
    
    return { totalHours, billableHours, revenue };
  };

  const weeklySummary = calculateWeeklySummary();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="developer" />
      <Topbar 
        title="Time Tracker"
        subtitle="Track your work hours and productivity"
      />

      <main className="lg:pl-64 pt-16">
        <div className="p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
                Time Tracking
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                Track your work hours, manage billable time, and analyze productivity
              </p>
            </div>
            
            <div className="mt-4 md:mt-0 flex items-center space-x-3">
              <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </button>
              <button 
                onClick={handleExportData}
                disabled={loading}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin mr-2"></div>
                    Exporting...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Export Data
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

          {/* Time Tracker Component */}
          <div className="mb-8">
            <TimeTracker
              entries={timeEntries}
              loading={loading}
              onStartTimer={handleStartTimer}
              onPauseTimer={handlePauseTimer}
              onStopTimer={handleStopTimer}
              onEditEntry={handleEditEntry}
              onDeleteEntry={handleDeleteEntry}
              onAddManualEntry={handleAddManualEntry}
              defaultRate={50}
            />
          </div>

          {/* Weekly Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Weekly Summary
                </h3>
                <BarChart3 className="w-5 h-5 text-slate-400" />
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-700 dark:text-slate-300">Total Hours</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {weeklySummary.totalHours.toFixed(1)}h
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                      style={{ width: '85%' }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-700 dark:text-slate-300">Billable Hours</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {weeklySummary.billableHours.toFixed(1)}h
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500"
                      style={{ width: `${(weeklySummary.billableHours / weeklySummary.totalHours) * 100 || 0}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-700 dark:text-slate-300">Estimated Revenue</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      ${weeklySummary.revenue.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-purple-500"
                      style={{ width: '70%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Top Projects
                </h3>
                <Target className="w-5 h-5 text-slate-400" />
              </div>
              
              <div className="space-y-4">
                {[
                  { name: 'E-commerce Platform', hours: 15.5, color: '#8B5CF6', billable: true },
                  { name: 'AI Chatbot System', hours: 8.2, color: '#F59E0B', billable: false },
                  { name: 'Mobile Banking App', hours: 6.8, color: '#10B981', billable: true },
                  { name: 'Patient Portal', hours: 3.5, color: '#3B82F6', billable: true }
                ].map((project) => (
                  <div key={project.name} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div 
                        className="w-3 h-3 rounded-full mr-3"
                        style={{ backgroundColor: project.color }}
                      ></div>
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">
                          {project.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {project.billable ? 'Billable' : 'Non-billable'}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {project.hours}h
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        ${(project.hours * 50).toFixed(0)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-6">
              Quick Actions
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-left">
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                    <Clock className="w-5 h-5 text-blue-500" />
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Start Quick Timer
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Start tracking time immediately
                </p>
              </button>

              <button className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-left">
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mr-3">
                    <Calendar className="w-5 h-5 text-green-500" />
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    View Timesheet
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  See your complete timesheet
                </p>
              </button>

              <button className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-left">
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-3">
                    <DollarSign className="w-5 h-5 text-purple-500" />
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Billing Report
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Generate billing reports
                </p>
              </button>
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