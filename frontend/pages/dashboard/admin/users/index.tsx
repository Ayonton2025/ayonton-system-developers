'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Download,
  Plus,
  MoreVertical,
  Shield,
  Code,
  Briefcase,
  CheckCircle,
  XCircle,
  TrendingUp,
  UserCheck,
  Mail,
  Calendar,
  ChevronDown,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { motion } from 'framer-motion';
import Topbar from '../../../../components/Dashboard/Topbar';
import Sidebar from '../../../../components/Dashboard/Sidebar';
import UserTable from '../../../../components/Admin/UserTable';
import StatsCard from '../../../../components/StatsCard';

interface UserData {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'developer' | 'client';
  profile?: {
    company?: string;
    phone?: string;
    position?: string;
  };
  isActive: boolean;
  createdAt: Date;
  lastLogin?: Date;
}

export default function UsersPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<UserData[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    admins: 0,
    developers: 0,
    clients: 0,
  });

  // Mock data - in real app, fetch from API
  useEffect(() => {
    // Fetch real users from API
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/admin/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        const fetchedUsers = Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);
        
        setUsers(fetchedUsers);
        setFilteredUsers(fetchedUsers);
        
        // Calculate stats
        const stats = {
          total: fetchedUsers.length,
          active: fetchedUsers.filter(u => u.isActive).length,
          admins: fetchedUsers.filter(u => u.role === 'admin').length,
          developers: fetchedUsers.filter(u => u.role === 'developer').length,
          clients: fetchedUsers.filter(u => u.role === 'client').length,
        };
        setStats(stats);
      } catch (error) {
        console.error('Error fetching users:', error);
        setUsers([]);
        setFilteredUsers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    // Apply filters
    let result = users;
    
    // Search filter
    if (searchTerm) {
      result = result.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.profile?.company?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter(user => 
        statusFilter === 'active' ? user.isActive : !user.isActive
      );
    }
    
    // Role filter
    if (roleFilter !== 'all') {
      result = result.filter(user => user.role === roleFilter);
    }
    
    setFilteredUsers(result);
  }, [searchTerm, statusFilter, roleFilter, users]);

  const handleEditUser = (user: UserData) => {
    router.push(`/dashboard/admin/users/${user._id}/edit`);
  };

  const handleViewUser = (userId: string) => {
    router.push(`/dashboard/admin/users/${userId}`);
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(prev => prev.filter(user => user._id !== userId));
      setSelectedUsers(prev => prev.filter(id => id !== userId));
    }
  };

  const handleToggleStatus = (userId: string, currentStatus: boolean) => {
    setUsers(prev => prev.map(user => 
      user._id === userId ? { ...user, isActive: !currentStatus } : user
    ));
  };

  const handleBulkAction = (action: 'activate' | 'deactivate' | 'delete') => {
    if (selectedUsers.length === 0) return;
    
    const message = action === 'delete' 
      ? `Are you sure you want to delete ${selectedUsers.length} users?`
      : `Are you sure you want to ${action} ${selectedUsers.length} users?`;
    
    if (confirm(message)) {
      if (action === 'delete') {
        setUsers(prev => prev.filter(user => !selectedUsers.includes(user._id)));
        setSelectedUsers([]);
      } else {
        const activate = action === 'activate';
        setUsers(prev => prev.map(user => 
          selectedUsers.includes(user._id) ? { ...user, isActive: activate } : user
        ));
        setSelectedUsers([]);
      }
    }
  };

  const handleExport = () => {
    // In real app, implement CSV/Excel export
    const dataStr = JSON.stringify(filteredUsers, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', 'ayonton-users.json');
    linkElement.click();
  };

  const handleInviteUser = () => {
    router.push('/dashboard/admin/users/new');
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title="User Management"
        subtitle="Manage all users, developers, and clients"
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={handleInviteUser}
              className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg hover:shadow-lg transition-all flex items-center"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Invite User
            </button>
          </div>
        }
      />
      
      <main className="lg:pl-64 pt-20">
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
              <StatsCard
                title="Total Users"
                value={stats.total}
                icon={Users}
                iconColor="text-blue-600 dark:text-blue-400"
                iconBg="bg-blue-500/10"
                trend={{
                  value: 12,
                  label: '+12% from last month'
                }}
                loading={loading}
              />
              <StatsCard
                title="Active Users"
                value={stats.active}
                icon={UserCheck}
                iconColor="text-green-600 dark:text-green-400"
                iconBg="bg-green-500/10"
                trend={{
                  value: 8,
                  label: '+8% from last month'
                }}
                loading={loading}
              />
              <StatsCard
                title="Admins"
                value={stats.admins}
                icon={Shield}
                iconColor="text-purple-600 dark:text-purple-400"
                iconBg="bg-purple-500/10"
                loading={loading}
              />
              <StatsCard
                title="Developers"
                value={stats.developers}
                icon={Code}
                iconColor="text-blue-600 dark:text-blue-400"
                iconBg="bg-blue-500/10"
                loading={loading}
              />
              <StatsCard
                title="Clients"
                value={stats.clients}
                icon={Briefcase}
                iconColor="text-green-600 dark:text-green-400"
                iconBg="bg-green-500/10"
                loading={loading}
              />
            </div>

            {/* Filters and Actions */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search users by name, email, or company..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Filter and Export Buttons */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center"
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                    <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                  </button>
                  <button
                    onClick={handleExport}
                    className="px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </button>
                </div>
              </div>

              {/* Expanded Filters */}
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700"
                >
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Role
                      </label>
                      <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="all">All Roles</option>
                        <option value="admin">Admin</option>
                        <option value="developer">Developer</option>
                        <option value="client">Client</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Status
                      </label>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Sort By
                      </label>
                      <select
                        onChange={(e) => {
                          // Implement sorting logic
                        }}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="name">Name (A-Z)</option>
                        <option value="role">Role</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end mt-4">
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setStatusFilter('all');
                        setRoleFilter('all');
                      }}
                      className="px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-300"
                    >
                      Clear all filters
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Bulk Actions */}
            {selectedUsers.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-500/20 rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center mr-3">
                      {selectedUsers.length}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {selectedUsers.length} users selected
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Apply actions to all selected users
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleBulkAction('activate')}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Activate
                    </button>
                    <button
                      onClick={() => handleBulkAction('deactivate')}
                      className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors flex items-center"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Deactivate
                    </button>
                    <button
                      onClick={() => handleBulkAction('delete')}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </button>
                    <button
                      onClick={() => setSelectedUsers([])}
                      className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* User Table */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    All Users
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Showing {filteredUsers.length} of {users.length} users
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {filteredUsers.filter(u => u.isActive).length} active
                  </div>
                  <button
                    onClick={() => setSelectedUsers(users.map(u => u._id))}
                    className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700"
                  >
                    Select all
                  </button>
                </div>
              </div>

              <UserTable
                users={filteredUsers}
                loading={loading}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
                onToggleStatus={handleToggleStatus}
              />
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
                  User Activity
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Logged in today</span>
                    <span className="font-medium text-slate-900 dark:text-white">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Active this week</span>
                    <span className="font-medium text-slate-900 dark:text-white">42</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 dark:text-slate-400">New this month</span>
                    <span className="font-medium text-slate-900 dark:text-white">8</span>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
                  Role Distribution
                </h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-slate-400">Clients</span>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {((stats.clients / stats.total) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-500"
                        style={{ width: `${(stats.clients / stats.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-slate-400">Developers</span>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {((stats.developers / stats.total) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500"
                        style={{ width: `${(stats.developers / stats.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-slate-400">Admins</span>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {((stats.admins / stats.total) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-purple-500"
                        style={{ width: `${(stats.admins / stats.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
                  Recent Signups
                </h4>
                <div className="space-y-4">
                  {users.slice(0, 3).map(user => (
                    <div key={user._id} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                          <span className="text-white text-xs font-bold">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900 dark:text-white">
                            {user.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {user.role}
                          </p>
                        </div>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {formatDate(user.createdAt)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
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