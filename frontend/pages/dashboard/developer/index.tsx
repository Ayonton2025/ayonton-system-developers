'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  FolderKanban,
  CheckSquare,
  Clock,
  TrendingUp,
  Calendar,
  MessageSquare,
  FileText,
  Users,
  Award,
  Target,
  Activity,
  Coffee,
  Zap,
  Brain,
  Code,
  GitBranch,
  AlertCircle,
  ChevronRight,
  Play,
  Pause,
  StopCircle
} from 'lucide-react';
import { formatDate, formatDuration } from '../../../utils/helpers/format';

interface DeveloperStats {
  activeProjects: number;
  completedTasks: number;
  pendingTasks: number;
  totalHours: number;
  thisWeekHours: number;
  productivityScore: number;
  onTimeDelivery: number;
  clientSatisfaction: number;
}

interface Task {
  id: string;
  title: string;
  project: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  dueDate: Date;
  estimatedHours: number;
  loggedHours: number;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
}

interface TimeEntry {
  id: string;
  task: string;
  project: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  description: string;
}

export default function DeveloperDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<DeveloperStats>({
    activeProjects: 3,
    completedTasks: 42,
    pendingTasks: 8,
    totalHours: 156,
    thisWeekHours: 32,
    productivityScore: 87,
    onTimeDelivery: 92,
    clientSatisfaction: 95,
  });
  const [tasks, setTasks] = useState<Task[]>([]);
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([]);
  const [isTracking, setIsTracking] = useState(false);
  const [currentTimer, setCurrentTimer] = useState<TimeEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDeveloperData();
    fetchTimeEntries();
  }, []);

  const fetchDeveloperData = async () => {
    // Simulated API call
    setTimeout(() => {
      setTasks([
        {
          id: '1',
          title: 'Implement payment gateway',
          project: 'E-commerce Platform',
          priority: 'high',
          dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          estimatedHours: 8,
          loggedHours: 5,
          status: 'in-progress'
        },
        {
          id: '2',
          title: 'Fix mobile responsive issues',
          project: 'Mobile Banking App',
          priority: 'medium',
          dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
          estimatedHours: 4,
          loggedHours: 2,
          status: 'todo'
        },
        {
          id: '3',
          title: 'API documentation',
          project: 'AI Chatbot System',
          priority: 'low',
          dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          estimatedHours: 6,
          loggedHours: 0,
          status: 'todo'
        },
        {
          id: '4',
          title: 'Security audit fixes',
          project: 'Mobile Banking App',
          priority: 'critical',
          dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
          estimatedHours: 12,
          loggedHours: 8,
          status: 'in-progress'
        }
      ]);
      setLoading(false);
    }, 1000);
  };

  const fetchTimeEntries = () => {
    // Simulated time entries
    setTimeEntries([
      {
        id: '1',
        task: 'Payment Gateway Integration',
        project: 'E-commerce Platform',
        startTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
        duration: 2 * 60 * 60,
        description: 'Implemented Stripe payment processing'
      },
      {
        id: '2',
        task: 'Mobile Responsive Fixes',
        project: 'Mobile Banking App',
        startTime: new Date(Date.now() - 6 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
        duration: 2 * 60 * 60,
        description: 'Fixed layout issues on mobile devices'
      }
    ]);
  };

  const startTimer = (taskId?: string) => {
    if (isTracking) {
      // Stop current timer
      setIsTracking(false);
      setCurrentTimer(null);
    } else {
      // Start new timer
      setIsTracking(true);
      setCurrentTimer({
        id: 'current',
        task: taskId ? tasks.find(t => t.id === taskId)?.title || 'New Task' : 'Development Work',
        project: taskId ? tasks.find(t => t.id === taskId)?.project || 'General' : 'General',
        startTime: new Date(),
        description: 'Development work in progress'
      });
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-slate-500 text-white';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-progress': return 'bg-blue-500 text-white';
      case 'completed': return 'bg-green-500 text-white';
      case 'review': return 'bg-purple-500 text-white';
      default: return 'bg-slate-500 text-white';
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Developer Dashboard" subtitle="Loading your workspace...">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading developer dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Head>
        <title>Developer Dashboard | Ayonton Systems</title>
        <meta name="description" content="Developer workspace dashboard" />
      </Head>

      <DashboardLayout
        title="Developer Dashboard"
        subtitle="Your coding workspace and task management"
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => startTimer()}
              className={`px-4 py-2 rounded-lg font-semibold flex items-center transition-all ${
                isTracking
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-primary-600 to-accent-500 hover:shadow-lg text-white'
              }`}
            >
              {isTracking ? (
                <>
                  <StopCircle className="w-4 h-4 mr-2" />
                  Stop Timer
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Timer
                </>
              )}
            </button>
            <button
              onClick={() => router.push('/dashboard/developer/reports')}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <FileText className="w-4 h-4" />
            </button>
          </div>
        }
      >
        {/* Timer Display */}
        {isTracking && currentTimer && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-6 text-white mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse mr-3"></div>
                  <h3 className="text-xl font-bold">Time Tracking Active</h3>
                </div>
                <p className="text-primary-100">{currentTimer.task} • {currentTimer.project}</p>
                <p className="text-sm text-primary-100 mt-2">Started at {formatDate(currentTimer.startTime, { hour: 'numeric', minute: 'numeric' })}</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold mb-2">02:45:18</div>
                <p className="text-primary-100">Currently tracking</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-600 dark:text-slate-400">Active Projects</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                  {stats.activeProjects}
                </h3>
              </div>
              <div className="p-3 bg-primary-500/10 rounded-xl">
                <FolderKanban className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
            </div>
            <div className="flex items-center text-green-600 dark:text-green-400 text-sm">
              <TrendingUp className="w-4 h-4 mr-2" />
              <span>All projects on track</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-600 dark:text-slate-400">Hours This Week</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                  {stats.thisWeekHours}
                </h3>
              </div>
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm">
              <Activity className="w-4 h-4 mr-2" />
              <span>{stats.totalHours} total hours</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-600 dark:text-slate-400">Productivity</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                  {stats.productivityScore}%
                </h3>
              </div>
              <div className="p-3 bg-green-500/10 rounded-xl">
                <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <div className="flex items-center text-green-600 dark:text-green-400 text-sm">
              <Target className="w-4 h-4 mr-2" />
              <span>Above team average</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-600 dark:text-slate-400">On-Time Delivery</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                  {stats.onTimeDelivery}%
                </h3>
              </div>
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <Award className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="flex items-center text-purple-600 dark:text-purple-400 text-sm">
              <CheckSquare className="w-4 h-4 mr-2" />
              <span>Excellent performance</span>
            </div>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Tasks Section */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    My Tasks
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {stats.pendingTasks} pending, {stats.completedTasks} completed
                  </p>
                </div>
                <button
                  onClick={() => router.push('/dashboard/developer/tasks')}
                  className="text-primary-600 dark:text-primary-400 hover:text-primary-700 text-sm font-medium"
                >
                  View all →
                </button>
              </div>
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-slate-900 dark:text-white">
                          {task.title}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                          {task.project}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(task.status)}`}>
                          {task.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          Due {formatDate(task.dueDate, { month: 'short', day: 'numeric' })}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {task.loggedHours}/{task.estimatedHours}h
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => startTimer(task.id)}
                          className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          title="Start timer for this task"
                        >
                          <Play className="w-4 h-4 text-slate-400" />
                        </button>
                        <button
                          onClick={() => router.push(`/dashboard/developer/tasks/${task.id}`)}
                          className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        >
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Time Entries */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                Recent Time Entries
              </h3>
              <div className="space-y-4">
                {timeEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg"
                  >
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {entry.task}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {entry.project} • {entry.description}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-slate-900 dark:text-white">
                        {formatDuration(entry.duration || 0)}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {formatDate(entry.startTime, { hour: 'numeric', minute: 'numeric' })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Projects */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                My Projects
              </h3>
              <div className="space-y-4">
                {[
                  { name: 'E-commerce Platform', progress: 75, status: 'active' },
                  { name: 'Mobile Banking App', progress: 45, status: 'active' },
                  { name: 'AI Chatbot System', progress: 90, status: 'review' },
                ].map((project, index) => (
                  <div
                    key={index}
                    className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors cursor-pointer"
                    onClick={() => router.push(`/dashboard/developer/projects/${index + 1}`)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-slate-900 dark:text-white">
                        {project.name}
                      </h4>
                      <span className={`px-2 py-1 rounded text-xs ${
                        project.status === 'active' 
                          ? 'bg-green-500/20 text-green-600 dark:text-green-400'
                          : 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Developer Tools */}
            <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl border border-primary-500/20 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                Developer Tools
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-colors">
                  <Code className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    Code Editor
                  </span>
                </button>
                <button className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-colors">
                  <GitBranch className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    Git Repos
                  </span>
                </button>
                <button className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-colors">
                  <FileText className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    API Docs
                  </span>
                </button>
                <button className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-colors">
                  <Brain className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    AI Assistant
                  </span>
                </button>
              </div>
            </div>

            {/* Team Collaboration */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                Team Collaboration
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                      <span className="font-bold text-white text-sm">AJ</span>
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">
                        Alex Johnson
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        Reviewing your PR
                      </div>
                    </div>
                  </div>
                  <MessageSquare className="w-5 h-5 text-slate-400" />
                </div>
                <div className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mr-3">
                      <span className="font-bold text-white text-sm">SW</span>
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">
                        Sarah Williams
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        Needs help with API
                      </div>
                    </div>
                  </div>
                  <AlertCircle className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mr-3">
                      <span className="font-bold text-white text-sm">MC</span>
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">
                        Michael Chen
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        AI model ready for testing
                      </div>
                    </div>
                  </div>
                  <CheckSquare className="w-5 h-5 text-green-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}