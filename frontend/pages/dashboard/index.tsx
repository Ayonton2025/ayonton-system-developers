// frontend/pages/dashboard/index.tsx
'use client';

// Force dynamic rendering - don't pre-render at build time
export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { useAuth } from '../../utils/hooks/useAuth';
import { useApi } from '../../utils/hooks/useApi';
import { useLocalStorage } from '../../utils/hooks/useLocalStorage';

import {
  // Icons
  Briefcase,
  Calendar,
  TrendingUp,
  DollarSign,
  FileText,
  Users,
  MessageSquare,
  Bell,
  Settings,
  Download,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  PieChart,
  Target,
  Rocket,
  Zap,
  Shield,
  Cloud,
  Database,
  Code,
  Smartphone,
  Bot,
  GitBranch,
  Building,
  Star,
  Award,
  Trophy,
  TrendingDown,
  Eye,
  Heart,
  Share2,
  MoreHorizontal,
  Filter,
  Search,
  Plus,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Globe,
  Coffee,
  // New icons for enhanced features
  Layers,
  GitPullRequest,
  Terminal,
  Server,
  Wifi,
  Lock,
  Package,
  Truck,
  ShoppingCart,
  CreditCard,
  Receipt,
  HelpCircle,
  Info,
  BookOpen,
  Video,
  Headphones,
  ThumbsUp,
  ThumbsDown,
  Edit,
  Trash2,
  Copy,
  Archive,
  Pin,
  Tag,
  Bookmark,
  Camera,
  Image,
  File,
  Folder,
  FolderOpen,
  Upload,
  Download as DownloadIcon,
  Printer,
  EyeOff,
  Link,
  Link2,
  Maximize2,
  Minimize2,
  Grid,
  List,
  Sidebar,
  Menu,
  X,
  Home,
  User,
  LogOut
} from 'lucide-react';
import Head from 'next/head';

// Types
interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'review' | 'completed' | 'on-hold';
  progress: number;
  timeline: {
    start: string;
    end: string;
  };
  budget: {
    total: number;
    spent: number;
    remaining: number;
  };
  team: {
    lead: string;
    members: number;
  };
  lastUpdated: string;
  nextMilestone: string;
}

interface Invoice {
  id: string;
  number: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue' | 'draft';
  dueDate: string;
  project: string;
  downloadUrl: string;
}

interface Message {
  id: string;
  from: string;
  subject: string;
  preview: string;
  time: string;
  unread: boolean;
  priority: 'high' | 'normal' | 'low';
}

interface Activity {
  id: string;
  type: 'update' | 'message' | 'payment' | 'milestone' | 'file';
  title: string;
  description: string;
  timestamp: string;
  user: string;
  project: string;
}

interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalSpent: number;
  pendingInvoices: number;
  overdueInvoices: number;
  unreadMessages: number;
  upcomingDeadlines: number;
}

const Dashboard = () => {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useLocalStorage('dashboard_notifications', []);
  const [quickActions] = useState([
    { label: 'New Project', icon: Plus, action: () => router.push('/dashboard/projects/new') },
    { label: 'Send Message', icon: MessageSquare, action: () => router.push('/dashboard/messages/new') },
    { label: 'Schedule Call', icon: Calendar, action: () => router.push('/dashboard/calendar') },
    { label: 'Upload File', icon: Upload, action: () => router.push('/dashboard/files') },
  ]);

  // Initialize empty stats - will be populated from API
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    totalSpent: 0,
    pendingInvoices: 0,
    overdueInvoices: 0,
    unreadMessages: 0,
    upcomingDeadlines: 0
  });

  const [projects, setProjects] = useState<Project[]>([]);

  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const [messages, setMessages] = useState<Message[]>([]);

  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
      return;
    }

    // Fetch real data from the backend when user is authenticated
    if (user && !loading) {
      fetchDashboardData();
    }
  }, [user, loading, router]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      
      // Fetch stats from backend
      try {
        const statsResponse = await fetch('http://localhost:5000/api/v1/dashboard/stats', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          if (statsData.status === 'success' && statsData.data) {
            setStats(statsData.data);
          }
        }
      } catch (error) {
        console.warn('Failed to fetch stats:', error);
      }

      // Fetch user's projects
      try {
        const projectsResponse = await fetch('http://localhost:5000/api/v1/projects', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (projectsResponse.ok) {
          const projectsData = await projectsResponse.json();
          if (projectsData.status === 'success' && Array.isArray(projectsData.data)) {
            setProjects(projectsData.data);
          } else if (projectsData.status === 'success' && projectsData.data) {
            // Handle case where data might be wrapped
            const projectsArray = Array.isArray(projectsData.data) ? projectsData.data : [];
            setProjects(projectsArray);
          } else {
            setProjects([]);
          }
        } else {
          console.warn('Projects fetch returned non-ok status:', projectsResponse.status);
          setProjects([]);
        }
      } catch (error) {
        console.warn('Failed to fetch projects:', error);
        setProjects([]);
      }

      // Fetch user's activities
      try {
        const activitiesResponse = await fetch('http://localhost:5000/api/v1/activities', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (activitiesResponse.ok) {
          const activitiesData = await activitiesResponse.json();
          if (activitiesData.status === 'success' && Array.isArray(activitiesData.data)) {
            setActivities(activitiesData.data);
          } else if (activitiesData.status === 'success' && activitiesData.data) {
            const activitiesArray = Array.isArray(activitiesData.data) ? activitiesData.data : [];
            setActivities(activitiesArray);
          } else {
            setActivities([]);
          }
        } else {
          console.warn('Activities fetch returned non-ok status:', activitiesResponse.status);
          setActivities([]);
        }
      } catch (error) {
        console.warn('Failed to fetch activities:', error);
        setActivities([]);
      }
    } catch (error) {
      console.error('Error in fetchDashboardData:', error);
      // Ensure state is always arrays
      setProjects([]);
      setActivities([]);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  const markMessageAsRead = (messageId: string) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, unread: false } : msg
    ));
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'review': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'planning': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'on-hold': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'active': return TrendingUp;
      case 'completed': return CheckCircle;
      case 'review': return Eye;
      case 'planning': return Clock;
      case 'on-hold': return AlertCircle;
      default: return Clock;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'bg-red-500/20 text-red-400';
      case 'normal': return 'bg-yellow-500/20 text-yellow-400';
      case 'low': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h2 className="text-xl font-semibold text-white mb-2">Loading Dashboard</h2>
          <p className="text-slate-400">Preparing your workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <>
      <Head>
        <title>Dashboard | Ayonton Systems</title>
        <meta name="description" content="Client Dashboard - Manage your projects, communications, and billing" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* Top Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors lg:hidden"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-gradient-to-r from-primary-500/20 to-accent-500/20">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h1 className="text-xl font-semibold">Client Dashboard</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="hidden md:flex items-center bg-slate-800/50 rounded-lg px-4 py-2 border border-slate-700">
                <Search className="w-4 h-4 text-slate-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search projects, messages..."
                  className="bg-transparent border-none outline-none text-sm w-48 placeholder-slate-400"
                />
              </div>

              {/* Notifications */}
              <button className="relative p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </button>

              {/* User Menu */}
              <div className="relative group">
                <button className="flex items-center space-x-3 p-2 hover:bg-slate-800 rounded-lg transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                    <span className="font-bold">{user.name.charAt(0)}</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="font-medium">{user.name}</div>
                    <div className="text-xs text-slate-400">{user.role}</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-64 bg-slate-800 rounded-xl border border-slate-700 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-4 border-b border-slate-700">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                        <span className="font-bold text-lg">{user.name.charAt(0)}</span>
                      </div>
                      <div>
                        <div className="font-semibold">{user.name}</div>
                        <div className="text-sm text-slate-400">{user.email}</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-2">
                    <button
                      onClick={() => router.push('/dashboard/settings/profile')}
                      className="w-full flex items-center px-3 py-2 text-sm hover:bg-slate-700/50 rounded-lg transition-colors"
                    >
                      <User className="w-4 h-4 mr-3" />
                      Profile Settings
                    </button>
                    <button
                      onClick={() => router.push('/dashboard/settings/account')}
                      className="w-full flex items-center px-3 py-2 text-sm hover:bg-slate-700/50 rounded-lg transition-colors"
                    >
                      <Settings className="w-4 h-4 mr-3" />
                      Account Preferences
                    </button>
                    <button
                      onClick={() => router.push('/dashboard/settings/notifications')}
                      className="w-full flex items-center px-3 py-2 text-sm hover:bg-slate-700/50 rounded-lg transition-colors"
                    >
                      <Bell className="w-4 h-4 mr-3" />
                      Notification Settings
                    </button>
                  </div>

                  <div className="p-2 border-t border-slate-700">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex">
          {/* Sidebar */}
          <aside className={`
            fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900/95 backdrop-blur-md border-r border-slate-800
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            lg:translate-x-0 lg:block
          `}>
            <div className="h-full overflow-y-auto py-6 px-4">
              {/* User Summary */}
              <div className="mb-8 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                    <span className="font-bold text-xl">{user.name.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="font-semibold">{user.name}</div>
                    <div className="text-sm text-slate-400">{user.company || 'Individual Client'}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="p-2 bg-slate-800/30 rounded-lg">
                    <div className="font-bold">{stats.activeProjects}</div>
                    <div className="text-xs text-slate-400">Active</div>
                  </div>
                  <div className="p-2 bg-slate-800/30 rounded-lg">
                    <div className="font-bold">${(stats.totalSpent / 1000).toFixed(1)}k</div>
                    <div className="text-xs text-slate-400">Spent</div>
                  </div>
                </div>
              </div>

                            {/* Navigation */}
                            <nav className="space-y-1">
                              <button
                                onClick={() => {
                                  setActiveTab('overview');
                                  router.push('/dashboard');
                                }}
                                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                                  activeTab === 'overview'
                                    ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 text-primary-400'
                                    : 'hover:bg-slate-800/50 text-slate-300'
                                }`}
                              >
                                <BarChart3 className="w-5 h-5 mr-3" />
                                Overview
                              </button>

                              <button
                                onClick={() => {
                                  setActiveTab('projects');
                                  router.push('/dashboard/projects');
                                }}
                                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                                  activeTab === 'projects'
                                    ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 text-primary-400'
                                    : 'hover:bg-slate-800/50 text-slate-300'
                                }`}
                              >
                                <Briefcase className="w-5 h-5 mr-3" />
                                Projects
                                <span className="ml-auto bg-slate-800 px-2 py-1 rounded-full text-xs">
                                  {stats.totalProjects}
                                </span>
                              </button>

                              <button
                                onClick={() => {
                                  setActiveTab('messages');
                                  router.push('/dashboard/messages');
                                }}
                                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                                  activeTab === 'messages'
                                    ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 text-primary-400'
                                    : 'hover:bg-slate-800/50 text-slate-300'
                                }`}
                              >
                                <MessageSquare className="w-5 h-5 mr-3" />
                                Messages
                                {stats.unreadMessages > 0 && (
                                  <span className="ml-auto bg-red-500 px-2 py-1 rounded-full text-xs">
                                    {stats.unreadMessages}
                                  </span>
                                )}
                              </button>

                              <button
                                onClick={() => {
                                  setActiveTab('invoices');
                                  router.push('/dashboard/invoices');
                                }}
                                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                                  activeTab === 'invoices'
                                    ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 text-primary-400'
                                    : 'hover:bg-slate-800/50 text-slate-300'
                                }`}
                              >
                                <DollarSign className="w-5 h-5 mr-3" />
                                Invoices
                                {(stats.pendingInvoices + stats.overdueInvoices) > 0 && (
                                  <span className="ml-auto bg-yellow-500 px-2 py-1 rounded-full text-xs">
                                    {stats.pendingInvoices + stats.overdueInvoices}
                                  </span>
                                )}
                              </button>

                              <button
                                onClick={() => {
                                  setActiveTab('files');
                                  router.push('/dashboard/files');
                                }}
                                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                                  activeTab === 'files'
                                    ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 text-primary-400'
                                    : 'hover:bg-slate-800/50 text-slate-300'
                                }`}
                              >
                                <FileText className="w-5 h-5 mr-3" />
                                Files & Documents
                              </button>

                              <button
                                onClick={() => {
                                  setActiveTab('team');
                                  router.push('/dashboard/team');
                                }}
                                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                                  activeTab === 'team'
                                    ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 text-primary-400'
                                    : 'hover:bg-slate-800/50 text-slate-300'
                                }`}
                              >
                                <Users className="w-5 h-5 mr-3" />
                                Team
                              </button>

                              <button
                                onClick={() => {
                                  setActiveTab('calendar');
                                  router.push('/dashboard/calendar');
                                }}
                                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                                  activeTab === 'calendar'
                                    ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 text-primary-400'
                                    : 'hover:bg-slate-800/50 text-slate-300'
                                }`}
                              >
                                <Calendar className="w-5 h-5 mr-3" />
                                Calendar
                              </button>

                              <button
                                onClick={() => {
                                  setActiveTab('reports');
                                  router.push('/dashboard/reports');
                                }}
                                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                                  activeTab === 'reports'
                                    ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 text-primary-400'
                                    : 'hover:bg-slate-800/50 text-slate-300'
                                }`}
                              >
                                <PieChart className="w-5 h-5 mr-3" />
                                Analytics
                              </button>
                            </nav>

              {/* Quick Actions */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold text-slate-400 mb-3 px-4">QUICK ACTIONS</h3>
                <div className="space-y-2">
                  {quickActions.map((action, index) => {
                    const ActionIcon = action.icon;
                    return (
                      <button
                        key={index}
                        onClick={action.action}
                        className="w-full flex items-center px-4 py-2 text-sm hover:bg-slate-800/50 rounded-lg transition-colors"
                      >
                        <ActionIcon className="w-4 h-4 mr-3" />
                        {action.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Support */}
              <div className="mt-8 p-4 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-slate-700">
                <h3 className="font-semibold mb-2">Need Help?</h3>
                <p className="text-sm text-slate-400 mb-3">Our support team is here for you 24/7</p>
                <button className="w-full flex items-center justify-center px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg hover:bg-primary-500/30 transition-colors">
                  <Headphones className="w-4 h-4 mr-2" />
                  Contact Support
                </button>
              </div>
            </div>
          </aside>

          {/* Overlay for mobile */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-6">
              {/* Welcome Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
                    <p className="text-slate-400 mt-2">
                      Here's what's happening with your projects today.
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button className="hidden md:flex items-center px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh
                    </button>
                    <button 
                      onClick={() => router.push('/dashboard/projects/new')}
                      className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      <Plus className="w-4 h-4 inline mr-2" />
                      New Project
                    </button>
                  </div>
                </div>

                {/* Date & Weather Info */}
                <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-700">
                  <div className="flex items-center space-x-4">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <span>{new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Coffee className="w-5 h-5 text-slate-400" />
                    <span className="text-slate-400">Have a productive day!</span>
                  </div>
                </div>
              </motion.div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-primary-500/30 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-blue-500/20">
                      <Briefcase className="w-6 h-6 text-blue-400" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stats.totalProjects}</div>
                  <div className="text-sm text-slate-400">Total Projects</div>
                  <div className="text-xs text-green-400 mt-2">+2 this month</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-primary-500/30 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-green-500/20">
                      <Rocket className="w-6 h-6 text-green-400" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stats.activeProjects}</div>
                  <div className="text-sm text-slate-400">Active Projects</div>
                  <div className="text-xs text-green-400 mt-2">On track</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-primary-500/30 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-purple-500/20">
                      <DollarSign className="w-6 h-6 text-purple-400" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-3xl font-bold mb-2">${(stats.totalSpent / 1000).toFixed(1)}k</div>
                  <div className="text-sm text-slate-400">Total Investment</div>
                  <div className="text-xs text-green-400 mt-2">+15% ROI</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-primary-500/30 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-yellow-500/20">
                      <Clock className="w-6 h-6 text-yellow-400" />
                    </div>
                    <AlertCircle className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stats.overdueInvoices}</div>
                  <div className="text-sm text-slate-400">Overdue Items</div>
                  <div className="text-xs text-red-400 mt-2">Requires attention</div>
                </motion.div>
              </div>

              {/* Main Content Grid */}
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Projects & Activities */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Projects Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-semibold flex items-center">
                        <Briefcase className="w-5 h-5 mr-3" />
                        Your Projects
                      </h2>
                      <button 
                        onClick={() => router.push('/dashboard/projects')}
                        className="text-sm text-primary-400 hover:text-primary-300"
                      >
                        View All
                        <ChevronRight className="w-4 h-4 inline ml-1" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {Array.isArray(projects) && projects.length > 0 ? (
                        projects.map((project) => {
                          const StatusIcon = getStatusIcon(project.status);
                          return (
                            <div
                              key={project.id}
                              className="p-4 bg-slate-800/30 rounded-xl border border-slate-700 hover:border-slate-600 transition-colors group cursor-pointer"
                              onClick={() => router.push(`/dashboard/projects/${project.id}`)}
                            >
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h3 className="font-semibold group-hover:text-primary-400 transition-colors">
                                    {project.name}
                                  </h3>
                                  <span className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(project.status)} flex items-center`}>
                                    <StatusIcon className="w-3 h-3 mr-1" />
                                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                                  </span>
                                </div>
                                <p className="text-sm text-slate-400 mb-3">{project.description}</p>
                              </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="mb-4">
                              <div className="flex justify-between text-sm mb-2">
                                <span>Progress</span>
                                <span className="font-semibold">{project.progress}%</span>
                              </div>
                              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${project.progress}%` }}
                                  transition={{ duration: 1, ease: "easeOut" }}
                                  className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                                />
                              </div>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center">
                                <Users className="w-4 h-4 text-slate-400 mr-2" />
                                <span>{project.team.members} members</span>
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 text-slate-400 mr-2" />
                                <span>Due: {new Date(project.timeline.end).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center">
                                <DollarSign className="w-4 h-4 text-slate-400 mr-2" />
                                <span>${project.budget.remaining.toLocaleString()} left</span>
                              </div>
                            </div>
                          </div>
                        );
                      })
                      ) : (
                        <div className="text-center py-8 text-slate-400">
                          <p>No projects yet. Create or assign a project to get started.</p>
                        </div>
                      )}
                    </div>
                  </motion.div>

                  {/* Recent Activities */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700"
                  >
                    <h2 className="text-xl font-semibold mb-6 flex items-center">
                      <Zap className="w-5 h-5 mr-3" />
                      Recent Activities
                    </h2>

                    <div className="space-y-4">
                      {Array.isArray(activities) && activities.length > 0 ? (
                        activities.map((activity) => (
                          <div
                            key={activity.id}
                            className="flex items-start p-3 hover:bg-slate-800/30 rounded-lg transition-colors"
                          >
                            <div className="p-2 rounded-lg bg-slate-700/50 mr-4">
                              {activity.type === 'milestone' && <Trophy className="w-4 h-4 text-yellow-400" />}
                              {activity.type === 'file' && <File className="w-4 h-4 text-blue-400" />}
                              {activity.type === 'payment' && <DollarSign className="w-4 h-4 text-green-400" />}
                              {activity.type === 'message' && <MessageSquare className="w-4 h-4 text-purple-400" />}
                              {activity.type === 'update' && <RefreshCw className="w-4 h-4 text-cyan-400" />}
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <h4 className="font-medium">{activity.title}</h4>
                                <span className="text-xs text-slate-500">{activity.timestamp}</span>
                              </div>
                              <p className="text-sm text-slate-400 mt-1">{activity.description}</p>
                              <div className="flex items-center mt-2">
                                <span className="text-xs text-slate-500 mr-3">{activity.user}</span>
                                <span className="text-xs px-2 py-1 bg-slate-800/50 rounded">
                                  {activity.project}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8 text-slate-400">
                          <p>No activities yet.</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Right Column - Messages & Quick Stats */}
                <div className="space-y-8">
                  {/* Messages */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-semibold flex items-center">
                        <MessageSquare className="w-5 h-5 mr-3" />
                        Messages
                      </h2>
                      <button className="text-sm text-primary-400 hover:text-primary-300">
                        View All
                        <ChevronRight className="w-4 h-4 inline ml-1" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {Array.isArray(messages) && messages.length > 0 ? (
                        messages.map((message) => (
                          <div
                            key={message.id}
                            className={`p-4 rounded-xl border cursor-pointer hover:border-slate-600 transition-colors ${
                              message.unread ? 'bg-primary-500/5 border-primary-500/20' : 'bg-slate-800/30 border-slate-700'
                            }`}
                            onClick={() => markMessageAsRead(message.id)}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center">
                                {message.unread && (
                                  <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                                )}
                                <span className="font-semibold">{message.from}</span>
                                <span className={`ml-3 px-2 py-1 rounded text-xs ${getPriorityColor(message.priority)}`}>
                                  {message.priority}
                                </span>
                              </div>
                              <span className="text-sm text-slate-500">{message.time}</span>
                            </div>
                            <h4 className="font-medium mb-1">{message.subject}</h4>
                            <p className="text-sm text-slate-400 truncate">{message.preview}</p>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8 text-slate-400">
                          <p>No messages yet.</p>
                        </div>
                      )}
                    </div>

                    <button className="w-full mt-6 py-3 border border-dashed border-slate-700 rounded-xl hover:border-slate-600 transition-colors flex items-center justify-center">
                      <Plus className="w-4 h-4 mr-2" />
                      New Message
                    </button>
                  </motion.div>

                  {/* Invoices */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700"
                  >
                    <h2 className="text-xl font-semibold mb-6 flex items-center">
                      <DollarSign className="w-5 h-5 mr-3" />
                      Recent Invoices
                    </h2>

                    <div className="space-y-4">
                      {invoices.map((invoice) => (
                        <div key={invoice.id} className="p-4 bg-slate-800/30 rounded-xl border border-slate-700">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <div className="font-semibold">{invoice.number}</div>
                              <div className="text-sm text-slate-400">{invoice.project}</div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs ${
                              invoice.status === 'paid' ? 'bg-green-500/20 text-green-400' :
                              invoice.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-red-500/20 text-red-400'
                            }`}>
                              {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="text-2xl font-bold">${invoice.amount.toLocaleString()}</div>
                            <div className="flex space-x-2">
                              <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors" title="Download">
                                <Download className="w-4 h-4" />
                              </button>
                              <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors" title="View">
                                <Eye className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <div className="text-sm text-slate-500 mt-2">
                            Due: {new Date(invoice.dueDate).toLocaleDateString()}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button className="w-full mt-6 py-3 bg-gradient-to-r from-primary-600/20 to-accent-500/20 text-primary-400 rounded-xl hover:bg-primary-600/30 transition-colors">
                      View All Invoices
                    </button>
                  </motion.div>

                  {/* Upcoming Deadlines */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700"
                  >
                    <h2 className="text-xl font-semibold mb-6 flex items-center">
                      <Clock className="w-5 h-5 mr-3" />
                      Upcoming Deadlines
                    </h2>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                        <div>
                          <div className="font-medium">Security Audit</div>
                          <div className="text-sm text-slate-400">Mobile Banking App</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">Tomorrow</div>
                          <div className="text-xs text-slate-500">10:00 AM</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                        <div>
                          <div className="font-medium">Design Review</div>
                          <div className="text-sm text-slate-400">E-commerce Platform</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">May 25</div>
                          <div className="text-xs text-slate-500">2:00 PM</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                        <div>
                          <div className="font-medium">Payment Due</div>
                          <div className="text-sm text-slate-400">INV-2024-002</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">May 30</div>
                          <div className="text-xs text-slate-500">$12,000</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Section - Team & Performance */}
              <div className="grid lg:grid-cols-2 gap-8 mt-8">
                {/* Team Members */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700"
                >
                  <h2 className="text-xl font-semibold mb-6 flex items-center">
                    <Users className="w-5 h-5 mr-3" />
                    Your Team
                  </h2>

                  <div className="space-y-4">
                    {[
                      { name: 'Alex Johnson', role: 'Lead Developer', project: 'E-commerce Platform', avatar: 'AJ' },
                      { name: 'Sarah Williams', role: 'Security Specialist', project: 'Mobile Banking App', avatar: 'SW' },
                      { name: 'Michael Chen', role: 'AI Engineer', project: 'AI Chatbot System', avatar: 'MC' },
                      { name: 'Emma Davis', role: 'UX Designer', project: 'E-commerce Platform', avatar: 'ED' },
                    ].map((member, index) => (
                      <div key={index} className="flex items-center p-3 hover:bg-slate-800/30 rounded-lg transition-colors">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                          <span className="font-bold">{member.avatar}</span>
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{member.name}</div>
                          <div className="text-sm text-slate-400">{member.role}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{member.project}</div>
                          <div className="text-xs text-slate-500">Active</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full mt-6 py-3 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                    Message All Team Members
                  </button>
                </motion.div>

                {/* Performance Metrics */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                  className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700"
                >
                  <h2 className="text-xl font-semibold mb-6 flex items-center">
                    <Target className="w-5 h-5 mr-3" />
                    Performance Metrics
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Project Completion Rate</span>
                        <span className="font-semibold">92%</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 w-11/12"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">On-Time Delivery</span>
                        <span className="font-semibold">88%</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 w-10/12"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Budget Adherence</span>
                        <span className="font-semibold">95%</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 w-full"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Client Satisfaction</span>
                        <span className="font-semibold">4.8/5</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 w-24/25"></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Dashboard;