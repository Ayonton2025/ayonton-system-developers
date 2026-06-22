'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  UserPlus,
  ArrowLeft,
  Mail,
  Send,
  Copy,
  Users,
  Shield,
  Code,
  Briefcase,
  CheckCircle,
  XCircle,
  AlertCircle,
  Key,
  Calendar,
  Phone,
  Building,
  Globe,
  FileText,
  Clock,
  DollarSign
} from 'lucide-react';
import { motion } from 'framer-motion';
import Topbar from '../../../../components/Dashboard/Topbar';
import Sidebar from '../../../../components/Dashboard/Sidebar';

interface InvitationData {
  email: string;
  role: 'client' | 'developer' | 'admin';
  name: string;
  company?: string;
  position?: string;
  phone?: string;
  sendInvitation: boolean;
  assignProjects?: string[];
  permissions?: string[];
  customMessage?: string;
}

interface ManualUserData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'client' | 'developer' | 'admin';
  phone: string;
  company: string;
  position: string;
  sendWelcomeEmail: boolean;
  requirePasswordChange: boolean;
  isActive: boolean;
}

export default function NewUserPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'invite' | 'manual'>('invite');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [invitationLink, setInvitationLink] = useState('');

  // Invitation form state
  const [invitationData, setInvitationData] = useState<InvitationData>({
    email: '',
    role: 'client',
    name: '',
    company: '',
    position: '',
    phone: '',
    sendInvitation: true,
    assignProjects: [],
    permissions: [],
    customMessage: '',
  });

  // Manual creation form state
  const [manualData, setManualData] = useState<ManualUserData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'client',
    phone: '',
    company: '',
    position: '',
    sendWelcomeEmail: true,
    requirePasswordChange: false,
    isActive: true,
  });

  // Available projects for assignment
  const availableProjects = [
    { id: '1', name: 'E-commerce Platform', client: 'Tech Corp' },
    { id: '2', name: 'Mobile Banking App', client: 'Finance Inc' },
    { id: '3', name: 'AI Chatbot System', client: 'Startup XYZ' },
    { id: '4', name: 'Patient Portal', client: 'Health Plus' },
  ];

  // Permission options
  const permissionOptions = [
    { id: 'view_projects', label: 'View Projects', description: 'Can view assigned projects' },
    { id: 'create_tasks', label: 'Create Tasks', description: 'Can create new tasks' },
    { id: 'manage_team', label: 'Manage Team', description: 'Can add/remove team members' },
    { id: 'view_reports', label: 'View Reports', description: 'Can access analytics and reports' },
    { id: 'edit_settings', label: 'Edit Settings', description: 'Can modify project settings' },
    { id: 'access_billing', label: 'Access Billing', description: 'Can view and manage billing' },
  ];

  const handleInvitationChange = (field: keyof InvitationData, value: any) => {
    setInvitationData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleManualChange = (field: keyof ManualUserData, value: any) => {
    setManualData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateInvitation = () => {
    if (!invitationData.email || !/\S+@\S+\.\S+/.test(invitationData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!invitationData.name.trim()) {
      setError('Please enter the recipient name');
      return false;
    }
    return true;
  };

  const validateManual = () => {
    if (!manualData.name.trim()) {
      setError('Please enter full name');
      return false;
    }
    if (!manualData.email || !/\S+@\S+\.\S+/.test(manualData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (manualData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }
    if (manualData.password !== manualData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    return true;
  };

  const handleSendInvitation = async () => {
    if (!validateInvitation()) return;
    
    setLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate mock invitation link
      const link = `https://ayonton.com/auth/accept-invite?token=inv_${Date.now()}&email=${encodeURIComponent(invitationData.email)}`;
      setInvitationLink(link);
      setSuccess(true);
      
      // Reset form after success
      setTimeout(() => {
        setInvitationData({
          email: '',
          role: 'client',
          name: '',
          company: '',
          position: '',
          phone: '',
          sendInvitation: true,
          assignProjects: [],
          permissions: [],
          customMessage: '',
        });
        setSuccess(false);
      }, 3000);
    } catch (err) {
      setError('Failed to send invitation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async () => {
    if (!validateManual()) return;
    
    setLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSuccess(true);
      
      // Reset form after success
      setTimeout(() => {
        setManualData({
          name: '',
          email: '',
          password: '',
          confirmPassword: '',
          role: 'client',
          phone: '',
          company: '',
          position: '',
          sendWelcomeEmail: true,
          requirePasswordChange: false,
          isActive: true,
        });
        setSuccess(false);
        router.push('/dashboard/admin/users');
      }, 2000);
    } catch (err) {
      setError('Failed to create user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyInvitationLink = () => {
    navigator.clipboard.writeText(invitationLink);
    alert('Invitation link copied to clipboard!');
  };

  const getRoleDescription = (role: string) => {
    switch (role) {
      case 'client': return 'Can manage projects, view invoices, and communicate with developers';
      case 'developer': return 'Can work on assigned projects, track time, and submit deliverables';
      case 'admin': return 'Full system access including user management and settings';
      default: return '';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return Shield;
      case 'developer': return Code;
      default: return Briefcase;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title="Add New User"
        subtitle="Invite or manually create a new user account"
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push('/dashboard/admin/users')}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Users
            </button>
          </div>
        }
      />
      
      <main className="lg:pl-64 pt-20">
        <div className="p-6">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary-600 to-accent-500 rounded-2xl mb-4">
                <UserPlus className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                Add New User
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                Choose between inviting a user or creating an account manually
              </p>
            </div>

            {/* Success Message */}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl"
              >
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                      {activeTab === 'invite' ? 'Invitation sent successfully!' : 'User created successfully!'}
                    </p>
                    {invitationLink && (
                      <div className="mt-2">
                        <p className="text-sm text-green-600 dark:text-green-400">
                          Invitation link:
                        </p>
                        <div className="flex items-center mt-1">
                          <code className="flex-1 bg-green-500/10 text-green-700 dark:text-green-300 px-3 py-2 rounded text-sm break-all">
                            {invitationLink}
                          </code>
                          <button
                            onClick={copyInvitationLink}
                            className="ml-2 p-2 bg-green-500 text-white rounded hover:bg-green-600"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl"
              >
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
              </motion.div>
            )}

            {/* Tab Selection */}
            <div className="mb-6">
              <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
                <button
                  onClick={() => setActiveTab('invite')}
                  className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center ${
                    activeTab === 'invite'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Invitation
                </button>
                <button
                  onClick={() => setActiveTab('manual')}
                  className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center ${
                    activeTab === 'manual'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Create Manually
                </button>
              </div>
            </div>

            {/* Invitation Form */}
            {activeTab === 'invite' && (
              <motion.div
                key="invite"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                  Send Invitation
                </h2>
                
                <div className="space-y-6">
                  {/* Basic Information */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="email"
                          value={invitationData.email}
                          onChange={(e) => handleInvitationChange('email', e.target.value)}
                          placeholder="recipient@example.com"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          value={invitationData.name}
                          onChange={(e) => handleInvitationChange('name', e.target.value)}
                          placeholder="John Doe"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Role Selection */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                      Select Role *
                    </label>
                    <div className="grid md:grid-cols-3 gap-4">
                      {(['client', 'developer', 'admin'] as const).map((role) => {
                        const Icon = getRoleIcon(role);
                        return (
                          <div
                            key={role}
                            onClick={() => handleInvitationChange('role', role)}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                              invitationData.role === role
                                ? 'border-primary-500 bg-primary-500/5'
                                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          >
                            <div className="flex flex-col items-center text-center">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                                invitationData.role === role
                                  ? 'bg-primary-500 text-white'
                                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                              }`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <h3 className="font-semibold text-slate-900 dark:text-white mb-1 capitalize">
                                {role}
                              </h3>
                              <p className="text-xs text-slate-600 dark:text-slate-400">
                                {getRoleDescription(role)}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Company
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          value={invitationData.company}
                          onChange={(e) => handleInvitationChange('company', e.target.value)}
                          placeholder="Company name"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Position
                      </label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          value={invitationData.position}
                          onChange={(e) => handleInvitationChange('position', e.target.value)}
                          placeholder="Job title"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="tel"
                        value={invitationData.phone}
                        onChange={(e) => handleInvitationChange('phone', e.target.value)}
                        placeholder="+254 712 345 678"
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Project Assignment (for developers/clients) */}
                  {invitationData.role !== 'admin' && (
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                        Assign to Projects
                      </label>
                      <div className="grid md:grid-cols-2 gap-3">
                        {availableProjects.map((project) => (
                          <label key={project.id} className="flex items-center space-x-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={invitationData.assignProjects?.includes(project.id) || false}
                              onChange={(e) => {
                                const current = invitationData.assignProjects || [];
                                const newValue = e.target.checked
                                  ? [...current, project.id]
                                  : current.filter(id => id !== project.id);
                                handleInvitationChange('assignProjects', newValue);
                              }}
                              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                            />
                            <div>
                              <span className="text-sm text-slate-900 dark:text-white">
                                {project.name}
                              </span>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                Client: {project.client}
                              </p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Permissions (for admins/developers) */}
                  {invitationData.role !== 'client' && (
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                        Permissions
                      </label>
                      <div className="grid md:grid-cols-2 gap-3">
                        {permissionOptions.map((permission) => (
                          <label key={permission.id} className="flex items-start space-x-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={invitationData.permissions?.includes(permission.id) || false}
                              onChange={(e) => {
                                const current = invitationData.permissions || [];
                                const newValue = e.target.checked
                                  ? [...current, permission.id]
                                  : current.filter(id => id !== permission.id);
                                handleInvitationChange('permissions', newValue);
                              }}
                              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500 mt-1"
                            />
                            <div>
                              <span className="text-sm font-medium text-slate-900 dark:text-white">
                                {permission.label}
                              </span>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {permission.description}
                              </p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Custom Message */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Custom Invitation Message
                    </label>
                    <textarea
                      value={invitationData.customMessage}
                      onChange={(e) => handleInvitationChange('customMessage', e.target.value)}
                      rows={3}
                      placeholder="Add a personal message to the invitation..."
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                    />
                  </div>

                  {/* Options */}
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={invitationData.sendInvitation}
                        onChange={(e) => handleInvitationChange('sendInvitation', e.target.checked)}
                        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Send invitation email immediately
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                    <button
                      onClick={handleSendInvitation}
                      disabled={loading}
                      className="w-full py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-3"></div>
                          Sending Invitation...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send Invitation
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Manual Creation Form */}
            {activeTab === 'manual' && (
              <motion.div
                key="manual"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
              >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                  Create User Account
                </h2>
                
                <div className="space-y-6">
                  {/* Basic Information */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={manualData.name}
                        onChange={(e) => handleManualChange('name', e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={manualData.email}
                        onChange={(e) => handleManualChange('email', e.target.value)}
                        placeholder="user@example.com"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  {/* Passwords */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Password *
                      </label>
                      <input
                        type="password"
                        value={manualData.password}
                        onChange={(e) => handleManualChange('password', e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      />
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Minimum 8 characters
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Confirm Password *
                      </label>
                      <input
                        type="password"
                        value={manualData.confirmPassword}
                        onChange={(e) => handleManualChange('confirmPassword', e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  {/* Role Selection */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                      Select Role *
                    </label>
                    <div className="grid md:grid-cols-3 gap-4">
                      {(['client', 'developer', 'admin'] as const).map((role) => {
                        const Icon = getRoleIcon(role);
                        return (
                          <div
                            key={role}
                            onClick={() => handleManualChange('role', role)}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                              manualData.role === role
                                ? 'border-primary-500 bg-primary-500/5'
                                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          >
                            <div className="flex flex-col items-center text-center">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                                manualData.role === role
                                  ? 'bg-primary-500 text-white'
                                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                              }`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <h3 className="font-semibold text-slate-900 dark:text-white mb-1 capitalize">
                                {role}
                              </h3>
                              <p className="text-xs text-slate-600 dark:text-slate-400">
                                {getRoleDescription(role)}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={manualData.phone}
                        onChange={(e) => handleManualChange('phone', e.target.value)}
                        placeholder="+254 712 345 678"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        value={manualData.company}
                        onChange={(e) => handleManualChange('company', e.target.value)}
                        placeholder="Company name"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Position */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Position
                    </label>
                    <input
                      type="text"
                      value={manualData.position}
                      onChange={(e) => handleManualChange('position', e.target.value)}
                      placeholder="Job title"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  {/* Options */}
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={manualData.sendWelcomeEmail}
                        onChange={(e) => handleManualChange('sendWelcomeEmail', e.target.checked)}
                        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Send welcome email with login instructions
                      </span>
                    </label>
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={manualData.requirePasswordChange}
                        onChange={(e) => handleManualChange('requirePasswordChange', e.target.checked)}
                        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Require password change on first login
                      </span>
                    </label>
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={manualData.isActive}
                        onChange={(e) => handleManualChange('isActive', e.target.checked)}
                        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Activate account immediately
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                    <button
                      onClick={handleCreateUser}
                      disabled={loading}
                      className="w-full py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-3"></div>
                          Creating User...
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-5 h-5 mr-2" />
                          Create User Account
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Help Text */}
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Need help? Check our{' '}
                <a href="/help/user-management" className="text-primary-600 dark:text-primary-400 hover:underline">
                  user management guide
                </a>
              </p>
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