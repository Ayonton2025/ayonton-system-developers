'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Folder,
  User,
  DollarSign,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  MoreHorizontal,
  Eye,
  Edit,
  Users,
  TrendingUp,
  PauseCircle,
  ChevronRight
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers/format';

interface ProjectData {
  _id: string;
  title: string;
  description: string;
  client: {
    userId: string;
    name: string;
    email: string;
    company?: string;
  };
  budget: {
    amount: number;
    currency: string;
    paymentPlan: 'one-time' | 'milestone' | 'subscription';
  };
  timeline: {
    startDate?: Date;
    endDate?: Date;
    milestones: Array<{
      title: string;
      status: 'pending' | 'in-progress' | 'completed' | 'paid';
      dueDate: Date;
      amount: number;
    }>;
  };
  status: 'draft' | 'active' | 'completed' | 'on-hold';
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  team: Array<{
    userId: string;
    name: string;
    role: string;
  }>;
  technologies: string[];
  progress: number;
  createdAt: Date;
}

interface ProjectTableProps {
  projects: ProjectData[];
  loading?: boolean;
  onEdit?: (project: ProjectData) => void;
  onAssign?: (projectId: string) => void;
  onView?: (projectId: string) => void;
}

export default function ProjectTable({
  projects,
  loading = false,
  onEdit,
  onAssign,
  onView
}: ProjectTableProps) {
  const router = useRouter();
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'on-hold': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return TrendingUp;
      case 'completed': return CheckCircle;
      case 'on-hold': return PauseCircle;
      default: return Folder;
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'partial': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'pending': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const calculateProgress = (milestones: any[]) => {
    if (!milestones.length) return 0;
    const completed = milestones.filter(m => m.status === 'completed' || m.status === 'paid').length;
    return Math.round((completed / milestones.length) * 100);
  };

  const handleSelectAll = () => {
    if (selectedProjects.length === projects.length) {
      setSelectedProjects([]);
    } else {
      setSelectedProjects(projects.map(p => p._id));
    }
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
              checked={selectedProjects.length === projects.length && projects.length > 0}
              onChange={handleSelectAll}
              className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
            />
            <span className="ml-3 text-sm text-slate-600 dark:text-slate-400">
              {selectedProjects.length > 0 ? `${selectedProjects.length} selected` : 'All Projects'}
            </span>
          </div>
          
          <div className="flex items-center space-x-3">
            <select className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="on-hold">On Hold</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Project</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Client</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Budget</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Timeline</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Status</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Team</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Progress</th>
              <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, index) => {
              const StatusIcon = getStatusIcon(project.status);
              const progress = calculateProgress(project.timeline.milestones);
              const isOverdue = project.timeline.endDate && new Date(project.timeline.endDate) < new Date() && project.status !== 'completed';
              
              return (
                <motion.tr
                  key={project._id}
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
                          checked={selectedProjects.includes(project._id)}
                          onChange={() => setSelectedProjects(prev =>
                            prev.includes(project._id)
                              ? prev.filter(id => id !== project._id)
                              : [...prev, project._id]
                          )}
                          className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {project.title}
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-1">
                          {project.description.substring(0, 60)}...
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {project.technologies.slice(0, 3).map(tech => (
                            <span key={tech} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs">
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-6">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                        <span className="font-bold text-white text-sm">
                          {project.client.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">
                          {project.client.name}
                        </div>
                        {project.client.company && (
                          <div className="text-sm text-slate-600 dark:text-slate-400">
                            {project.client.company}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-6">
                    <div className="font-bold text-slate-900 dark:text-white">
                      {formatCurrency(project.budget.amount, project.budget.currency, 0)}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      {project.budget.paymentPlan.replace('-', ' ')}
                    </div>
                    <span className={`inline-block mt-1 px-2 py-1 rounded text-xs ${getPaymentStatusColor(project.paymentStatus)}`}>
                      {project.paymentStatus}
                    </span>
                  </td>
                  
                  <td className="p-6">
                    <div className="text-slate-600 dark:text-slate-400">
                      <div className="flex items-center mb-1">
                        <Calendar className="w-4 h-4 mr-2" />
                        {project.timeline.startDate ? formatDate(project.timeline.startDate, { month: 'short', day: 'numeric' }) : 'Not started'}
                      </div>
                      {project.timeline.endDate && (
                        <div className={`flex items-center ${isOverdue ? 'text-red-600 dark:text-red-400' : ''}`}>
                          <Clock className="w-4 h-4 mr-2" />
                          {formatDate(project.timeline.endDate, { month: 'short', day: 'numeric' })}
                          {isOverdue && <AlertCircle className="w-4 h-4 ml-2" />}
                        </div>
                      )}
                    </div>
                  </td>
                  
                  <td className="p-6">
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm ${getStatusColor(project.status)}`}>
                      <StatusIcon className="w-4 h-4 mr-2" />
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </span>
                  </td>
                  
                  <td className="p-6">
                    <div className="flex -space-x-2">
                      {project.team.slice(0, 3).map(member => (
                        <div
                          key={member.userId}
                          className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center border-2 border-white dark:border-slate-800"
                          title={member.name}
                        >
                          <span className="font-bold text-white text-xs">
                            {member.name.charAt(0)}
                          </span>
                        </div>
                      ))}
                      {project.team.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center border-2 border-white dark:border-slate-800 text-xs">
                          +{project.team.length - 3}
                        </div>
                      )}
                      {project.team.length === 0 && (
                        <button
                          onClick={() => onAssign?.(project._id)}
                          className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center border-2 border-white dark:border-slate-800"
                          title="Assign Team"
                        >
                          <Users className="w-4 h-4 text-slate-400" />
                        </button>
                      )}
                    </div>
                  </td>
                  
                  <td className="p-6">
                    <div className="w-full">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600 dark:text-slate-400">Progress</span>
                        <span className="font-semibold text-slate-900 dark:text-white">{progress}%</span>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            progress >= 80 ? 'bg-green-500' :
                            progress >= 50 ? 'bg-blue-500' :
                            progress >= 30 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {project.timeline.milestones.filter(m => m.status === 'completed' || m.status === 'paid').length}/{project.timeline.milestones.length} milestones
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-6">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => router.push(`/dashboard/admin/projects/${project._id}`)}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => onEdit?.(project)}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      
                      {project.team.length === 0 && (
                        <button
                          onClick={() => onAssign?.(project._id)}
                          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          title="Assign Team"
                        >
                          <Users className="w-4 h-4" />
                        </button>
                      )}
                      
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {projects.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <Folder className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            No projects found
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Create your first project to get started
          </p>
        </div>
      )}
    </div>
  );
}