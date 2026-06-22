'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  FolderKanban, 
  CreditCard, 
  BarChart3,
  Settings,
  FileText,
  MessageSquare,
  Calendar,
  Folder,
  Bell,
  HelpCircle,
  LogOut,
  Code,
  Clock,
  CheckSquare,
  TrendingUp,
  Server,
  Shield,
  Building,
  Wallet,
  PieChart,
  Activity,
  Mail,
  Database,
  Cloud,
  Cpu
} from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  role: string;
}

const Sidebar = ({ role }: SidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const adminNavItems = [
    { name: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
    { name: 'Users', href: '/dashboard/admin/users', icon: Users },
    { name: 'Projects', href: '/dashboard/admin/projects', icon: FolderKanban },
    { name: 'Payments', href: '/dashboard/admin/payments', icon: CreditCard },
    { name: 'Invoices', href: '/dashboard/invoices', icon: FileText },
    { name: 'Services', href: '/dashboard/admin/services', icon: Server },
    { name: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
    { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
    { name: 'Calendar', href: '/dashboard/calendar', icon: Calendar },
    { name: 'Files', href: '/dashboard/files', icon: Folder },
    { name: 'System Health', href: '/dashboard/admin/health', icon: Activity },
    { name: 'Settings', href: '/dashboard/admin/settings', icon: Settings },
  ];

  const developerNavItems = [
    { name: 'My Dashboard', href: '/dashboard/developer', icon: LayoutDashboard },
    { name: 'My Projects', href: '/dashboard/developer/projects', icon: FolderKanban },
    { name: 'Tasks', href: '/dashboard/developer/tasks', icon: CheckSquare },
    { name: 'Time Tracker', href: '/dashboard/developer/time', icon: Clock },
    { name: 'Reports', href: '/dashboard/developer/reports', icon: TrendingUp },
    { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
    { name: 'Calendar', href: '/dashboard/calendar', icon: Calendar },
    { name: 'Files', href: '/dashboard/files', icon: Folder },
    { name: 'Documentation', href: '/dashboard/developer/docs', icon: FileText },
    { name: 'Settings', href: '/dashboard/developer/settings', icon: Settings },
  ];

  const clientNavItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Projects', href: '/dashboard/projects', icon: FolderKanban },
    { name: 'Invoices', href: '/dashboard/invoices', icon: FileText },
    { name: 'Payments', href: '/dashboard/payments', icon: CreditCard },
    { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
    { name: 'Calendar', href: '/dashboard/calendar', icon: Calendar },
    { name: 'Files', href: '/dashboard/files', icon: Folder },
    { name: 'Support', href: '/dashboard/support', icon: HelpCircle },
  ];

  const getNavItems = () => {
    switch (role) {
      case 'admin': return adminNavItems;
      case 'developer': return developerNavItems;
      default: return clientNavItems;
    }
  };

  const navItems = getNavItems();

  const handleLogout = () => {
    localStorage.clear();
    router.push('/auth/login');
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden ${isCollapsed ? 'hidden' : 'block'}`}
        onClick={() => setIsCollapsed(true)}
      />

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isCollapsed ? -300 : 0 }}
        transition={{ type: 'spring', damping: 25 }}
        className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 z-50 shadow-xl"
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-accent-500 rounded-lg flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Ayonton
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {role === 'admin' ? 'Admin Panel' : role === 'developer' ? 'Developer Workspace' : 'Client Portal'}
              </p>
            </div>
          </Link>
        </div>

        {/* User Profile */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="font-bold text-white">
                {localStorage.getItem('userName')?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-900 dark:text-white truncate">
                {localStorage.getItem('userName') || 'User'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                {role} • Online
              </p>
            </div>
            <button
              onClick={() => setIsCollapsed(true)}
              className="lg:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
            >
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-200px)]">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-gradient-to-r from-primary-500/10 to-accent-500/10 text-primary-600 dark:text-primary-400 border-l-4 border-primary-500' 
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }
                `}
                onClick={() => setIsCollapsed(true)}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-primary-500' : ''}`} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 dark:border-slate-700">
          <div className="space-y-2">
            <button className="flex items-center space-x-3 w-full px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
              <HelpCircle className="w-5 h-5" />
              <span className="font-medium">Help & Support</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 w-full px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsCollapsed(false)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-white dark:bg-slate-800 rounded-lg shadow-lg"
      >
        <svg className="w-6 h-6 text-slate-700 dark:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </>
  );
};

export default Sidebar;