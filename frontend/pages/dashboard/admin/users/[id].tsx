'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  User,
  Mail,
  Phone,
  Building,
  Calendar,
  MapPin,
  Globe,
  Shield,
  Code,
  Briefcase,
  Edit,
  Trash2,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Activity,
  FileText,
  CreditCard,
  Folder,
  MessageSquare,
  Clock,
  Download,
  MoreVertical,
  Key,
  Bell,
  Lock,
  Settings
} from 'lucide-react';
import { motion } from 'framer-motion';
import Topbar from '../../../../components/Dashboard/Topbar';
import Sidebar from '../../../../components/Dashboard/Sidebar';

interface UserData {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'developer' | 'client';
  profile: {
    company?: string;
    phone?: string;
    position?: string;
    address?: string;
    city?: string;
    country?: string;
    website?: string;
    bio?: string;
    avatar?: string;
  };
  isActive: boolean;
  isVerified: boolean;
  createdAt: Date;
  lastLogin?: Date;
  lastActivity?: Date;
  preferences: {
    notifications: boolean;
    emailUpdates: boolean;
    darkMode: boolean;
    language: string;
  };
  stats: {
    projects: number;
    tasks: number;
    hours: number;
    revenue: number;
  };
  skills?: string[];
  experience?: string;
  portfolio?: string;
  paymentMethods?: Array<{
    type: string;
    last4?: string;
    expiry?: string;
    isDefault: boolean;
  }>;
}

export default function UserDetailPage() {
  const router = useRouter();
  const params = useParams();
  const userId = typeof params?.id === 'string' ? params.id : null;
  
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showActivityLog, setShowActivityLog] = useState(false);

  useEffect(() => {
    if (!userId) return;
    // Simulate fetching user data
    const fetchUser = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data based on role
      const mockUser: UserData = {
        _id: userId!,
        name: userId.includes('client') ? 'John Client' : 
               userId.includes('dev') ? 'Sarah Developer' : 'Admin User',
        email: userId.includes('client') ? 'client@example.com' : 
               userId.includes('dev') ? 'dev@example.com' : 'admin@example.com',
        role: userId.includes('client') ? 'client' : 
               userId.includes('dev') ? 'developer' : 'admin',
        profile: {
          company: userId.includes('client') ? 'Tech Corp Inc.' : 
                   userId.includes('dev') ? 'Freelance' : 'Ayonton Systems',
          phone: '+254 712 345 678',
          position: userId.includes('client') ? 'CTO' : 
                    userId.includes('dev') ? 'Senior Developer' : 'System Administrator',
          address: '123 Business Street',
          city: 'Nairobi',
          country: 'Kenya',
          website: 'https://example.com',
          bio: 'Passionate about technology and innovation.',
        },
        isActive: true,
        isVerified: true,
        createdAt: new Date('2024-01-15'),
        lastLogin: new Date(),
        lastActivity: new Date(),
        preferences: {
          notifications: true,
          emailUpdates: true,
          darkMode: false,
          language: 'en',
        },
        stats: {
          projects: userId.includes('client') ? 3 : 
                   userId.includes('dev') ? 8 : 12,
          tasks: userId.includes('client') ? 15 : 
                 userId.includes('dev') ? 42 : 0,
          hours: userId.includes('dev') ? 156 : 0,
          revenue: userId.includes('client') ? 25000 : 0,
        },
        skills: userId.includes('dev') ? [
          'React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS'
        ] : undefined,
        experience: userId.includes('dev') ? '5+ years' : undefined,
        portfolio: userId.includes('dev') ? 'https://github.com/sarahdev' : undefined,
        paymentMethods: userId.includes('client') ? [
          { type: 'card', last4: '4242', expiry: '12/25', isDefault: true },
          { type: 'mobile', last4: '7890', isDefault: false },
        ] : undefined,
      };
      
      setUser(mockUser);
      setLoading(false);
    };

    fetchUser();
  }, [userId]);

  const handleToggleStatus = async () => {
    if (!user) return;
    // Simulate API call
    setUser(prev => prev ? { ...prev, isActive: !prev.isActive } : null);
  };

  const handleDeleteUser = async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    router.push('/dashboard/admin/users');
  };

  const handleEditUser = () => {
    router.push(`/dashboard/admin/users/${userId}/edit`);
  };

  const handleResetPassword = async () => {
    if (confirm('Send password reset email to this user?')) {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Password reset email sent!');
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'developer': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'client': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return Shield;
      case 'developer': return Code;
      default: return Briefcase;
    }
  };


  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Invalid user ID</p>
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

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <div className="flex h-screen items-center justify-center">
          <div className="text-center">
            <User className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              User not found
            </h2>
            <button
              onClick={() => router.push('/dashboard/admin/users')}
              className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              Back to Users
            </button>
          </div>
        </div>
      </div>
    );
  }

  const RoleIcon = getRoleIcon(user.role);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title="User Details"
        subtitle={`Manage ${user.name}'s account`}
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push('/dashboard/admin/users')}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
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
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold">
                      {user.name.charAt(0)}
                    </div>
                    {user.isActive ? (
                      <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-4 border-white dark:border-slate-800"></div>
                    ) : (
                      <div className="absolute bottom-0 right-0 w-6 h-6 bg-red-500 rounded-full border-4 border-white dark:border-slate-800"></div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-3">
                      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                        {user.name}
                      </h1>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${getRoleColor(user.role)}`}>
                        <RoleIcon className="w-4 h-4 mr-2" />
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                      {user.isVerified && (
                        <span className="inline-flex items-center px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full text-sm">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Verified
                        </span>
                      )}
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mt-2 flex items-center">
                      <Mail className="w-4 h-4 mr-2" />
                      {user.email}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 mt-1 flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Member since {formatDate(user.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleResetPassword}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center"
                  >
                    <Key className="w-4 h-4 mr-2" />
                    Reset Password
                  </button>
                  <button
                    onClick={handleEditUser}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
                {['overview', 'activity', 'projects', 'billing', 'settings'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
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
              {/* Left Column - User Info */}
              <div className="lg:col-span-2 space-y-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                        <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Projects</div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white">
                          {user.stats.projects}
                        </div>
                      </div>
                      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                        <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Tasks</div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white">
                          {user.stats.tasks}
                        </div>
                      </div>
                      {user.role === 'developer' && (
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Hours</div>
                          <div className="text-2xl font-bold text-slate-900 dark:text-white">
                            {user.stats.hours}
                          </div>
                        </div>
                      )}
                      {user.role === 'client' && (
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Revenue</div>
                          <div className="text-2xl font-bold text-slate-900 dark:text-white">
                            ${user.stats.revenue.toLocaleString()}
                          </div>
                        </div>
                      )}
                      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                        <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Status</div>
                        <div className="flex items-center">
                          {user.isActive ? (
                            <>
                              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                              <span className="text-green-600 dark:text-green-400">Active</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-5 h-5 text-red-500 mr-2" />
                              <span className="text-red-600 dark:text-red-400">Inactive</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Profile Information */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                        Profile Information
                      </h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                            Contact Details
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-center text-slate-600 dark:text-slate-400">
                              <Phone className="w-4 h-4 mr-3" />
                              {user.profile.phone || 'Not provided'}
                            </div>
                            <div className="flex items-center text-slate-600 dark:text-slate-400">
                              <Globe className="w-4 h-4 mr-3" />
                              {user.profile.website || 'Not provided'}
                            </div>
                            <div className="flex items-center text-slate-600 dark:text-slate-400">
                              <MapPin className="w-4 h-4 mr-3" />
                              {user.profile.address ? `${user.profile.address}, ${user.profile.city}, ${user.profile.country}` : 'Not provided'}
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                            Professional Details
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-center text-slate-600 dark:text-slate-400">
                              <Building className="w-4 h-4 mr-3" />
                              {user.profile.company || 'Not provided'}
                            </div>
                            <div className="flex items-center text-slate-600 dark:text-slate-400">
                              <Briefcase className="w-4 h-4 mr-3" />
                              {user.profile.position || 'Not provided'}
                            </div>
                            {user.experience && (
                              <div className="flex items-center text-slate-600 dark:text-slate-400">
                                <Clock className="w-4 h-4 mr-3" />
                                {user.experience} experience
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      {user.profile.bio && (
                        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Bio
                          </h4>
                          <p className="text-slate-600 dark:text-slate-400">
                            {user.profile.bio}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Skills Section (for developers) */}
                    {user.skills && user.skills.length > 0 && (
                      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                          Skills & Expertise
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {user.skills.map((skill, index) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 rounded-full text-sm"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Recent Activity */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                          Recent Activity
                        </h3>
                        <button
                          onClick={() => setShowActivityLog(true)}
                          className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700"
                        >
                          View All
                        </button>
                      </div>
                      <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-start space-x-3">
                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                              <Activity className="w-4 h-4 text-slate-500" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-slate-900 dark:text-white">
                                {i === 1 && 'Logged into the system'}
                                {i === 2 && 'Updated project requirements'}
                                {i === 3 && 'Completed task: Dashboard redesign'}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                2 hours ago
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Other tabs content would go here */}
                {activeTab !== 'overview' && (
                  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                        {activeTab === 'activity' && <Activity className="w-8 h-8 text-slate-400" />}
                        {activeTab === 'projects' && <Folder className="w-8 h-8 text-slate-400" />}
                        {activeTab === 'billing' && <CreditCard className="w-8 h-8 text-slate-400" />}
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

              {/* Right Column - Actions & Status */}
              <div className="space-y-6">
                {/* Account Status */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Account Status
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Account Status</span>
                      <div className="flex items-center">
                        {user.isActive ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            <span className="text-green-600 dark:text-green-400">Active</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-red-500 mr-2" />
                            <span className="text-red-600 dark:text-red-400">Inactive</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Email Verified</span>
                      {user.isVerified ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Last Login</span>
                      <span className="text-slate-900 dark:text-white">
                        {user.lastLogin ? formatDate(user.lastLogin) : 'Never'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Member Since</span>
                      <span className="text-slate-900 dark:text-white">
                        {formatDate(user.createdAt)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                    <button
                      onClick={handleToggleStatus}
                      className={`w-full py-2.5 rounded-lg font-medium transition-colors ${
                        user.isActive
                          ? 'bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20'
                          : 'bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20'
                      }`}
                    >
                      {user.isActive ? 'Deactivate Account' : 'Activate Account'}
                    </button>
                  </div>
                </div>

                {/* Preferences */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Preferences
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Notifications</span>
                      {user.preferences.notifications ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Email Updates</span>
                      {user.preferences.emailUpdates ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Dark Mode</span>
                      {user.preferences.darkMode ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Language</span>
                      <span className="text-slate-900 dark:text-white">
                        {user.preferences.language.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button
                      onClick={handleEditUser}
                      className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <div className="flex items-center">
                        <Edit className="w-4 h-4 text-slate-400 mr-3" />
                        <span>Edit Profile</span>
                      </div>
                      <ArrowLeft className="w-4 h-4 text-slate-400 rotate-180" />
                    </button>
                    <button
                      onClick={handleResetPassword}
                      className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <div className="flex items-center">
                        <Key className="w-4 h-4 text-slate-400 mr-3" />
                        <span>Reset Password</span>
                      </div>
                      <ArrowLeft className="w-4 h-4 text-slate-400 rotate-180" />
                    </button>
                    <button
                      onClick={() => {/* Send message */}}
                      className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <div className="flex items-center">
                        <MessageSquare className="w-4 h-4 text-slate-400 mr-3" />
                        <span>Send Message</span>
                      </div>
                      <ArrowLeft className="w-4 h-4 text-slate-400 rotate-180" />
                    </button>
                    <button
                      onClick={() => {/* Export data */}}
                      className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <div className="flex items-center">
                        <Download className="w-4 h-4 text-slate-400 mr-3" />
                        <span>Export Data</span>
                      </div>
                      <ArrowLeft className="w-4 h-4 text-slate-400 rotate-180" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full"
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mr-4">
                <Trash2 className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Delete User Account
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  This action cannot be undone
                </p>
              </div>
            </div>
            <p className="text-slate-700 dark:text-slate-300 mb-6">
              Are you sure you want to delete {user.name}'s account? All their data,
              projects, and history will be permanently removed.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteUser}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Activity Log Modal */}
      {showActivityLog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Activity Log
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {user.name}'s recent activities
                </p>
              </div>
              <button
                onClick={() => setShowActivityLog(false)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-start space-x-3 p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <Activity className="w-4 h-4 text-primary-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-900 dark:text-white">
                      {i === 1 && 'Logged into the dashboard'}
                      {i === 2 && 'Updated profile information'}
                      {i === 3 && 'Created new project: E-commerce Platform'}
                      {i === 4 && 'Completed task: API Integration'}
                      {i === 5 && 'Downloaded invoice AYO-2024-001'}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {i === 1 && 'Today at 09:30 AM'}
                      {i === 2 && 'Yesterday at 14:15 PM'}
                      {i === 3 && '2 days ago at 11:00 AM'}
                      {i === 4 && '3 days ago at 16:45 PM'}
                      {i === 5 && '1 week ago at 10:20 AM'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}