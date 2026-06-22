'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  Briefcase,
  Search,
  Filter,
  Plus,
  ChevronRight,
  Clock,
  Users,
  DollarSign,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Eye,
  Edit,
  MoreHorizontal,
  Download,
  Printer,
  Share2,
  Calendar,
  Target,
  Zap,
  BarChart3,
  Layers,
  GitBranch,
  Code,
  Database,
  Cloud,
  Smartphone,
  Bot,
  Shield,
  Building
} from 'lucide-react';
import { useApi } from '../../../utils/hooks/useApi';
import { formatCurrency, formatDate } from '../../../utils/helpers/format';

interface Project {
  id: string;
  name: string;
  description: string;
  serviceType: string;
  status: 'planning' | 'active' | 'review' | 'completed' | 'on-hold';
  progress: number;
  timeline: {
    start: string;
    end: string;
    daysRemaining: number;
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
  health: 'excellent' | 'good' | 'warning' | 'critical';
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export default function ProjectsPage() {
  const router = useRouter();
  const { data: projectsData, loading } = useApi<{ projects: Project[] }>('/dashboard/projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'progress' | 'budget' | 'timeline'>('progress');

  useEffect(() => {
    if (projectsData?.projects) {
      setProjects(projectsData.projects);
    }
  }, [projectsData]);

  const filteredProjects = projects
    .filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name);
        case 'progress': return b.progress - a.progress;
        case 'budget': return b.budget.total - a.budget.total;
        case 'timeline': return a.timeline.daysRemaining - b.timeline.daysRemaining;
        default: return 0;
      }
    });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'review': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'planning': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'on-hold': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getHealthColor = (health: string) => {
    switch(health) {
      case 'excellent': return 'text-green-500';
      case 'good': return 'text-blue-500';
      case 'warning': return 'text-yellow-500';
      case 'critical': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'urgent': return 'bg-red-500/20 text-red-600 dark:text-red-400';
      case 'high': return 'bg-orange-500/20 text-orange-600 dark:text-orange-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400';
      case 'low': return 'bg-green-500/20 text-green-600 dark:text-green-400';
      default: return 'bg-gray-500/20 text-gray-600 dark:text-gray-400';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'full-stack': return Code;
      case 'ai-chatbots': return Bot;
      case 'database': return Database;
      case 'cloud': return Cloud;
      case 'mobile': return Smartphone;
      case 'security': return Shield;
      case 'integration': return GitBranch;
      case 'enterprise': return Building;
      default: return Layers;
    }
  };

  const stats = {
    total: projects.length,
    active: projects.filter(p => p.status === 'active').length,
    completed: projects.filter(p => p.status === 'completed').length,
    totalBudget: projects.reduce((sum, p) => sum + p.budget.total, 0),
    avgProgress: projects.reduce((sum, p) => sum + p.progress, 0) / (projects.length || 1),
  };

  return (
    <>
      <Head>
        <title>Projects | Dashboard</title>
        <meta name="description" content="Manage and track all your projects" />
      </Head>

      <DashboardLayout 
        title="Projects"
        subtitle="Track and manage all your development projects"
        actions={
          <button 
            onClick={() => router.push('/dashboard/projects/new')}
            className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </button>
        }
      >
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-600 dark:text-slate-400">Loading projects...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary-500/10">
                    <Briefcase className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.total}</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Total Projects</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-2">+2 this month</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-green-500/10">
                    <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.active}</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Active Projects</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-2">All on track</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-blue-500/10">
                    <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.avgProgress.toFixed(1)}%</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Avg Progress</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-2">+5% this week</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-purple-500/10">
                    <DollarSign className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {formatCurrency(stats.totalBudget, 'USD', 0)}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Total Investment</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-2">+15% ROI</div>
              </motion.div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search projects..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="planning">Planning</option>
                    <option value="active">Active</option>
                    <option value="review">Review</option>
                    <option value="completed">Completed</option>
                    <option value="on-hold">On Hold</option>
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="progress">Sort by Progress</option>
                    <option value="name">Sort by Name</option>
                    <option value="budget">Sort by Budget</option>
                    <option value="timeline">Sort by Timeline</option>
                  </select>

                  <button className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                    <Filter className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Quick Status Filters */}
              <div className="flex flex-wrap gap-2 mt-4">
                <button
                  onClick={() => setStatusFilter('all')}
                  className={`px-3 py-1.5 rounded-full text-sm ${statusFilter === 'all' ? 'bg-primary-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'}`}
                >
                  All ({projects.length})
                </button>
                <button
                  onClick={() => setStatusFilter('active')}
                  className={`px-3 py-1.5 rounded-full text-sm ${statusFilter === 'active' ? 'bg-green-500 text-white' : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'}`}
                >
                  Active ({projects.filter(p => p.status === 'active').length})
                </button>
                <button
                  onClick={() => setStatusFilter('review')}
                  className={`px-3 py-1.5 rounded-full text-sm ${statusFilter === 'review' ? 'bg-yellow-500 text-white' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'}`}
                >
                  Review ({projects.filter(p => p.status === 'review').length})
                </button>
                <button
                  onClick={() => setStatusFilter('completed')}
                  className={`px-3 py-1.5 rounded-full text-sm ${statusFilter === 'completed' ? 'bg-blue-500 text-white' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'}`}
                >
                  Completed ({projects.filter(p => p.status === 'completed').length})
                </button>
              </div>
            </div>

            {/* Projects Grid/List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredProjects.map((project, index) => {
                const ServiceIcon = getServiceIcon(project.serviceType);
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => router.push(`/dashboard/projects/${project.id}`)}
                    className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10">
                          <ServiceIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                              {project.name}
                            </h3>
                            <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(project.priority)}`}>
                              {project.priority}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{project.description}</p>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <MoreHorizontal className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-600 dark:text-slate-400">Progress</span>
                        <span className="font-semibold text-slate-900 dark:text-white">{project.progress}%</span>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full ${
                            project.health === 'excellent' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                            project.health === 'good' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                            project.health === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-amber-500' :
                            'bg-gradient-to-r from-red-500 to-pink-500'
                          }`}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-slate-500 dark:text-slate-500 mt-1">
                        <span>Start: {formatDate(project.timeline.start)}</span>
                        <span>Due: {formatDate(String(project.timeline.end))}</span>
                      </div>
                    </div>

                    {/* Project Metrics */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                        <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                          {project.timeline.daysRemaining}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">Days Left</div>
                      </div>
                      <div className="text-center p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                        <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                          {formatCurrency(project.budget.spent, 'USD', 0)}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">Spent</div>
                      </div>
                      <div className="text-center p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                        <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                          {project.team.members}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">Team Size</div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(project.status)}`}>
                          {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                        </span>
                        <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                          <div className={`w-2 h-2 rounded-full mr-2 ${getHealthColor(project.health)}`} />
                          {project.health}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/dashboard/projects/${project.id}`);
                          }}
                          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // Handle edit
                          }}
                          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Briefcase className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No projects found</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {searchTerm ? 'Try adjusting your search terms' : 'Get started by creating your first project'}
                </p>
                <button
                  onClick={() => router.push('/dashboard/projects/new')}
                  className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  <Plus className="w-4 h-4 inline mr-2" />
                  Create New Project
                </button>
              </div>
            )}
          </>
        )}
      </DashboardLayout>
    </>
  );
}