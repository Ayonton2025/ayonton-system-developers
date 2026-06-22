'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  Folder,
  Users,
  Calendar,
  Clock,
  DollarSign,
  CheckCircle,
  AlertCircle,
  FileText,
  MessageSquare,
  Paperclip,
  Edit,
  MoreVertical,
  ArrowLeft,
  TrendingUp,
  Code,
  Database,
  Cloud,
  Smartphone,
  Shield,
  Zap,
  Target,
  BarChart3,
  Download,
  Share2,
  Star,
  Flag,
  Tag,
  Eye,
  GitBranch,
  Layers,
  Cpu,
  Server,
  Globe,
  Smartphone as Mobile,
  Wifi,
  Lock,
  Unlock,
  Play,
  Pause,
  StopCircle,
  ChevronRight,
  ChevronDown,
  Plus,
  Trash2,
  Copy,
  Link,
  Bookmark,
  Bell,
  Heart,
  ThumbsUp,
  CalendarDays,
  Timer,
  CheckSquare,
  ListChecks,
  ClipboardCheck,
  ClipboardList,
  FileCode,
  Terminal,
  Bug,
  GitPullRequest,
  GitCommit,
  RefreshCw,
  RotateCcw,
  History,
  Archive,
  ExternalLink,
  Maximize2,
  Minimize2,
  Filter,
  SortAsc,
  Grid,
  List,
  Settings,
  HelpCircle,
  Info,
  Sparkles,
  Rocket,
  Target as Bullseye,
  Trophy,
  Award,
  Medal,
  Crown,
  Sparkle,
  Star as StarIcon,
  Zap as Lightning,
  Mail
} from 'lucide-react';
import { motion } from 'framer-motion';
import Topbar from '../../../../components/Dashboard/Topbar';
import Sidebar from '../../../../components/Dashboard/Sidebar';

interface ProjectData {
  _id: string;
  title: string;
  description: string;
  client: {
    userId: string;
    name: string;
    email: string;
    company?: string;
    avatar?: string;
  };
  budget: {
    amount: number;
    currency: string;
    paymentPlan: 'one-time' | 'milestone' | 'subscription';
    paid: number;
    due: number;
  };
  timeline: {
    startDate: Date;
    endDate: Date;
    milestones: Array<{
      id: string;
      title: string;
      description: string;
      status: 'pending' | 'in-progress' | 'completed' | 'paid';
      dueDate: Date;
      amount: number;
      completedDate?: Date;
      tasks: Array<{
        id: string;
        title: string;
        status: 'todo' | 'in-progress' | 'review' | 'completed';
        assignee?: string;
        priority: 'low' | 'medium' | 'high' | 'critical';
        estimate: number; // hours
        timeSpent: number; // hours
      }>;
    }>;
  };
  status: 'draft' | 'active' | 'completed' | 'on-hold';
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  team: Array<{
    userId: string;
    name: string;
    role: string;
    avatar?: string;
    email: string;
    joinedDate: Date;
  }>;
  technologies: string[];
  progress: number;
  createdAt: Date;
  updatedAt: Date;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  tags: string[];
  attachments: Array<{
    id: string;
    name: string;
    type: string;
    size: number;
    uploadedBy: string;
    uploadedDate: Date;
    url: string;
  }>;
  discussions: Array<{
    id: string;
    user: {
      name: string;
      avatar?: string;
      role: string;
    };
    message: string;
    timestamp: Date;
    replies: Array<{
      id: string;
      user: {
        name: string;
        avatar?: string;
        role: string;
      };
      message: string;
      timestamp: Date;
    }>;
  }>;
  timeEntries: Array<{
    id: string;
    date: Date;
    task: string;
    description: string;
    hours: number;
    billable: boolean;
    rate: number;
    user: string;
  }>;
  requirements: string[];
  deliverables: Array<{
    id: string;
    title: string;
    description: string;
    status: 'pending' | 'in-progress' | 'completed' | 'approved';
    dueDate: Date;
    submittedDate?: Date;
    approvedDate?: Date;
    files: string[];
  }>;
}

export default function DeveloperProjectDetail() {
  const router = useRouter();
  const params = useParams();
  const projectId = typeof params?.id === 'string' ? params.id : null;

  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState<ProjectData | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [timeTracking, setTimeTracking] = useState({
    isTracking: false,
    startTime: new Date(),
    currentTask: '',
    description: '',
  });

  useEffect(() => {
    if (!projectId) return; // ⬅️ VERY IMPORTANT

    // Simulate fetching project data
    const fetchProject = async () => {
      setLoading(true);

      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock project data
      const mockProject: ProjectData = {
        _id: projectId!,
        title: 'E-commerce Platform Development',
        description: 'Build a modern e-commerce platform with React frontend, Node.js backend, and MongoDB database. Includes admin dashboard, payment integration, and inventory management.',
        client: {
          userId: 'client123',
          name: 'John Client',
          email: 'john@techcorp.com',
          company: 'Tech Corp Inc.',
          avatar: 'JC',
        },
        budget: {
          amount: 15000,
          currency: 'USD',
          paymentPlan: 'milestone',
          paid: 5000,
          due: 10000,
        },
        timeline: {
          startDate: new Date('2024-03-01'),
          endDate: new Date('2024-06-30'),
          milestones: [
            {
              id: 'm1',
              title: 'Project Setup & Planning',
              description: 'Initial project setup, architecture design, and planning',
              status: 'completed',
              dueDate: new Date('2024-03-15'),
              amount: 2000,
              completedDate: new Date('2024-03-14'),
              tasks: [
                { id: 't1', title: 'Project repository setup', status: 'completed', priority: 'medium', estimate: 4, timeSpent: 3.5 },
                { id: 't2', title: 'Database schema design', status: 'completed', priority: 'high', estimate: 8, timeSpent: 9 },
                { id: 't3', title: 'API architecture planning', status: 'completed', priority: 'high', estimate: 6, timeSpent: 5.5 },
              ],
            },
            {
              id: 'm2',
              title: 'Backend Development',
              description: 'API development and database implementation',
              status: 'in-progress',
              dueDate: new Date('2024-04-30'),
              amount: 5000,
              tasks: [
                { id: 't4', title: 'User authentication API', status: 'completed', priority: 'critical', estimate: 12, timeSpent: 14 },
                { id: 't5', title: 'Product management API', status: 'in-progress', priority: 'high', estimate: 16, timeSpent: 8 },
                { id: 't6', title: 'Order processing API', status: 'todo', priority: 'high', estimate: 20, timeSpent: 0 },
                { id: 't7', title: 'Payment integration', status: 'todo', priority: 'critical', estimate: 24, timeSpent: 0 },
              ],
            },
            {
              id: 'm3',
              title: 'Frontend Development',
              description: 'User interface development and integration',
              status: 'pending',
              dueDate: new Date('2024-05-31'),
              amount: 5000,
              tasks: [
                { id: 't8', title: 'Product listing page', status: 'todo', priority: 'high', estimate: 16, timeSpent: 0 },
                { id: 't9', title: 'Shopping cart implementation', status: 'todo', priority: 'high', estimate: 12, timeSpent: 0 },
                { id: 't10', title: 'Checkout process', status: 'todo', priority: 'critical', estimate: 20, timeSpent: 0 },
              ],
            },
            {
              id: 'm4',
              title: 'Testing & Deployment',
              description: 'Testing, bug fixes, and production deployment',
              status: 'pending',
              dueDate: new Date('2024-06-30'),
              amount: 3000,
              tasks: [
                { id: 't11', title: 'Unit testing', status: 'todo', priority: 'medium', estimate: 16, timeSpent: 0 },
                { id: 't12', title: 'Integration testing', status: 'todo', priority: 'medium', estimate: 12, timeSpent: 0 },
                { id: 't13', title: 'Deployment to production', status: 'todo', priority: 'critical', estimate: 8, timeSpent: 0 },
              ],
            },
          ],
        },
        status: 'active',
        paymentStatus: 'partial',
        team: [
          { userId: 'dev1', name: 'Sarah Developer', role: 'Lead Developer', email: 'sarah@example.com', joinedDate: new Date('2024-03-01'), avatar: 'SD' },
          { userId: 'dev2', name: 'Mike Johnson', role: 'Frontend Developer', email: 'mike@example.com', joinedDate: new Date('2024-03-05'), avatar: 'MJ' },
          { userId: 'dev3', name: 'Lisa Brown', role: 'Backend Developer', email: 'lisa@example.com', joinedDate: new Date('2024-03-10'), avatar: 'LB' },
        ],
        technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'AWS', 'Docker'],
        progress: 35,
        createdAt: new Date('2024-02-20'),
        updatedAt: new Date('2024-03-15'),
        category: 'E-commerce',
        priority: 'high',
        tags: ['web-development', 'full-stack', 'payment-integration', 'responsive-design'],
        attachments: [
          { id: 'a1', name: 'project-requirements.pdf', type: 'pdf', size: 2.5, uploadedBy: 'John Client', uploadedDate: new Date('2024-02-25'), url: '#' },
          { id: 'a2', name: 'design-mockups.zip', type: 'zip', size: 15.2, uploadedBy: 'Design Team', uploadedDate: new Date('2024-03-01'), url: '#' },
          { id: 'a3', name: 'api-documentation.md', type: 'markdown', size: 0.5, uploadedBy: 'Sarah Developer', uploadedDate: new Date('2024-03-10'), url: '#' },
        ],
        discussions: [
          {
            id: 'd1',
            user: { name: 'John Client', role: 'Client', avatar: 'JC' },
            message: 'Can we add a feature to export order data to Excel?',
            timestamp: new Date('2024-03-12'),
            replies: [
              {
                id: 'r1',
                user: { name: 'Sarah Developer', role: 'Lead Developer', avatar: 'SD' },
                message: 'Yes, we can add that feature. It should take about 8 hours of development time.',
                timestamp: new Date('2024-03-12'),
              },
            ],
          },
          {
            id: 'd2',
            user: { name: 'Mike Johnson', role: 'Frontend Developer', avatar: 'MJ' },
            message: 'I\'ve completed the product listing page. Ready for review.',
            timestamp: new Date('2024-03-14'),
            replies: [],
          },
        ],
        timeEntries: [
          { id: 'te1', date: new Date('2024-03-14'), task: 'API Development', description: 'Implemented user authentication endpoints', hours: 6, billable: true, rate: 50, user: 'Sarah Developer' },
          { id: 'te2', date: new Date('2024-03-14'), task: 'Frontend Development', description: 'Created product card components', hours: 4, billable: true, rate: 45, user: 'Mike Johnson' },
          { id: 'te3', date: new Date('2024-03-13'), task: 'Database Design', description: 'Optimized database queries', hours: 5, billable: true, rate: 50, user: 'Sarah Developer' },
        ],
        requirements: [
          'User registration and authentication',
          'Product catalog with search and filtering',
          'Shopping cart functionality',
          'Secure payment processing',
          'Order management system',
          'Admin dashboard',
          'Responsive design for mobile',
          'Analytics and reporting',
        ],
        deliverables: [
          {
            id: 'del1',
            title: 'Project Requirements Document',
            description: 'Detailed document outlining all project requirements',
            status: 'approved',
            dueDate: new Date('2024-03-05'),
            submittedDate: new Date('2024-03-04'),
            approvedDate: new Date('2024-03-06'),
            files: ['requirements.pdf'],
          },
          {
            id: 'del2',
            title: 'Database Schema',
            description: 'Complete database design and schema',
            status: 'approved',
            dueDate: new Date('2024-03-10'),
            submittedDate: new Date('2024-03-09'),
            approvedDate: new Date('2024-03-11'),
            files: ['schema.sql', 'erd.png'],
          },
          {
            id: 'del3',
            title: 'API Documentation',
            description: 'Complete API documentation with endpoints',
            status: 'in-progress',
            dueDate: new Date('2024-03-20'),
            submittedDate: undefined,
            approvedDate: undefined,
            files: [],
          },
        ],
      };
      
      setProject(mockProject);
      setLoading(false);
    };

    fetchProject();
  }, [projectId]);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'on-hold': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'review': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'todo': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const handleStartTimeTracking = () => {
    setTimeTracking({
      isTracking: true,
      startTime: new Date(),
      currentTask: '',
      description: '',
    });
  };

  const handleStopTimeTracking = () => {
    if (timeTracking.currentTask.trim() && project) {
      // Add time entry
      const newEntry = {
        id: `te${Date.now()}`,
        date: new Date(),
        task: timeTracking.currentTask,
        description: timeTracking.description,
        hours: 0, // Calculate based on startTime
        billable: true,
        rate: 50,
        user: 'Current User',
      };
      // In real app, update project state with new entry
    }
    setTimeTracking({
      isTracking: false,
      startTime: new Date(),
      currentTask: '',
      description: '',
    });
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !project) return;
    
    // Add new discussion
    const newDiscussion = {
      id: `d${Date.now()}`,
      user: { name: 'You', role: 'Developer', avatar: 'Y' },
      message: newMessage,
      timestamp: new Date(),
      replies: [],
    };
    // In real app, update project state with new discussion
    setNewMessage('');
  };

  const calculateTimeSpent = (tasks: any[]) => {
    return tasks.reduce((total, task) => total + task.timeSpent, 0);
  };

  const calculateTaskProgress = (tasks: any[]) => {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter(t => t.status === 'completed').length;
    return Math.round((completed / tasks.length) * 100);
  };


  if (!projectId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Invalid project ID</p>
      </div>
    );
  }


  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <div className="flex h-screen items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <div className="flex h-screen items-center justify-center">
          <div className="text-center">
            <Folder className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Project not found
            </h2>
            <button
              onClick={() => router.push('/dashboard/developer/projects')}
              className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              Back to Projects
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="developer" />
      <Topbar 
        title={project.title}
        subtitle={project.description.substring(0, 100) + '...'}
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push('/dashboard/developer/projects')}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </button>
          </div>
        }
      />
      
      <main className="lg:pl-64 pt-20">
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h1>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${getStatusColor(project.status)}`}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${getPriorityColor(project.priority)} text-white`}>
                      {project.priority.charAt(0).toUpperCase() + project.priority.slice(1)} Priority
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-lg">
                    {project.description}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                    <Star className="w-5 h-5 text-slate-400" />
                  </button>
                  <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                    <Share2 className="w-5 h-5 text-slate-400" />
                  </button>
                  <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                    <MoreVertical className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Progress</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {project.progress}%
                </div>
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-2">
                  <div 
                    className="h-full bg-green-500"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Budget</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {formatCurrency(project.budget.paid)} / {formatCurrency(project.budget.amount)}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {project.budget.paymentPlan.replace('-', ' ')}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Timeline</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {formatDate(project.timeline.startDate)} - {formatDate(project.timeline.endDate)}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {Math.ceil((new Date(project.timeline.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Team</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {project.team.length} members
                </div>
                <div className="flex -space-x-2 mt-2">
                  {project.team.slice(0, 3).map(member => (
                    <div key={member.userId} className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center border-2 border-white dark:border-slate-800">
                      <span className="text-white text-xs font-bold">
                        {member.avatar || member.name.charAt(0)}
                      </span>
                    </div>
                  ))}
                  {project.team.length > 3 && (
                    <div className="w-8 h-8 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center border-2 border-white dark:border-slate-800 text-xs">
                      +{project.team.length - 3}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1 overflow-x-auto">
                {['overview', 'milestones', 'tasks', 'discussions', 'files', 'time', 'team', 'settings'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      activeTab === tab
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Milestones Progress */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                          Milestones & Progress
                        </h3>
                        <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700">
                          View All
                        </button>
                      </div>
                      <div className="space-y-4">
                        {project.timeline.milestones.map((milestone) => {
                          const taskProgress = calculateTaskProgress(milestone.tasks);
                          const timeSpent = calculateTimeSpent(milestone.tasks);
                          return (
                            <div key={milestone.id} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4">
                              <div 
                                className="flex items-center justify-between cursor-pointer"
                                onClick={() => setExpandedMilestone(expandedMilestone === milestone.id ? null : milestone.id)}
                              >
                                <div className="flex items-center">
                                  <div className="w-3 h-3 rounded-full mr-3" style={{
                                    backgroundColor: 
                                      milestone.status === 'completed' ? '#10B981' :
                                      milestone.status === 'in-progress' ? '#3B82F6' :
                                      milestone.status === 'paid' ? '#8B5CF6' : '#9CA3AF'
                                  }}></div>
                                  <div>
                                    <h4 className="font-semibold text-slate-900 dark:text-white">
                                      {milestone.title}
                                    </h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                      Due: {formatDate(milestone.dueDate)} • {formatCurrency(milestone.amount)}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                  <div className="text-right">
                                    <div className="text-sm font-medium text-slate-900 dark:text-white">
                                      {taskProgress}%
                                    </div>
                                    <div className="text-xs text-slate-500 dark:text-slate-400">
                                      {timeSpent}h spent
                                    </div>
                                  </div>
                                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${
                                    expandedMilestone === milestone.id ? 'rotate-180' : ''
                                  }`} />
                                </div>
                              </div>
                              
                              {/* Progress Bar */}
                              <div className="mt-3">
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="text-slate-600 dark:text-slate-400">Progress</span>
                                  <span className="font-medium text-slate-900 dark:text-white">{taskProgress}%</span>
                                </div>
                                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-blue-500"
                                    style={{ width: `${taskProgress}%` }}
                                  ></div>
                                </div>
                              </div>

                              {/* Expanded Tasks */}
                              {expandedMilestone === milestone.id && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700"
                                >
                                  <div className="space-y-3">
                                    {milestone.tasks.map((task) => (
                                      <div key={task.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                                        <div className="flex items-center">
                                          <span className={`w-2 h-2 rounded-full mr-3 ${getPriorityColor(task.priority)}`}></span>
                                          <div>
                                            <div className="font-medium text-slate-900 dark:text-white">
                                              {task.title}
                                            </div>
                                            <div className="text-sm text-slate-600 dark:text-slate-400">
                                              {task.timeSpent}h / {task.estimate}h
                                            </div>
                                          </div>
                                        </div>
                                        <span className={`px-2 py-1 rounded text-xs ${getTaskStatusColor(task.status)}`}>
                                          {task.status.replace('-', ' ')}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Requirements */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                        Project Requirements
                      </h3>
                      <ul className="space-y-3">
                        {project.requirements.map((req, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-700 dark:text-slate-300">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                        Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <span
                            key={index}
                            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Other tabs would go here */}
                {activeTab !== 'overview' && (
                  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                        {activeTab === 'milestones' && <Target className="w-8 h-8 text-slate-400" />}
                        {activeTab === 'tasks' && <CheckSquare className="w-8 h-8 text-slate-400" />}
                        {activeTab === 'discussions' && <MessageSquare className="w-8 h-8 text-slate-400" />}
                        {activeTab === 'files' && <FileText className="w-8 h-8 text-slate-400" />}
                        {activeTab === 'time' && <Clock className="w-8 h-8 text-slate-400" />}
                        {activeTab === 'team' && <Users className="w-8 h-8 text-slate-400" />}
                        {activeTab === 'settings' && <Settings className="w-8 h-8 text-slate-400" />}
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                        {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        This section is under development
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Client Info */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Client Information
                  </h3>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                      <span className="text-white font-bold">
                        {project.client.avatar || project.client.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {project.client.name}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {project.client.company}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-slate-600 dark:text-slate-400">
                      <Mail className="w-4 h-4 mr-3" />
                      {project.client.email}
                    </div>
                    <button className="w-full mt-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                      Send Message
                    </button>
                  </div>
                </div>

                {/* Time Tracking */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Time Tracking
                  </h3>
                  {timeTracking.isTracking ? (
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                          02:34:15
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          Currently tracking
                        </div>
                      </div>
                      <div>
                        <input
                          type="text"
                          value={timeTracking.currentTask}
                          onChange={(e) => setTimeTracking(prev => ({ ...prev, currentTask: e.target.value }))}
                          placeholder="What are you working on?"
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-3"
                        />
                        <textarea
                          value={timeTracking.description}
                          onChange={(e) => setTimeTracking(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="Add description..."
                          rows={2}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        />
                      </div>
                      <div className="flex space-x-3">
                        <button
                          onClick={handleStopTimeTracking}
                          className="flex-1 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                          Stop
                        </button>
                        <button className="flex-1 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors">
                          Pause
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                          00:00:00
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          Ready to track time
                        </div>
                      </div>
                      <button
                        onClick={handleStartTimeTracking}
                        className="w-full py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                      >
                        Start Timer
                      </button>
                    </div>
                  )}
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                      Today: 6.5 hours
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      This week: 32 hours
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 text-slate-400 mr-3" />
                        <span>Submit Deliverable</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                    <button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <div className="flex items-center">
                        <MessageSquare className="w-4 h-4 text-slate-400 mr-3" />
                        <span>Request Clarification</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                    <button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <div className="flex items-center">
                        <BarChart3 className="w-4 h-4 text-slate-400 mr-3" />
                        <span>Update Progress</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                    <button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <div className="flex items-center">
                        <Download className="w-4 h-4 text-slate-400 mr-3" />
                        <span>Export Project Data</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>
                </div>

                {/* Tags */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                    <button className="px-3 py-1.5 border border-dashed border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400 rounded-full text-sm hover:border-slate-400">
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}