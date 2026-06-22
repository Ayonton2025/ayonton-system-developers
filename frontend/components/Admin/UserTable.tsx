'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  User,
  Mail,
  Building,
  Calendar,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  Edit,
  Trash2,
  Shield,
  Code
} from 'lucide-react';
import { formatDate } from '../../utils/helpers/format';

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

interface UserTableProps {
  users: UserData[];
  loading?: boolean;
  onEdit?: (user: UserData) => void;
  onDelete?: (userId: string) => void;
  onToggleStatus?: (userId: string, currentStatus: boolean) => void;
}

export default function UserTable({
  users,
  loading = false,
  onEdit,
  onDelete,
  onToggleStatus
}: UserTableProps) {
  const router = useRouter();
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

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
      default: return User;
    }
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === users.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(users.map(u => u._id));
    }
  };

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-16 bg-slate-200 dark:bg-slate-700 rounded-lg animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      {/* Table Header */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={selectedUsers.length === users.length && users.length > 0}
              onChange={handleSelectAll}
              className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
            />
            <span className="ml-3 text-sm text-slate-600 dark:text-slate-400">
              {selectedUsers.length > 0 ? `${selectedUsers.length} selected` : 'Select all'}
            </span>
          </div>
          
          {selectedUsers.length > 0 && (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onToggleStatus?.(selectedUsers[0], users.find(u => u._id === selectedUsers[0])?.isActive || false)}
                className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                {users.find(u => u._id === selectedUsers[0])?.isActive ? 'Deactivate' : 'Activate'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">User</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Role</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Company</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Status</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Joined</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Last Login</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              const RoleIcon = getRoleIcon(user.role);
              
              return (
                <motion.tr
                  key={user._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                >
                  <td className="p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 mr-4">
                        <input
                          type="checkbox"
                          checked={selectedUsers.includes(user._id)}
                          onChange={() => handleSelectUser(user._id)}
                          className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
                        />
                      </div>
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                          <span className="font-bold text-white">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {user.name}
                          </div>
                          <div className="text-sm text-slate-600 dark:text-slate-400 flex items-center">
                            <Mail className="w-3 h-3 mr-1" />
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-6">
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm ${getRoleColor(user.role)}`}>
                      <RoleIcon className="w-4 h-4 mr-2" />
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                  </td>
                  
                  <td className="p-6">
                    <div className="text-slate-900 dark:text-white">
                      {user.profile?.company || 'N/A'}
                    </div>
                    {user.profile?.position && (
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {user.profile.position}
                      </div>
                    )}
                  </td>
                  
                  <td className="p-6">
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
                  </td>
                  
                  <td className="p-6">
                    <div className="text-slate-600 dark:text-slate-400">
                      {formatDate(user.createdAt, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </td>
                  
                  <td className="p-6">
                    <div className="text-slate-600 dark:text-slate-400">
                      {user.lastLogin ? formatDate(user.lastLogin, { month: 'short', day: 'numeric' }) : 'Never'}
                    </div>
                  </td>
                  
                  <td className="p-6">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => router.push(`/dashboard/admin/users/${user._id}`)}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <User className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => onEdit?.(user)}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => onToggleStatus?.(user._id, user.isActive)}
                        className={`p-2 rounded-lg transition-colors ${
                          user.isActive
                            ? 'hover:bg-red-100 dark:hover:bg-red-900/30'
                            : 'hover:bg-green-100 dark:hover:bg-green-900/30'
                        }`}
                        title={user.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {user.isActive ? (
                          <XCircle className="w-4 h-4 text-red-500" />
                        ) : (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </button>
                      
                      <button
                        onClick={() => onDelete?.(user._id)}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {users.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <User className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            No users found
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Get started by inviting team members
          </p>
        </div>
      )}
    </div>
  );
}