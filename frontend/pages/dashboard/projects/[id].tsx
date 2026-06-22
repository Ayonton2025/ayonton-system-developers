// frontend/pages/dashboard/projects/[id].tsx

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  Briefcase,
  Calendar,
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  MessageSquare,
  Share2,
  Download,
  Printer,
  Edit,
  Trash2,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Plus,
  Eye,
  File,
  Upload,
  Folder,
  GitBranch,
  Target,
  Zap,
  BarChart3,
  PieChart,
  Layers,
  Settings,
  Filter,
  Search,
  RefreshCw,
  ExternalLink,
  Link as LinkIcon,
  Lock,
  Globe,
  Star,
  Heart,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Archive,
  Pin,
  Tag,
  Bookmark,
  Image,
  Video,
  Headphones,
  Mail,
  Phone,
  MapPin,
  Coffee,
  Building,
  Smartphone,
  Database,
  Cloud,
  Bot,
  Shield,
  Code,
  Server,
  Wifi,
  Terminal,
  Cpu,
  Brain,
  GitMerge,
  Settings as SettingsIcon,
  Palette,
  Rocket,
  Truck,
  ShoppingCart,
  CreditCard,
  Receipt,
  HelpCircle,
  Info,
  BookOpen,
  Camera,
  Maximize2,
  Minimize2,
  Grid,
  List,
  Sidebar,
  Menu,
  X,
  Home,
  User,
  LogOut,
  ArrowLeft,
  Activity,
  TrendingUp,
  TrendingDown,
  Circle,
  Square,
  Triangle,
  Hexagon
} from 'lucide-react';
import { useApi } from '../../../utils/hooks/useApi';
import { formatCurrency, formatDate } from '../../../utils/helpers/format';

interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string;
  estimatedHours: number;
  actualHours: number;
  dependencies: string[];
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'upcoming' | 'in-progress' | 'completed' | 'delayed';
  progress: number;
  tasks: string[];
}

interface FileItem {
  id: string;
  name: string;
  type: 'document' | 'image' | 'video' | 'code' | 'archive' | 'other';
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
  version: number;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  hoursWorked: number;
  tasksCompleted: number;
  availability: 'available' | 'busy' | 'away' | 'offline';
}

interface ProjectDetails {
  id: string;
  name: string;
  description: string;
  serviceType: string;
  status: 'planning' | 'active' | 'review' | 'completed' | 'on-hold';
  progress: number;
  health: 'excellent' | 'good' | 'warning' | 'critical';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  
  timeline: {
    start: string;
    end: string;
    daysRemaining: number;
    totalDays: number;
  };
  
  budget: {
    total: number;
    spent: number;
    remaining: number;
    hourlyRate: number;
    costPerTask: number;
  };
  
  team: {
    lead: string;
    members: TeamMember[];
    totalHours: number;
    productivity: number;
  };
  
  client: {
    name: string;
    email: string;
    company: string;
    phone: string;
  };
  
  tasks: Task[];
  milestones: Milestone[];
  files: FileItem[];
  
  metrics: {
    tasksCompleted: number;
    tasksTotal: number;
    bugsReported: number;
    bugsResolved: number;
    clientSatisfaction: number;
    onTimeDelivery: number;
  };
  
  lastUpdated: string;
  nextMilestone: string;
  notes: string;
}

export default function ProjectDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const { data: projectData, loading, error } = useApi<{ project: ProjectDetails }>(`/dashboard/projects/${id}`);
  const [project, setProject] = useState<ProjectDetails | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'timeline' | 'files' | 'team' | 'settings'>('overview');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignee: '',
    priority: 'medium' as const,
    dueDate: ''
  });

  useEffect(() => {
    if (projectData?.project) {
      setProject(projectData.project);
    }
  }, [projectData]);

  const handleDeleteProject = () => {
    // In real app: call DELETE /api/dashboard/projects/${id}
    console.log('Deleting project:', id);
    router.push('/dashboard/projects');
  };

  const handleAddTask = () => {
    if (!project || !newTask.title.trim()) return;
    
    const task: Task = {
      id: `task-${Date.now()}`,
      title: newTask.title,
      description: newTask.description,
      assignee: newTask.assignee || 'Unassigned',
      status: 'todo',
      priority: newTask.priority,
      dueDate: newTask.dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      estimatedHours: 8,
      actualHours: 0,
      dependencies: []
    };

    setProject({
      ...project,
      tasks: [task, ...project.tasks]
    });

    setNewTask({
      title: '',
      description: '',
      assignee: '',
      priority: 'medium',
      dueDate: ''
    });
  };

  const handleUpdateTaskStatus = (taskId: string, status: Task['status']) => {
    if (!project) return;
    
    setProject({
      ...project,
      tasks: project.tasks.map(task =>
        task.id === taskId ? { ...task, status } : task
      )
    });
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'review': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'planning': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'on-hold': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'urgent': return 'bg-red-500/20 text-red-600 dark:text-red-400';
      case 'high': return 'bg-orange-500/20 text-orange-600 dark:text-orange-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400';
      case 'low': return 'bg-green-500/20 text-green-600 dark:text-green-400';
      default: return 'bg-gray-500/20 text-gray-600 dark:text-gray-400';
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'bg-green-500/20 text-green-600 dark:text-green-400';
      case 'in-progress': return 'bg-blue-500/20 text-blue-600 dark:text-blue-400';
      case 'review': return 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400';
      case 'todo': return 'bg-gray-500/20 text-gray-600 dark:text-gray-400';
      default: return 'bg-gray-500/20 text-gray-600 dark:text-gray-400';
    }
  };

  const getHealthColor = (health: string) => {
    switch(health) {
      case 'excellent': return 'text-green-500';
      case 'good': return 'text-blue-500';
      case 'warning': return 'text-yellow-500';
      case 'critical': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getFileIcon = (type: FileItem['type']) => {
    switch(type) {
      case 'document': return FileText;
      case 'image': return Image;
      case 'video': return Video;
      case 'code': return Code;
      case 'archive': return Archive;
      default: return File;
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Loading..." subtitle="Fetching project details">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading project details...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !project) {
    return (
      <DashboardLayout 
        title="Project Not Found" 
        subtitle="The requested project could not be found"
        actions={
          <button
            onClick={() => router.push('/dashboard/projects')}
            className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </button>
        }
      >
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-red-500/20 to-red-600/20 flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Project Not Found</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            The project you're looking for doesn't exist or you don't have access to it.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => router.push('/dashboard/projects')}
              className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              View All Projects
            </button>
            <button
              onClick={() => router.push('/dashboard/projects/new')}
              className="px-6 py-3 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Create New Project
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Head>
        <title>{project.name} | Dashboard</title>
        <meta name="description" content={`Project details for ${project.name}`} />
      </Head>

      <DashboardLayout
        title={project.name}
        subtitle={project.description}
        actions={
          <div className="flex items-center space-x-3">
            <button className="hidden md:flex items-center px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </button>
            <button
              onClick={() => router.push(`/dashboard/projects/${id}/edit`)}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 flex items-center"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2 bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg font-semibold hover:bg-red-500/20 transition-colors flex items-center"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </button>
          </div>
        }
      >
        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-200 dark:border-slate-700">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-xl bg-red-500/20 mr-4">
                  <AlertCircle className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Delete Project</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">This action cannot be undone</p>
                </div>
              </div>
              <p className="text-slate-700 dark:text-slate-300 mb-8">
                Are you sure you want to delete "<strong>{project.name}</strong>"? All project data, tasks, files, and history will be permanently removed.
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-6 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteProject}
                  className="px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  Delete Project
                </button>
              </div>
            </div>
          </div>
        )}

        {/* File Upload Modal */}
        {showFileUpload && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Upload Files</h3>
                <button
                  onClick={() => setShowFileUpload(false)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center mb-6">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-700 dark:text-slate-300 mb-2">Drop files here or click to upload</p>
                <p className="text-slate-500 dark:text-slate-500 text-sm">Maximum file size: 100MB</p>
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowFileUpload(false)}
                  className="px-6 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowFileUpload(false)}
                  className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Upload Files
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tabs Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'tasks', label: 'Tasks', icon: CheckCircle },
              { id: 'timeline', label: 'Timeline', icon: Calendar },
              { id: 'files', label: 'Files', icon: Folder },
              { id: 'team', label: 'Team', icon: Users },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center px-4 py-3 font-medium rounded-t-lg transition-colors ${
                    activeTab === tab.id
                      ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-500'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-300'
                  }`}
                >
                  <TabIcon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Project Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary-500/10">
                    <Target className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className={`text-lg font-bold ${getHealthColor(project.health)}`}>
                    {project.health.charAt(0).toUpperCase() + project.health.slice(1)}
                  </div>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{project.progress}%</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Overall Progress</div>
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-4">
                  <div
                    className={`h-full ${
                      project.health === 'excellent' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                      project.health === 'good' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                      project.health === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-amber-500' :
                      'bg-gradient-to-r from-red-500 to-pink-500'
                    }`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-green-500/10">
                    <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{project.timeline.daysRemaining}</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Days Remaining</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-2">
                  Due: {formatDate(project.timeline.end)}
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-blue-500/10">
                    <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-lg font-bold text-green-600 dark:text-green-400">
                    {((project.budget.remaining / project.budget.total) * 100).toFixed(1)}%
                  </div>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {formatCurrency(project.budget.spent, 'USD', 0)}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Spent / {formatCurrency(project.budget.total, 'USD', 0)}</div>
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-4">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                    style={{ width: `${(project.budget.spent / project.budget.total) * 100}%` }}
                  />
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-purple-500/10">
                    <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <Activity className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{project.team.members.length}</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Team Members</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-2">
                  {project.metrics.tasksCompleted}/{project.metrics.tasksTotal} tasks completed
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Tasks Overview */}
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Recent Tasks</h3>
                    <button
                      onClick={() => setActiveTab('tasks')}
                      className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                    >
                      View All <ChevronRight className="w-4 h-4 inline ml-1" />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {project.tasks.slice(0, 5).map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={task.status === 'completed'}
                            onChange={(e) => handleUpdateTaskStatus(task.id, e.target.checked ? 'completed' : 'todo')}
                            className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                          />
                          <div className="ml-4">
                            <h4 className="font-medium text-slate-900 dark:text-white">{task.title}</h4>
                            <div className="flex items-center mt-1 text-sm text-slate-600 dark:text-slate-400">
                              <User className="w-3 h-3 mr-1" /> {task.assignee}
                              <span className="mx-2">•</span>
                              <Clock className="w-3 h-3 mr-1" /> Due: {formatDate(task.dueDate)}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${getTaskStatusColor(task.status)}`}>
                            {task.status.replace('-', ' ')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-slate-900 dark:text-white">Add New Task</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Quickly add tasks to your project</p>
                      </div>
                      <button
                        onClick={() => setActiveTab('tasks')}
                        className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Task
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Client & Team Info */}
              <div className="space-y-6">
                {/* Client Information */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Client Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <User className="w-5 h-5 text-slate-400 mr-3" />
                      <div>
                        <div className="font-medium">{project.client.name}</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">{project.client.company}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="w-5 h-5 text-slate-400 mr-3" />
                      <div className="text-sm">{project.client.email}</div>
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 text-slate-400 mr-3" />
                      <div className="text-sm">{project.client.phone}</div>
                    </div>
                  </div>
                  <button className="w-full mt-6 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    Message Client
                  </button>
                </div>

                {/* Team Availability */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Team Availability</h3>
                  <div className="space-y-3">
                    {project.team.members.slice(0, 3).map((member) => (
                      <div key={member.id} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                            <span className="font-bold text-white text-xs">{member.name.charAt(0)}</span>
                          </div>
                          <div>
                            <div className="font-medium text-sm">{member.name}</div>
                            <div className="text-xs text-slate-600 dark:text-slate-400">{member.role}</div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full mr-2 ${
                            member.availability === 'available' ? 'bg-green-500' :
                            member.availability === 'busy' ? 'bg-yellow-500' :
                            member.availability === 'away' ? 'bg-orange-500' : 'bg-gray-500'
                          }`} />
                          <span className="text-xs text-slate-600 dark:text-slate-400 capitalize">{member.availability}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Milestones */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Project Milestones</h3>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Next: <strong>{project.nextMilestone}</strong>
                </span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.milestones.map((milestone) => (
                  <div key={milestone.id} className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-slate-900 dark:text-white">{milestone.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        milestone.status === 'completed' ? 'bg-green-500/20 text-green-600 dark:text-green-400' :
                        milestone.status === 'in-progress' ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400' :
                        milestone.status === 'delayed' ? 'bg-red-500/20 text-red-600 dark:text-red-400' :
                        'bg-gray-500/20 text-gray-600 dark:text-gray-400'
                      }`}>
                        {milestone.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{milestone.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-slate-600 dark:text-slate-400">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(milestone.dueDate)}
                      </div>
                      <div className="font-medium">{milestone.progress}%</div>
                    </div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-2">
                      <div
                        className={`h-full ${
                          milestone.status === 'completed' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                          milestone.status === 'in-progress' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                          milestone.status === 'delayed' ? 'bg-gradient-to-r from-red-500 to-pink-500' :
                          'bg-gradient-to-r from-gray-500 to-gray-400'
                        }`}
                        style={{ width: `${milestone.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="space-y-8">
            {/* Task Management Header */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Task Management</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {project.metrics.tasksCompleted} of {project.metrics.tasksTotal} tasks completed
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 flex items-center">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </button>
                  <button
                    onClick={() => setActiveTab('overview')}
                    className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Task
                  </button>
                </div>
              </div>

              {/* Quick Task Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {project.tasks.filter(t => t.status === 'todo').length}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">To Do</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {project.tasks.filter(t => t.status === 'in-progress').length}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">In Progress</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {project.tasks.filter(t => t.status === 'review').length}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">In Review</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {project.tasks.filter(t => t.status === 'completed').length}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Completed</div>
                </div>
              </div>

              {/* Add Task Form */}
              <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6 mb-8">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Create New Task</h4>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Task Title
                    </label>
                    <input
                      type="text"
                      value={newTask.title}
                      onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter task title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Assignee
                    </label>
                    <select
                      value={newTask.assignee}
                      onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">Select assignee</option>
                      {project.team.members.map(member => (
                        <option key={member.id} value={member.name}>{member.name} ({member.role})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Priority
                    </label>
                    <select
                      value={newTask.priority}
                      onChange={(e) => setNewTask({...newTask, priority: e.target.value as any})}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Due Date
                    </label>
                    <input
                      type="date"
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    rows={3}
                    placeholder="Describe the task in detail..."
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={handleAddTask}
                    className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                    disabled={!newTask.title.trim()}
                  >
                    <Plus className="w-4 h-4 inline mr-2" />
                    Add Task
                  </button>
                </div>
              </div>

              {/* Task List */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Task</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Assignee</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Priority</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Due Date</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.tasks.map((task) => {
                      const hoursLeft = task.estimatedHours - task.actualHours;
                      return (
                        <tr key={task.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <input
                                type="checkbox"
                                checked={task.status === 'completed'}
                                onChange={(e) => handleUpdateTaskStatus(task.id, e.target.checked ? 'completed' : 'todo')}
                                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                              />
                              <div className="ml-4">
                                <div className="font-medium text-slate-900 dark:text-white">{task.title}</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">{task.description}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                                <span className="font-bold text-white text-xs">{task.assignee.charAt(0)}</span>
                              </div>
                              <span>{task.assignee}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`px-3 py-1 rounded-full text-xs ${getPriorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center text-slate-600 dark:text-slate-400">
                              <Calendar className="w-4 h-4 mr-2" />
                              {formatDate(task.dueDate)}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <select
                              value={task.status}
                              onChange={(e) => handleUpdateTaskStatus(task.id, e.target.value as Task['status'])}
                              className={`px-3 py-1 rounded-full text-xs border-0 focus:ring-2 focus:ring-primary-500 ${
                                task.status === 'completed' ? 'bg-green-500/20 text-green-600 dark:text-green-400' :
                                task.status === 'in-progress' ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400' :
                                task.status === 'review' ? 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400' :
                                'bg-gray-500/20 text-gray-600 dark:text-gray-400'
                              }`}
                            >
                              <option value="todo">To Do</option>
                              <option value="in-progress">In Progress</option>
                              <option value="review">Review</option>
                              <option value="completed">Completed</option>
                            </select>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-2">
                              <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors" title="Edit">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors" title="Delete">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === 'timeline' && (
          <div className="space-y-8">
            {/* Gantt Chart Overview */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Project Timeline</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {formatDate(project.timeline.start)} - {formatDate(project.timeline.end)} ({project.timeline.totalDays} days)
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 flex items-center">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </button>
                  <button className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Milestone
                  </button>
                </div>
              </div>

              {/* Timeline Visualization */}
              <div className="relative h-64 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden mb-8">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Calendar className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600 dark:text-slate-400">Timeline Visualization</p>
                    <p className="text-slate-500 dark:text-slate-500 text-sm mt-2">Interactive Gantt chart would appear here</p>
                  </div>
                </div>
                
                {/* Progress Bar Overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                
                {/* Milestone Markers */}
                <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 flex justify-between px-8">
                  {project.milestones.map((milestone, index) => (
                    <div key={milestone.id} className="relative">
                      <div className={`w-4 h-4 rounded-full ${
                        milestone.status === 'completed' ? 'bg-green-500' :
                        milestone.status === 'in-progress' ? 'bg-blue-500' :
                        milestone.status === 'delayed' ? 'bg-red-500' : 'bg-gray-500'
                      }`} />
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-xs font-medium">
                        {milestone.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Milestones Timeline */}
              <div className="space-y-6">
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Detailed Milestones</h4>
                {project.milestones.map((milestone, index) => (
                  <div key={milestone.id} className="flex items-start">
                    <div className="flex flex-col items-center mr-6">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                        milestone.status === 'completed' ? 'bg-green-500/20 text-green-600 dark:text-green-400' :
                        milestone.status === 'in-progress' ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400' :
                        milestone.status === 'delayed' ? 'bg-red-500/20 text-red-600 dark:text-red-400' :
                        'bg-gray-500/20 text-gray-600 dark:text-gray-400'
                      }`}>
                        {milestone.status === 'completed' ? <CheckCircle className="w-5 h-5" /> :
                         milestone.status === 'in-progress' ? <Clock className="w-5 h-5" /> :
                         milestone.status === 'delayed' ? <AlertCircle className="w-5 h-5" /> :
                         <Calendar className="w-5 h-5" />}
                      </div>
                      {index < project.milestones.length - 1 && (
                        <div className="flex-1 w-0.5 bg-gradient-to-b from-slate-300 to-slate-300 dark:from-slate-700 dark:to-slate-700"></div>
                      )}
                    </div>
                    <div className="flex-1 bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                      <div className="flex items-center justify-between mb-4">
                        <h5 className="text-lg font-semibold text-slate-900 dark:text-white">{milestone.title}</h5>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Due: {formatDate(milestone.dueDate)}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 mb-4">{milestone.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="text-sm">
                            <div className="text-slate-600 dark:text-slate-400">Progress</div>
                            <div className="font-semibold">{milestone.progress}%</div>
                          </div>
                          <div className="text-sm">
                            <div className="text-slate-600 dark:text-slate-400">Tasks</div>
                            <div className="font-semibold">{milestone.tasks.length} tasks</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Edit">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors" title="View Tasks">
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Files Tab */}
        {activeTab === 'files' && (
          <div className="space-y-8">
            {/* Files Header */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">File Management</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {project.files.length} files • {project.files.reduce((acc, file) => {
                      const size = parseFloat(file.size);
                      return isNaN(size) ? acc : acc + size;
                    }, 0).toFixed(2)} MB total
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 flex items-center">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </button>
                  <button
                    onClick={() => setShowFileUpload(true)}
                    className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Files
                  </button>
                </div>
              </div>

              {/* File Categories */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { type: 'document', label: 'Documents', count: project.files.filter(f => f.type === 'document').length, color: 'bg-blue-500/20 text-blue-600 dark:text-blue-400' },
                  { type: 'image', label: 'Images', count: project.files.filter(f => f.type === 'image').length, color: 'bg-green-500/20 text-green-600 dark:text-green-400' },
                  { type: 'video', label: 'Videos', count: project.files.filter(f => f.type === 'video').length, color: 'bg-purple-500/20 text-purple-600 dark:text-purple-400' },
                  { type: 'code', label: 'Code Files', count: project.files.filter(f => f.type === 'code').length, color: 'bg-orange-500/20 text-orange-600 dark:text-orange-400' }
                ].map((category) => (
                  <div key={category.type} className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 text-center">
                    <div className={`inline-flex p-3 rounded-lg mb-3 ${category.color}`}>
                      {category.type === 'document' ? <FileText className="w-6 h-6" /> :
                       category.type === 'image' ? <Image className="w-6 h-6" /> :
                       category.type === 'video' ? <Video className="w-6 h-6" /> :
                       <Code className="w-6 h-6" />}
                    </div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{category.count}</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">{category.label}</div>
                  </div>
                ))}
              </div>

              {/* Files List */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Type</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Size</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Uploaded By</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Date</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.files.map((file) => {
                      const FileIcon = getFileIcon(file.type);
                      return (
                        <tr key={file.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <div className={`p-2 rounded-lg mr-4 ${
                                file.type === 'document' ? 'bg-blue-500/20' :
                                file.type === 'image' ? 'bg-green-500/20' :
                                file.type === 'video' ? 'bg-purple-500/20' :
                                file.type === 'code' ? 'bg-orange-500/20' : 'bg-gray-500/20'
                              }`}>
                                <FileIcon className={`w-5 h-5 ${
                                  file.type === 'document' ? 'text-blue-600 dark:text-blue-400' :
                                  file.type === 'image' ? 'text-green-600 dark:text-green-400' :
                                  file.type === 'video' ? 'text-purple-600 dark:text-purple-400' :
                                  file.type === 'code' ? 'text-orange-600 dark:text-orange-400' : 'text-gray-600 dark:text-gray-400'
                                }`} />
                              </div>
                              <div>
                                <div className="font-medium text-slate-900 dark:text-white">{file.name}</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">v{file.version}.0</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-3 py-1 rounded-full text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 capitalize">
                              {file.type}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-slate-600 dark:text-slate-400">{file.size}</td>
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-2">
                                <span className="font-bold text-white text-xs">{file.uploadedBy.charAt(0)}</span>
                              </div>
                              <span>{file.uploadedBy}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-slate-600 dark:text-slate-400">{formatDate(file.uploadedAt)}</td>
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-2">
                              <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors" title="Download">
                                <Download className="w-4 h-4" />
                              </button>
                              <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors" title="Share">
                                <Share2 className="w-4 h-4" />
                              </button>
                              <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors" title="Delete">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {project.files.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <Folder className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No files uploaded yet</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                    Upload project files, documents, and resources to get started
                  </p>
                  <button
                    onClick={() => setShowFileUpload(true)}
                    className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    <Upload className="w-4 h-4 inline mr-2" />
                    Upload Your First File
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Team Tab */}
        {activeTab === 'team' && (
          <div className="space-y-8">
            {/* Team Management Header */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Team Management</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {project.team.members.length} members • {project.team.totalHours} hours worked
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 flex items-center">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </button>
                  <button className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Member
                  </button>
                </div>
              </div>

              {/* Team Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-xl bg-blue-500/20 mr-4">
                      <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-slate-900 dark:text-white">{project.team.totalHours}</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Total Hours</div>
                    </div>
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400">
                    +12% from last week
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-xl bg-green-500/20 mr-4">
                      <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-slate-900 dark:text-white">{project.team.productivity}%</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Productivity</div>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                      style={{ width: `${project.team.productivity}%` }}
                    />
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-xl bg-purple-500/20 mr-4">
                      <CheckCircle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-slate-900 dark:text-white">
                        {project.metrics.tasksCompleted}/{project.metrics.tasksTotal}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Tasks Completed</div>
                    </div>
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400">
                    {((project.metrics.tasksCompleted / project.metrics.tasksTotal) * 100).toFixed(1)}% completion rate
                  </div>
                </div>
              </div>

              {/* Team Members Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.team.members.map((member) => (
                  <div key={member.id} className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                          <span className="font-bold text-white text-lg">{member.name.charAt(0)}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{member.name}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{member.role}</p>
                        </div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        member.availability === 'available' ? 'bg-green-500' :
                        member.availability === 'busy' ? 'bg-yellow-500' :
                        member.availability === 'away' ? 'bg-orange-500' : 'bg-gray-500'
                      }`} title={member.availability} />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{member.hoursWorked}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">Hours</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{member.tasksCompleted}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">Tasks</div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Message">
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors" title="View Profile">
                        <User className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Assign Task">
                        <Plus className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Performance">
                        <BarChart3 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {project.team.members.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <Users className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No team members assigned</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                    Add team members to start collaborating on this project
                  </p>
                  <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                    <Plus className="w-4 h-4 inline mr-2" />
                    Add Team Members
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-8">
            {/* Project Settings */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Project Settings</h3>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Basic Settings */}
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Basic Information</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Project Name
                      </label>
                      <input
                        type="text"
                        defaultValue={project.name}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Description
                      </label>
                      <textarea
                        defaultValue={project.description}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        rows={4}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Project Status
                      </label>
                      <select
                        defaultValue={project.status}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="planning">Planning</option>
                        <option value="active">Active</option>
                        <option value="review">Review</option>
                        <option value="completed">Completed</option>
                        <option value="on-hold">On Hold</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Timeline Settings */}
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Timeline & Budget</h4>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Start Date
                        </label>
                        <input
                          type="date"
                          defaultValue={project.timeline.start}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          End Date
                        </label>
                        <input
                          type="date"
                          defaultValue={project.timeline.end}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Total Budget
                      </label>
                      <div className="flex items-center">
                        <span className="bg-slate-100 dark:bg-slate-700 border border-r-0 border-slate-300 dark:border-slate-700 rounded-l-lg px-4 py-2">$</span>
                        <input
                          type="number"
                          defaultValue={project.budget.total}
                          className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-r-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Hourly Rate
                      </label>
                      <div className="flex items-center">
                        <span className="bg-slate-100 dark:bg-slate-700 border border-r-0 border-slate-300 dark:border-slate-700 rounded-l-lg px-4 py-2">$</span>
                        <input
                          type="number"
                          defaultValue={project.budget.hourlyRate}
                          className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-r-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                        <span className="bg-slate-100 dark:bg-slate-700 border border-l-0 border-slate-300 dark:border-slate-700 rounded-r-lg px-4 py-2">/hr</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Settings */}
              <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Client Information</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Client Name
                    </label>
                    <input
                      type="text"
                      defaultValue={project.client.name}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Client Email
                    </label>
                    <input
                      type="email"
                      defaultValue={project.client.email}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      defaultValue={project.client.company}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      defaultValue={project.client.phone}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
                <h4 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-4">Danger Zone</h4>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-semibold text-red-600 dark:text-red-400 mb-2">Delete Project</h5>
                      <p className="text-red-600/80 dark:text-red-400/80 text-sm">
                        Once you delete a project, there is no going back. Please be certain.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowDeleteModal(true)}
                      className="px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                    >
                      Delete Project
                    </button>
                  </div>
                </div>
              </div>

              {/* Save Changes */}
              <div className="flex justify-end mt-8">
                <button className="px-8 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </>
  );
}