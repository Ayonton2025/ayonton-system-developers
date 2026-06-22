// frontend/pages/dashboard/settings/index.tsx

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Globe,
  Moon,
  Sun,
  Save,
  Upload,
  Download,
  Key,
  Smartphone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  X,
  Plus,
  Trash2,
  Edit,
  Copy,
  RefreshCw,
  QrCode,
  Code,
  Database,
  Server,
  Network,
  Cpu,
  HardDrive,
  Wifi,
  Zap,
  Shield as ShieldIcon,
  Users,
  FileText,
  Calendar,
  MessageSquare,
  HelpCircle,
  Info,
  ChevronRight,
  ChevronDown,
  Settings as SettingsIcon,
  Home,
  Briefcase,
  DollarSign,
  PieChart,
  Filter,
  Search,
  Grid,
  List,
  Sidebar,
  Menu,
  LogOut,
  UserPlus,
  UserMinus,
  UserCheck,
  UserX
} from 'lucide-react';
import { useAuth } from '../../../utils/hooks/useAuth';

interface NotificationSettings {
  email: {
    projectUpdates: boolean;
    paymentReminders: boolean;
    securityAlerts: boolean;
    weeklyReports: boolean;
  };
  push: {
    newMessages: boolean;
    taskAssignments: boolean;
    milestoneUpdates: boolean;
    systemAlerts: boolean;
  };
  frequency: 'realtime' | 'daily' | 'weekly';
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  loginAlerts: boolean;
  deviceManagement: boolean;
  passwordExpiry: number;
}

interface BillingSettings {
  plan: 'basic' | 'professional' | 'enterprise';
  autoRenew: boolean;
  paymentMethod: {
    type: 'card' | 'paypal' | 'bank';
    lastFour?: string;
    expiry?: string;
  };
  billingEmail: string;
  invoices: {
    autoSend: boolean;
    includeDetails: boolean;
  };
}

export default function SettingsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security' | 'billing' | 'team' | 'api'>('profile');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Profile Settings
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    company: '',
    role: user?.role || 'client',
    bio: '',
    avatar: '',
    timezone: 'UTC',
    language: 'en',
  });

  // Notification Settings
  const [notifications, setNotifications] = useState<NotificationSettings>({
    email: {
      projectUpdates: false,
      paymentReminders: false,
      securityAlerts: false,
      weeklyReports: false,
    },
    push: {
      newMessages: false,
      taskAssignments: false,
      milestoneUpdates: false,
      systemAlerts: false,
    },
    frequency: 'daily',
  });

  // Security Settings
  const [security, setSecurity] = useState<SecuritySettings>({
    twoFactorAuth: false,
    sessionTimeout: 60,
    loginAlerts: true,
    deviceManagement: true,
    passwordExpiry: 90,
  });

  // Billing Settings
  const [billing, setBilling] = useState<BillingSettings>({
    plan: 'basic',
    autoRenew: false,
    paymentMethod: {
      type: 'card',
    },
    billingEmail: user?.email || '',
    invoices: {
      autoSend: false,
      includeDetails: false,
    },
  });

  // Team Members
  const [teamMembers, setTeamMembers] = useState([]);

  // API Keys
  const [apiKeys, setApiKeys] = useState([]);

  const [showNewKeyModal, setShowNewKeyModal] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSaveSettings = () => {
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => setSaved(false), 3000);
    }, 1000);
  };

  const handleAddTeamMember = () => {
    const newMember = {
      id: `team-${Date.now()}`,
      name: 'New Member',
      email: 'new@example.com',
      role: 'Viewer',
      status: 'pending',
      avatar: 'NM',
    };
    setTeamMembers([...teamMembers, newMember]);
  };

  const handleRemoveTeamMember = (id: string) => {
    setTeamMembers(teamMembers.filter(member => member.id !== id));
  };

  const handleGenerateApiKey = () => {
    if (!newKeyName.trim()) return;

    const newKey = {
      id: `key-${Date.now()}`,
      name: newKeyName,
      key: `sk_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      created: new Date().toISOString().split('T')[0],
      lastUsed: 'Never',
      status: 'active',
    };

    setApiKeys([newKey, ...apiKeys]);
    setNewKeyName('');
    setShowNewKeyModal(false);
  };

  const handleRevokeApiKey = (id: string) => {
    setApiKeys(apiKeys.map(key => 
      key.id === id ? { ...key, status: 'revoked' } : key
    ));
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User, description: 'Personal information and preferences' },
    { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Notification preferences and alerts' },
    { id: 'security', label: 'Security', icon: Shield, description: 'Security settings and authentication' },
    { id: 'billing', label: 'Billing', icon: CreditCard, description: 'Billing information and plans' },
    { id: 'team', label: 'Team', icon: Users, description: 'Team members and permissions' },
    { id: 'api', label: 'API', icon: Key, description: 'API keys and webhooks' },
  ];

  return (
    <>
      <Head>
        <title>Settings | Dashboard</title>
        <meta name="description" content="Manage your account settings and preferences" />
      </Head>

      <DashboardLayout
        title="Settings"
        subtitle="Manage your account preferences and configurations"
        actions={
          <button
            onClick={handleSaveSettings}
            disabled={saving}
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {saving ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </button>
        }
      >
        {/* Success Message */}
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50"
          >
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 shadow-lg">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mr-3" />
                <div>
                  <div className="font-semibold text-green-800 dark:text-green-300">Settings Saved</div>
                  <div className="text-sm text-green-700 dark:text-green-400">Your changes have been saved successfully</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* New API Key Modal */}
        {showNewKeyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Generate New API Key</h3>
                <button
                  onClick={() => setShowNewKeyModal(false)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Key Name
                  </label>
                  <input
                    type="text"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="e.g., Production Server"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Permissions
                  </label>
                  <div className="space-y-2">
                    {['Read only', 'Read & Write', 'Full access'].map((permission) => (
                      <label key={permission} className="flex items-center">
                        <input
                          type="radio"
                          name="permissions"
                          value={permission}
                          className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                          defaultChecked={permission === 'Read only'}
                        />
                        <span className="ml-3 text-sm text-slate-700 dark:text-slate-300">{permission}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-8">
                <button
                  onClick={() => setShowNewKeyModal(false)}
                  className="px-6 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleGenerateApiKey}
                  className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Generate Key
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const TabIcon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-500/20 text-primary-600 dark:text-primary-400'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <TabIcon className="w-5 h-5 mr-3" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>

              {/* Quick Stats */}
              <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
                <div className="text-sm text-slate-600 dark:text-slate-400 mb-3">Account Status</div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Plan</span>
                    <span className="font-medium text-primary-600 dark:text-primary-400 capitalize">{billing.plan}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Team Members</span>
                    <span className="font-medium">{teamMembers.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">API Keys</span>
                    <span className="font-medium">{apiKeys.filter(k => k.status === 'active').length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">2FA</span>
                    <span className={`font-medium ${security.twoFactorAuth ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {security.twoFactorAuth ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Basic Information */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Basic Information</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        value={profile.company}
                        onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Bio
                    </label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      rows={4}
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </div>

                {/* Preferences */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Preferences</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Timezone
                      </label>
                      <select
                        value={profile.timezone}
                        onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="UTC">UTC</option>
                        <option value="America/New_York">Eastern Time</option>
                        <option value="America/Chicago">Central Time</option>
                        <option value="America/Denver">Mountain Time</option>
                        <option value="America/Los_Angeles">Pacific Time</option>
                        <option value="Europe/London">London</option>
                        <option value="Europe/Paris">Paris</option>
                        <option value="Asia/Tokyo">Tokyo</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Language
                      </label>
                      <select
                        value={profile.language}
                        onChange={(e) => setProfile({ ...profile, language: e.target.value })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                        <option value="zh">Chinese</option>
                        <option value="ja">Japanese</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Theme
                    </label>
                    <div className="flex space-x-4">
                      <button className="flex-1 p-4 border border-slate-300 dark:border-slate-700 rounded-xl hover:border-slate-400 dark:hover:border-slate-600 transition-colors text-center">
                        <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
                        <div className="font-medium">Light</div>
                      </button>
                      <button className="flex-1 p-4 border border-slate-300 dark:border-slate-700 rounded-xl hover:border-slate-400 dark:hover:border-slate-600 transition-colors text-center">
                        <Moon className="w-6 h-6 mx-auto mb-2 text-blue-500" />
                        <div className="font-medium">Dark</div>
                      </button>
                      <button className="flex-1 p-4 border border-primary-500 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-center">
                        <Sun className="w-6 h-6 mx-auto mb-2 text-primary-600 dark:text-primary-400" />
                        <div className="font-medium text-primary-600 dark:text-primary-400">System</div>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Avatar Upload */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Profile Picture</h3>
                  
                  <div className="flex items-center space-x-8">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                      <span className="text-4xl font-bold text-white">{profile.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-600 dark:text-slate-400 mb-4">
                        Upload a new profile picture. JPG, PNG or GIF, max 2MB.
                      </p>
                      <div className="flex space-x-3">
                        <button className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                          <Upload className="w-4 h-4 inline mr-2" />
                          Upload New
                        </button>
                        <button className="px-6 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Email Notifications */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Email Notifications</h3>
                  
                  <div className="space-y-4">
                    {Object.entries(notifications.email).map(([key, value]) => (
                      <label key={key} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div>
                          <div className="font-medium text-slate-900 dark:text-white capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">
                            Receive email notifications for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={(e) => setNotifications({
                            ...notifications,
                            email: { ...notifications.email, [key]: e.target.checked }
                          })}
                          className="w-6 h-6 text-primary-600 rounded focus:ring-primary-500"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Push Notifications */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Push Notifications</h3>
                  
                  <div className="space-y-4">
                    {Object.entries(notifications.push).map(([key, value]) => (
                      <label key={key} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div>
                          <div className="font-medium text-slate-900 dark:text-white capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">
                            Receive push notifications for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={(e) => setNotifications({
                            ...notifications,
                            push: { ...notifications.push, [key]: e.target.checked }
                          })}
                          className="w-6 h-6 text-primary-600 rounded focus:ring-primary-500"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Notification Frequency */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Notification Frequency</h3>
                  
                  <div className="space-y-4">
                    {[
                      { id: 'realtime', label: 'Real-time', description: 'Receive notifications immediately' },
                      { id: 'daily', label: 'Daily Digest', description: 'Receive a daily summary' },
                      { id: 'weekly', label: 'Weekly Summary', description: 'Receive a weekly summary' },
                    ].map((option) => (
                      <label key={option.id} className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
                        <input
                          type="radio"
                          name="frequency"
                          value={option.id}
                          checked={notifications.frequency === option.id}
                          onChange={(e) => setNotifications({ ...notifications, frequency: e.target.value as any })}
                          className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                        />
                        <div className="ml-4">
                          <div className="font-medium text-slate-900 dark:text-white">{option.label}</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">{option.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Password Change */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Change Password</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                        <button
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <button className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                      Update Password
                    </button>
                  </div>
                </div>

                {/* Two-Factor Authentication */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Two-Factor Authentication</h3>
                      <p className="text-slate-600 dark:text-slate-400 mt-1">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={security.twoFactorAuth}
                        onChange={(e) => setSecurity({ ...security, twoFactorAuth: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  {security.twoFactorAuth && (
                    <div className="mt-6 p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700">
                      <div className="flex items-center justify-center mb-6">
                        <div className="p-4 bg-white rounded-xl">
                          <QrCode className="w-32 h-32 text-slate-900" />
                        </div>
                      </div>
                      <p className="text-center text-slate-600 dark:text-slate-400 mb-4">
                        Scan this QR code with your authenticator app
                      </p>
                      <div className="text-center">
                        <div className="font-mono text-sm bg-slate-100 dark:bg-slate-800 p-3 rounded-lg inline-block">
                          JBSWY3DPEHPK3PXP
                        </div>
                        <button className="mt-4 flex items-center justify-center mx-auto text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                          <Copy className="w-4 h-4 mr-2" />
                          Copy Backup Code
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Session Settings */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Session Settings</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Session Timeout (minutes)
                      </label>
                      <input
                        type="range"
                        min="5"
                        max="240"
                        value={security.sessionTimeout}
                        onChange={(e) => setSecurity({ ...security, sessionTimeout: parseInt(e.target.value) })}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400 mt-2">
                        <span>5 min</span>
                        <span>{security.sessionTimeout} min</span>
                        <span>240 min</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Password Expiry (days)
                      </label>
                      <select
                        value={security.passwordExpiry}
                        onChange={(e) => setSecurity({ ...security, passwordExpiry: parseInt(e.target.value) })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="30">30 days</option>
                        <option value="60">60 days</option>
                        <option value="90">90 days</option>
                        <option value="180">180 days</option>
                        <option value="365">1 year</option>
                      </select>
                    </div>

                    <div className="space-y-4">
                      <label className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-slate-900 dark:text-white">Login Alerts</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Get notified of new sign-ins</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={security.loginAlerts}
                          onChange={(e) => setSecurity({ ...security, loginAlerts: e.target.checked })}
                          className="w-6 h-6 text-primary-600 rounded focus:ring-primary-500"
                        />
                      </label>

                      <label className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-slate-900 dark:text-white">Device Management</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Manage active devices and sessions</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={security.deviceManagement}
                          onChange={(e) => setSecurity({ ...security, deviceManagement: e.target.checked })}
                          className="w-6 h-6 text-primary-600 rounded focus:ring-primary-500"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Billing Settings */}
            {activeTab === 'billing' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Current Plan */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Current Plan</h3>
                      <p className="text-slate-600 dark:text-slate-400 mt-1">
                        Professional Plan • $129/month
                      </p>
                    </div>
                    <button className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                      Upgrade Plan
                    </button>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    {[
                      { feature: 'Active Projects', value: '10', limit: 'Unlimited' },
                      { feature: 'Team Members', value: '5', limit: '20' },
                      { feature: 'Storage', value: '50GB', limit: '100GB' },
                      { feature: 'API Calls', value: '10K', limit: '50K' },
                      { feature: 'Support', value: 'Priority', limit: '24/7' },
                      { feature: 'Custom Domains', value: '3', limit: '10' },
                    ].map((item, index) => (
                      <div key={index} className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                        <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">{item.feature}</div>
                        <div className="flex items-baseline">
                          <div className="text-2xl font-bold text-slate-900 dark:text-white">{item.value}</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400 ml-2">/ {item.limit}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center">
                    <input
                      type="checkbox"
                      id="autoRenew"
                      checked={billing.autoRenew}
                      onChange={(e) => setBilling({ ...billing, autoRenew: e.target.checked })}
                      className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                    />
                    <label htmlFor="autoRenew" className="ml-3 text-sm text-slate-700 dark:text-slate-300">
                      Auto-renew subscription
                    </label>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Payment Method</h3>
                  
                  <div className="space-y-4">
                    <div className="p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 mr-4">
                            <CreditCard className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">
                              Visa ending in {billing.paymentMethod.lastFour}
                            </div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">
                              Expires {billing.paymentMethod.expiry}
                            </div>
                          </div>
                        </div>
                        <button className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                          Edit
                        </button>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        { type: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                        { type: 'paypal', label: 'PayPal', icon: CreditCard },
                        { type: 'bank', label: 'Bank Transfer', icon: CreditCard },
                      ].map((method) => {
                        const MethodIcon = method.icon;
                        return (
                          <button
                            key={method.type}
                            className={`p-4 rounded-xl border transition-all duration-300 ${
                              billing.paymentMethod.type === method.type
                                ? 'border-primary-500 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20'
                                : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                            }`}
                            onClick={() => setBilling({
                              ...billing,
                              paymentMethod: { ...billing.paymentMethod, type: method.type as any }
                            })}
                          >
                            <div className="flex items-center">
                              <MethodIcon className={`w-5 h-5 mr-3 ${
                                billing.paymentMethod.type === method.type
                                  ? 'text-primary-600 dark:text-primary-400'
                                  : 'text-slate-600 dark:text-slate-400'
                              }`} />
                              <span className={`font-medium ${
                                billing.paymentMethod.type === method.type
                                  ? 'text-primary-600 dark:text-primary-400'
                                  : 'text-slate-700 dark:text-slate-300'
                              }`}>
                                {method.label}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Billing History */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Billing History</h3>
                    <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                      View All <ChevronRight className="w-4 h-4 inline ml-1" />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-700">
                          <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Date</th>
                          <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Description</th>
                          <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Amount</th>
                          <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Status</th>
                          <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Invoice</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { date: '2024-05-01', description: 'Professional Plan', amount: 129.00, status: 'Paid' },
                          { date: '2024-04-01', description: 'Professional Plan', amount: 129.00, status: 'Paid' },
                          { date: '2024-03-01', description: 'Professional Plan', amount: 129.00, status: 'Paid' },
                          { date: '2024-02-01', description: 'Professional Plan', amount: 129.00, status: 'Paid' },
                        ].map((invoice, index) => (
                          <tr key={index} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            <td className="py-4 px-4">{invoice.date}</td>
                            <td className="py-4 px-4">{invoice.description}</td>
                            <td className="py-4 px-4 font-semibold">${invoice.amount}</td>
                            <td className="py-4 px-4">
                              <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-600 dark:text-green-400">
                                {invoice.status}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                                Download
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Team Settings */}
            {activeTab === 'team' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Team Management */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Team Members</h3>
                      <p className="text-slate-600 dark:text-slate-400 mt-1">
                        {teamMembers.length} members • Manage team permissions
                      </p>
                    </div>
                    <button
                      onClick={handleAddTeamMember}
                      className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Add Member
                    </button>
                  </div>

                  <div className="space-y-4">
                    {teamMembers.map((member) => (
                      <div key={member.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                            <span className="font-bold text-white text-lg">{member.avatar}</span>
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">{member.name}</div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">{member.email}</div>
                            <div className="flex items-center mt-1">
                              <span className="px-2 py-1 rounded text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 mr-2">
                                {member.role}
                              </span>
                              <span className={`px-2 py-1 rounded text-xs ${
                                member.status === 'active' 
                                  ? 'bg-green-500/20 text-green-600 dark:text-green-400'
                                  : 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400'
                              }`}>
                                {member.status}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Edit">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Resend Invite">
                            <RefreshCw className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleRemoveTeamMember(member.id)}
                            className="p-2 hover:bg-red-100 dark:hover:bg-red-500/10 rounded-lg transition-colors text-red-600 dark:text-red-400"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Permission Levels */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Permission Levels</h3>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    {[
                      {
                        role: 'Admin',
                        description: 'Full access to all features and settings',
                        permissions: ['All permissions', 'Manage team', 'Billing access', 'Project management'],
                        color: 'from-purple-500 to-pink-500'
                      },
                      {
                        role: 'Developer',
                        description: 'Access to project development features',
                        permissions: ['Project access', 'Code management', 'Task assignment', 'File upload'],
                        color: 'from-blue-500 to-cyan-500'
                      },
                      {
                        role: 'Viewer',
                        description: 'Read-only access to projects',
                        permissions: ['View projects', 'Read-only access', 'Comment access', 'No edits'],
                        color: 'from-green-500 to-emerald-500'
                      }
                    ].map((role, index) => (
                      <div key={index} className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${role.color} flex items-center justify-center mb-4`}>
                          {role.role === 'Admin' ? <UserCheck className="w-6 h-6 text-white" /> :
                           role.role === 'Developer' ? <Code className="w-6 h-6 text-white" /> :
                           <Eye className="w-6 h-6 text-white" />}
                        </div>
                        <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{role.role}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{role.description}</p>
                        <div className="space-y-2">
                          {role.permissions.map((permission, pIndex) => (
                            <div key={pIndex} className="flex items-center text-sm">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              <span>{permission}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* API Settings */}
            {activeTab === 'api' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* API Keys Management */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">API Keys</h3>
                      <p className="text-slate-600 dark:text-slate-400 mt-1">
                        Manage your API keys for programmatic access
                      </p>
                    </div>
                    <button
                      onClick={() => setShowNewKeyModal(true)}
                      className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Generate New Key
                    </button>
                  </div>

                  <div className="space-y-4">
                    {apiKeys.map((apiKey) => (
                      <div key={apiKey.id} className="p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <Key className="w-5 h-5 text-slate-400 mr-3" />
                              <div className="font-semibold text-slate-900 dark:text-white">{apiKey.name}</div>
                              <span className={`ml-3 px-2 py-1 rounded text-xs ${
                                apiKey.status === 'active' 
                                  ? 'bg-green-500/20 text-green-600 dark:text-green-400'
                                  : 'bg-red-500/20 text-red-600 dark:text-red-400'
                              }`}>
                                {apiKey.status}
                              </span>
                            </div>
                            <div className="font-mono text-sm bg-white dark:bg-slate-800 p-3 rounded-lg mb-3">
                              {apiKey.key}
                            </div>
                            <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                              <span className="mr-4">Created: {apiKey.created}</span>
                              <span>Last used: {apiKey.lastUsed}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <button 
                              onClick={() => navigator.clipboard.writeText(apiKey.key)}
                              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              title="Copy"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleRevokeApiKey(apiKey.id)}
                              className="p-2 hover:bg-red-100 dark:hover:bg-red-500/10 rounded-lg transition-colors text-red-600 dark:text-red-400"
                              title="Revoke"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* API Documentation */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">API Documentation</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                      <div className="flex items-center mb-4">
                        <div className="p-3 rounded-xl bg-blue-500/20 mr-4">
                          <Server className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">Base URL</h4>
                          <div className="text-sm text-slate-600 dark:text-slate-400">All API endpoints</div>
                        </div>
                      </div>
                      <div className="font-mono text-sm bg-white dark:bg-slate-800 p-3 rounded-lg">
                        https://api.ayonton.com/v1
                      </div>
                    </div>

                    <div className="p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                      <div className="flex items-center mb-4">
                        <div className="p-3 rounded-xl bg-green-500/20 mr-4">
                          <ShieldIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">Authentication</h4>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Bearer token required</div>
                        </div>
                      </div>
                      <div className="font-mono text-sm bg-white dark:bg-slate-800 p-3 rounded-lg">
                        Authorization: Bearer {'{API_KEY}'}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                      <FileText className="w-4 h-4 inline mr-2" />
                      View Full Documentation
                    </button>
                  </div>
                </div>

                {/* Webhook Configuration */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Webhook Configuration</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Webhook URL
                      </label>
                      <input
                        type="url"
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="https://your-server.com/webhook"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Secret Key
                      </label>
                      <div className="flex">
                        <input
                          type="text"
                          className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-l-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          value="whsec_********************"
                          readOnly
                        />
                        <button className="px-4 bg-slate-100 dark:bg-slate-700 border border-l-0 border-slate-300 dark:border-slate-700 rounded-r-lg text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Events to Receive
                      </label>
                      <div className="space-y-2">
                        {[
                          'project.created',
                          'project.updated',
                          'payment.received',
                          'invoice.paid',
                          'task.completed',
                          'milestone.reached'
                        ].map((event) => (
                          <label key={event} className="flex items-center">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                            />
                            <span className="ml-3 text-sm text-slate-700 dark:text-slate-300">{event}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                      Save Webhook Settings
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}