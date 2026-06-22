'use client';

// Force dynamic rendering for protected layouts
export const dynamic = 'force-dynamic';

import { ReactNode, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  MessageSquare,
  DollarSign,
  FileText,
  Users,
  Calendar,
  PieChart,
  Settings,
  Bell,
  Search,
  Home,
  LogOut,
  User,
  ChevronDown,
  Menu,
  X,
  Plus,
  HelpCircle,
  Headphones,
  TrendingUp,
  Activity,
  Zap,
  Target,
  Award,
  Clock,
  Filter,
  Download,
  Printer,
  Share2,
  Eye,
  Edit,
  Trash2,
  Copy,
  ExternalLink,
  ArrowLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  MoreHorizontal,
  Grid,
  List,
  Star,
  Heart,
  Mail,
  Phone,
  MapPin,
  Globe,
  Shield,
  Lock,
  Database,
  Server,
  Cloud,
  Code,
  Smartphone,
  Bot,
  GitBranch,
  Building,
  Terminal,
  Palette,
  Rocket,
  Brain,
  Cpu,
  Layers,
  Package,
  ShoppingCart,
  CreditCard,
  Receipt,
  BookOpen,
  Video,
  Camera,
  Image,
  Folder,
  Upload,
  EyeOff,
  Link as LinkIcon,
  Maximize2,
  Minimize2,
  LayoutDashboard,
  FolderKanban,
  BarChart3,
  Key,
  Wifi,
  Truck,
  Download as DownloadIcon,
  Link2
} from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
}

export default function DashboardLayout({ 
  children, 
  title = 'Dashboard',
  subtitle = 'Manage your projects and communications',
  actions 
}: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [userRole, setUserRole] = useState<'client' | 'admin' | 'developer'>('client');
  const [userData, setUserData] = useState<any>(null);
  const [notifications] = useState([
    { id: 1, title: 'Design Review Ready', time: '2 hours ago', unread: true, type: 'project' },
    { id: 2, title: 'Security Audit Complete', time: '1 day ago', unread: false, type: 'security' },
    { id: 3, title: 'Weekly Report Available', time: '3 days ago', unread: true, type: 'report' },
    { id: 4, title: 'Payment Received', time: '2 days ago', unread: true, type: 'payment' },
    { id: 5, title: 'New Message from Team', time: '4 hours ago', unread: true, type: 'message' },
  ]);

  useEffect(() => {
    // Check authentication - only on client side
    if (typeof window === 'undefined') return;
    
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('user');
    
    if (!token || !userStr) {
      router.push('/auth/login');
      return;
    }

    try {
      const user = JSON.parse(userStr);
      setUserData(user);
      setUserRole(user.role || 'client');
    } catch (error) {
      console.error('Error parsing user data:', error);
      router.push('/auth/login');
    }

    // Check dark mode preference
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, [router]);

  const handleLogout = () => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    router.push('/auth/login');
  };

  const toggleDarkMode = () => {
    if (typeof window === 'undefined') return;
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Role-specific navigation items
  const adminNavItems = [
    { id: 'admin-dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/admin', exact: true },
    { id: 'users', label: 'Users', icon: Users, path: '/dashboard/admin/users', badge: 8 },
    { id: 'projects', label: 'Projects', icon: FolderKanban, path: '/dashboard/admin/projects', badge: 12 },
    { id: 'payments', label: 'Payments', icon: CreditCard, path: '/dashboard/admin/payments', badge: 5 },
    { id: 'invoices', label: 'Invoices', icon: Receipt, path: '/dashboard/invoices', badge: 3 },
    { id: 'services', label: 'Services', icon: Server, path: '/dashboard/admin/services' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/dashboard/admin/analytics' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, path: '/dashboard/messages', badge: 7 },
    { id: 'calendar', label: 'Calendar', icon: Calendar, path: '/dashboard/calendar' },
    { id: 'files', label: 'Files', icon: Folder, path: '/dashboard/files' },
    { id: 'system', label: 'System Health', icon: Activity, path: '/dashboard/admin/health' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/admin/settings' },
  ];

  const developerNavItems = [
    { id: 'dev-dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/developer', exact: true },
    { id: 'my-projects', label: 'My Projects', icon: FolderKanban, path: '/dashboard/developer/projects', badge: 3 },
    { id: 'tasks', label: 'Tasks', icon: CheckCircle, path: '/dashboard/developer/tasks', badge: 8 },
    { id: 'time', label: 'Time Tracker', icon: Clock, path: '/dashboard/developer/time' },
    { id: 'reports', label: 'Reports', icon: TrendingUp, path: '/dashboard/developer/reports' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, path: '/dashboard/messages', badge: 3 },
    { id: 'calendar', label: 'Calendar', icon: Calendar, path: '/dashboard/calendar' },
    { id: 'files', label: 'Files', icon: Folder, path: '/dashboard/files' },
    { id: 'docs', label: 'Documentation', icon: BookOpen, path: '/dashboard/developer/docs' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/developer/settings' },
  ];

  const clientNavItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', exact: true },
    { id: 'projects', label: 'My Projects', icon: Briefcase, path: '/dashboard/projects', badge: 5 },
    { id: 'invoices', label: 'Invoices', icon: DollarSign, path: '/dashboard/invoices', badge: 2 },
    { id: 'payments', label: 'Payments', icon: CreditCard, path: '/dashboard/payments' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, path: '/dashboard/messages', badge: 3 },
    { id: 'calendar', label: 'Calendar', icon: Calendar, path: '/dashboard/calendar' },
    { id: 'files', label: 'Files', icon: FileText, path: '/dashboard/files' },
    { id: 'team', label: 'Team', icon: Users, path: '/dashboard/team' },
    { id: 'reports', label: 'Analytics', icon: PieChart, path: '/dashboard/reports' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  const getNavItems = () => {
    switch (userRole) {
      case 'admin': return adminNavItems;
      case 'developer': return developerNavItems;
      default: return clientNavItems;
    }
  };

  const navItems = getNavItems();

  const getRoleStats = () => {
    const baseStats = [
      { label: 'Active Projects', value: userRole === 'admin' ? '12' : userRole === 'developer' ? '3' : '5', 
        change: userRole === 'admin' ? '+2' : userRole === 'developer' ? 'All Active' : '+1', 
        icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' },
      { label: 'Messages', value: userRole === 'admin' ? '7' : '3', 
        change: 'Unread', 
        icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-500/10' },
      { label: userRole === 'admin' ? 'Pending Actions' : userRole === 'developer' ? 'Tasks Due' : 'Tasks', 
        value: userRole === 'admin' ? '8' : userRole === 'developer' ? '2' : '3', 
        change: userRole === 'admin' ? 'Require Review' : userRole === 'developer' ? 'Tomorrow' : 'This Week', 
        icon: userRole === 'admin' ? AlertCircle : Clock, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
      { label: userRole === 'admin' ? 'Revenue' : userRole === 'developer' ? 'Productivity' : 'Satisfaction', 
        value: userRole === 'admin' ? '$156.8k' : userRole === 'developer' ? '87%' : '4.8/5', 
        change: userRole === 'admin' ? '+12.5%' : userRole === 'developer' ? 'Above Avg' : '+0.2', 
        icon: userRole === 'admin' ? DollarSign : userRole === 'developer' ? Zap : Star, 
        color: 'text-purple-500', bg: 'bg-purple-500/10' },
    ];
    return baseStats;
  };

  const quickStats = getRoleStats();

  const unreadNotifications = notifications.filter(n => n.unread).length;
  const userName = userData?.name || 'User';
  const userEmail = userData?.email || 'user@example.com';
  const userCompany = userData?.company || userData?.profile?.company || 'Individual Client';

  const handleNotificationClick = (notificationId: number) => {
    // Mark as read
    setNotificationsOpen(false);
    // Navigate based on notification type
    // This would be implemented based on your routing
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-slate-800 rounded-lg shadow-lg"
      >
        <Menu className="w-6 h-6 text-slate-700 dark:text-slate-300" />
      </button>

      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="hidden lg:flex items-center space-x-2">
              <div className="p-2 rounded-lg bg-gradient-to-r from-primary-500/20 to-accent-500/20">
                <Cpu className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h1>
                {subtitle && (
                  <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800/50 rounded-lg px-4 py-2 border border-slate-200 dark:border-slate-700">
              <Search className="w-4 h-4 text-slate-400 mr-2" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-sm w-48 placeholder-slate-400"
              />
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              )}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              <AnimatePresence>
                {notificationsOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setNotificationsOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            Notifications
                          </h3>
                          <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700">
                            Mark all as read
                          </button>
                        </div>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            onClick={() => handleNotificationClick(notification.id)}
                            className="p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors"
                          >
                            <div className="flex items-start space-x-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                notification.type === 'project' ? 'bg-blue-500/10' :
                                notification.type === 'payment' ? 'bg-green-500/10' :
                                notification.type === 'security' ? 'bg-red-500/10' :
                                'bg-purple-500/10'
                              }`}>
                                <Bell className={`w-4 h-4 ${
                                  notification.type === 'project' ? 'text-blue-500' :
                                  notification.type === 'payment' ? 'text-green-500' :
                                  notification.type === 'security' ? 'text-red-500' :
                                  'text-purple-500'
                                }`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-slate-900 dark:text-white">
                                  {notification.title}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                  {notification.time}
                                </p>
                              </div>
                              {notification.unread && (
                                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                        <button className="w-full text-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700">
                          View all notifications
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Stats */}
            <div className="hidden lg:flex items-center space-x-2">
              {quickStats.map((stat, index) => (
                <div key={index} className="flex items-center px-3 py-1.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                  <div className={`p-1.5 rounded-md ${stat.bg} mr-2`}>
                    <stat.icon className={`w-3 h-3 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-900 dark:text-white">{stat.value}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* User Menu */}
            <div className="relative">
              <button 
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center space-x-3 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                  <span className="font-bold text-white text-sm">
                    {userName.charAt(0)}
                  </span>
                </div>
                <div className="hidden md:block text-left">
                  <div className="font-medium text-slate-900 dark:text-white text-sm">
                    {userName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                    {userRole} • {userCompany}
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {/* User Dropdown Menu */}
              <AnimatePresence>
                {userMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                            <span className="font-bold text-white text-lg">
                              {userName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900 dark:text-white">
                              {userName}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                              {userEmail}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 capitalize mt-1">
                              {userRole} Account
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="py-2">
                        <Link
                          href="/dashboard/settings/profile"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center space-x-3 px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <User className="w-5 h-5" />
                          <span>My Profile</span>
                        </Link>
                        <Link
                          href="/dashboard/settings"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center space-x-3 px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <Settings className="w-5 h-5" />
                          <span>Settings</span>
                        </Link>
                        <Link
                          href="/dashboard/messages"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center space-x-3 px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <MessageSquare className="w-5 h-5" />
                          <span>Messages</span>
                        </Link>
                        <Link
                          href="/dashboard/help"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center space-x-3 px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <HelpCircle className="w-5 h-5" />
                          <span>Help & Support</span>
                        </Link>
                      </div>
                      <div className="border-t border-slate-200 dark:border-slate-700">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                        >
                          <LogOut className="w-5 h-5" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: sidebarOpen ? 0 : -300 }}
          transition={{ type: 'spring', damping: 25 }}
          className="fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-r border-slate-200 dark:border-slate-800 lg:translate-x-0 h-[calc(100vh-73px)] overflow-y-auto"
        >
          <div className="h-full py-6 px-4">
            {/* Logo */}
            <div className="mb-8 px-4">
              <Link href="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-accent-500 rounded-lg flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                    Ayonton
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {userRole === 'admin' ? 'Admin Panel' : 
                     userRole === 'developer' ? 'Developer Workspace' : 
                     'Client Portal'}
                  </p>
                </div>
              </Link>
            </div>

            {/* User Summary */}
            <div className="mb-8 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                  <span className="font-bold text-xl text-white">{userName.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-slate-900 dark:text-white truncate">
                    {userName}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 truncate">
                    {userCompany}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                    {userRole} • Online
                  </div>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="p-2 bg-white dark:bg-slate-800/30 rounded-lg">
                  <div className="font-bold text-slate-900 dark:text-white">
                    {userRole === 'admin' ? '12' : userRole === 'developer' ? '3' : '5'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Active</div>
                </div>
                <div className="p-2 bg-white dark:bg-slate-800/30 rounded-lg">
                  <div className="font-bold text-slate-900 dark:text-white">
                    {userRole === 'admin' ? '$156.8k' : userRole === 'developer' ? '87%' : '$85.6k'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {userRole === 'admin' ? 'Revenue' : userRole === 'developer' ? 'Productivity' : 'Spent'}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1 mb-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact 
                  ? pathname === item.path
                  : pathname?.startsWith(item.path);
                
                return (
                  <Link
                    key={item.id}
                    href={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-500/20 text-primary-600 dark:text-primary-400'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.label}
                    {item.badge && (
                      <span className={`ml-auto px-2 py-1 rounded-full text-xs ${
                        isActive 
                          ? 'bg-primary-500/20 text-primary-600 dark:text-primary-400' 
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Quick Actions */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-3 px-4">QUICK ACTIONS</h3>
              <div className="space-y-2">
                {userRole === 'admin' ? (
                  <>
                    <button 
                      onClick={() => router.push('/dashboard/admin/users/new')}
                      className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4 mr-3" />
                      Add New User
                    </button>
                    <button 
                      onClick={() => router.push('/dashboard/admin/projects/assign')}
                      className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                    >
                      <Users className="w-4 h-4 mr-3" />
                      Assign Team
                    </button>
                  </>
                ) : userRole === 'developer' ? (
                  <>
                    <button 
                      onClick={() => router.push('/dashboard/developer/tasks/new')}
                      className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4 mr-3" />
                      New Task
                    </button>
                    <button 
                      onClick={() => router.push('/dashboard/developer/time')}
                      className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                    >
                      <Clock className="w-4 h-4 mr-3" />
                      Track Time
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={() => router.push('/dashboard/projects/new')}
                      className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4 mr-3" />
                      New Project
                    </button>
                    <button 
                      onClick={() => router.push('/dashboard/messages/new')}
                      className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 mr-3" />
                      Send Message
                    </button>
                  </>
                )}
                <button 
                  onClick={() => router.push('/dashboard/calendar')}
                  className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <Calendar className="w-4 h-4 mr-3" />
                  Schedule Meeting
                </button>
              </div>
            </div>

            {/* Support */}
            <div className="p-4 bg-gradient-to-br from-primary-500/5 to-accent-500/5 rounded-xl border border-primary-500/10">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Need Help?</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                {userRole === 'admin' 
                  ? 'System documentation and support' 
                  : userRole === 'developer'
                  ? 'Technical support and documentation'
                  : 'Our support team is here for you'}
              </p>
              <button 
                onClick={() => router.push('/dashboard/support')}
                className="w-full flex items-center justify-center px-4 py-2 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-500/20 transition-colors"
              >
                <Headphones className="w-4 h-4 mr-2" />
                Contact Support
              </button>
            </div>
          </div>
        </motion.aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/20 dark:bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto h-[calc(100vh-73px)]">
          <div className="p-6">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">{title}</h1>
                  {subtitle && (
                    <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-3xl">{subtitle}</p>
                  )}
                </div>
                <div className="flex items-center space-x-3 flex-wrap gap-2">
                  {actions || (
                    <>
                      <button className="hidden md:flex items-center px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Refresh
                      </button>
                      {userRole === 'admin' && (
                        <button 
                          onClick={() => router.push('/dashboard/admin/analytics')}
                          className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                        >
                          <BarChart3 className="w-4 h-4 inline mr-2" />
                          Analytics
                        </button>
                      )}
                      {userRole === 'developer' && (
                        <button 
                          onClick={() => router.push('/dashboard/developer/time')}
                          className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                        >
                          <Clock className="w-4 h-4 inline mr-2" />
                          Track Time
                        </button>
                      )}
                      {userRole === 'client' && (
                        <button 
                          onClick={() => router.push('/dashboard/projects/new')}
                          className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                        >
                          <Plus className="w-4 h-4 inline mr-2" />
                          New Project
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Breadcrumb */}
              <div className="flex items-center space-x-2 mt-4 text-sm text-slate-600 dark:text-slate-400">
                <Link 
                  href={userRole === 'admin' ? '/dashboard/admin' : 
                        userRole === 'developer' ? '/dashboard/developer' : 
                        '/dashboard'} 
                  className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {userRole === 'admin' ? 'Admin Dashboard' : 
                   userRole === 'developer' ? 'Developer Dashboard' : 
                   'Dashboard'}
                </Link>
                {title !== 'Dashboard' && title !== 'Admin Dashboard' && title !== 'Developer Dashboard' && (
                  <>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-slate-900 dark:text-white font-medium">{title}</span>
                  </>
                )}
              </div>
            </div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {children}
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}

// Helper components for dark/light mode icons
function Sun(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function Moon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}