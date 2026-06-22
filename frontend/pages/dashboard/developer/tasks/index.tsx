// C:\Users\User\Documents\ayonton-system-developers\frontend\pages\dashboard\developer\tasks\index.tsx

'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import Sidebar from '../../../../components/Dashboard/Sidebar';
import Topbar from '../../../../components/Dashboard/Topbar';
import TaskBoard from '../../../../components/Developer/TaskBoard';
import StatsCard from '../../../../components/Dashboard/StatsCard';
import {
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Filter,
  Plus,
  Search,
  Calendar,
  Tag,
  Users
} from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignee?: {
    id: string;
    name: string;
    avatar?: string;
  };
  project?: {
    id: string;
    name: string;
    color: string;
  };
  dueDate?: Date;
  estimate?: number;
  timeSpent?: number;
  attachments: number;
  comments: number;
  labels: string[];
  createdAt: Date;
  updatedAt: Date;
}

export default function DeveloperTasksPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [loading, setLoading] = useState(false);

  // Mock tasks data
  const tasks: Task[] = [
    {
      id: '1',
      title: 'Implement user authentication',
      description: 'Create login/register forms with validation and JWT tokens',
      status: 'in-progress',
      priority: 'high',
      assignee: { id: '1', name: 'John Developer' },
      project: { id: '1', name: 'E-commerce Platform', color: '#8B5CF6' },
      dueDate: new Date('2024-12-15'),
      estimate: 8,
      timeSpent: 5,
      attachments: 2,
      comments: 5,
      labels: ['Frontend', 'Security'],
      createdAt: new Date('2024-12-01'),
      updatedAt: new Date('2024-12-05')
    },
    {
      id: '2',
      title: 'Fix mobile responsiveness issues',
      description: 'Address CSS breakpoints for mobile devices',
      status: 'todo',
      priority: 'medium',
      project: { id: '2', name: 'Mobile Banking App', color: '#10B981' },
      dueDate: new Date('2024-12-10'),
      estimate: 4,
      attachments: 0,
      comments: 2,
      labels: ['CSS', 'Mobile'],
      createdAt: new Date('2024-12-02'),
      updatedAt: new Date('2024-12-02')
    },
    {
      id: '3',
      title: 'API endpoint for user profile',
      description: 'Create REST API endpoints for user profile management',
      status: 'completed',
      priority: 'high',
      assignee: { id: '1', name: 'John Developer' },
      project: { id: '1', name: 'E-commerce Platform', color: '#8B5CF6' },
      estimate: 6,
      timeSpent: 6,
      attachments: 1,
      comments: 3,
      labels: ['Backend', 'API'],
      createdAt: new Date('2024-11-28'),
      updatedAt: new Date('2024-12-04')
    },
    {
      id: '4',
      title: 'Database schema optimization',
      description: 'Optimize queries and add indexes for performance',
      status: 'review',
      priority: 'critical',
      assignee: { id: '1', name: 'John Developer' },
      project: { id: '3', name: 'AI Chatbot System', color: '#F59E0B' },
      dueDate: new Date('2024-12-12'),
      estimate: 10,
      timeSpent: 8,
      attachments: 3,
      comments: 8,
      labels: ['Database', 'Performance'],
      createdAt: new Date('2024-11-30'),
      updatedAt: new Date('2024-12-06')
    },
    {
      id: '5',
      title: 'Add dark mode toggle',
      description: 'Implement dark/light mode switch with theme persistence',
      status: 'todo',
      priority: 'low',
      project: { id: '2', name: 'Mobile Banking App', color: '#10B981' },
      estimate: 3,
      attachments: 0,
      comments: 1,
      labels: ['UI', 'Frontend'],
      createdAt: new Date('2024-12-03'),
      updatedAt: new Date('2024-12-03')
    }
  ];

  const stats = [
    {
      title: 'Total Tasks',
      value: tasks.length.toString(),
      icon: CheckCircle,
      iconColor: 'text-blue-500',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      title: 'In Progress',
      value: tasks.filter(t => t.status === 'in-progress').length.toString(),
      icon: Clock,
      iconColor: 'text-yellow-500',
      iconBg: 'bg-yellow-100 dark:bg-yellow-900/30'
    },
    {
      title: 'Completed Today',
      value: '3',
      icon: TrendingUp,
      iconColor: 'text-green-500',
      iconBg: 'bg-green-100 dark:bg-green-900/30',
      change: { value: 25, type: 'increase' as const }
    },
    {
      title: 'Overdue',
      value: tasks.filter(t => 
        t.dueDate && 
        new Date(t.dueDate) < new Date() && 
        t.status !== 'completed'
      ).length.toString(),
      icon: AlertCircle,
      iconColor: 'text-red-500',
      iconBg: 'bg-red-100 dark:bg-red-900/30'
    }
  ];

  const filteredTasks = tasks.filter(task => {
    if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !task.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filterStatus !== 'all' && task.status !== filterStatus) {
      return false;
    }
    return true;
  });

  const handleTaskClick = (task: Task) => {
    console.log('Task clicked:', task);
    // In production: navigate to task detail or open modal
  };

  const handleTaskAdd = (columnId: string) => {
    console.log('Add task to column:', columnId);
    // In production: open create task modal
  };

  const handleTaskMove = (taskId: string, sourceColumn: string, destinationColumn: string) => {
    console.log('Move task:', taskId, sourceColumn, destinationColumn);
    // In production: update task status via API
  };

  const handleTaskUpdate = (taskId: string, updates: Partial<Task>) => {
    console.log('Update task:', taskId, updates);
    // In production: update task via API
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="developer" />
      <Topbar 
        title="Task Management"
        subtitle="Organize and track your work"
      />

      <main className="lg:pl-64 pt-16">
        <div className="p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
                My Tasks
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                Manage your assigned tasks and track progress
              </p>
            </div>
            
            <div className="mt-4 md:mt-0 flex items-center space-x-3">
              <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg hover:shadow-lg transition-all flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                New Task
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

          {/* Search and Filters */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <select 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="completed">Completed</option>
                </select>
                
                <button className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Due Date
                </button>
                
                <button className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center">
                  <Tag className="w-4 h-4 mr-2" />
                  Labels
                </button>
                
                <button className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  Assignee
                </button>
              </div>
            </div>
          </div>

          {/* Task Board */}
          <div className="mb-8">
            <TaskBoard
              tasks={filteredTasks}
              loading={loading}
              onTaskClick={handleTaskClick}
              onTaskAdd={handleTaskAdd}
              onTaskMove={handleTaskMove}
              onTaskUpdate={handleTaskUpdate}
            />
          </div>

          {/* Recent Activity */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Recent Activity
              </h3>
              <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                { action: 'completed task "API endpoint for user profile"', time: '2 hours ago', user: 'You' },
                { action: 'added comment to "Database schema optimization"', time: '4 hours ago', user: 'Project Manager' },
                { action: 'moved task to review', time: '1 day ago', user: 'You' },
                { action: 'assigned task "Implement user authentication"', time: '2 days ago', user: 'Team Lead' },
                { action: 'updated task priority', time: '3 days ago', user: 'You' }
              ].map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">
                      {activity.user.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-900 dark:text-white">
                      <span className="font-semibold">{activity.user}</span>{' '}
                      {activity.action}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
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