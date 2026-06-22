'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Head from 'next/head';
import { useRouter } from 'next/navigation';
import DashboardLayout from '../../Layout';
import ProjectTable from '../../../../components/Admin/ProjectTable';
import StatsCard from '../../../../components/Dashboard/StatsCard';
import {
  Folder,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  Search,
  Filter,
  Download,
  BarChart3,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';
import { formatCurrency } from '../../../../utils/helpers/format';

export default function AdminProjectsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [projects, setProjects] = useState<any[]>([]);

  // Mock data - Replace with API call
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/admin/projects');
        if (!response.ok) {
          throw new Error('Failed to fetch projects');
        }
        const data = await response.json();
        const fetchedProjects = Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);
        
        setProjects(fetchedProjects);
      } catch (error) {
        console.error('Error fetching projects:', error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);
          {
            _id: '5',
            title: 'Patient Portal',
            description: 'HIPAA-compliant patient portal for healthcare providers with telemedicine features',
            client: {
              userId: 'c5',
              name: 'Robert Chen',
              email: 'robert@healthcare.com',
              company: 'Healthcare Systems'
            },
            budget: {
              amount: 150000,
              currency: 'USD',
              paymentPlan: 'milestone'
            },
            timeline: {
              startDate: new Date('2024-02-15'),
              endDate: new Date('2024-11-30'),
              milestones: [
                { title: 'Compliance Setup', status: 'completed', dueDate: new Date('2024-03-31'), amount: 30000 },
                { title: 'Core Development', status: 'in-progress', dueDate: new Date('2024-07-31'), amount: 60000 },
                { title: 'Telemedicine Integration', status: 'pending', dueDate: new Date('2024-09-30'), amount: 40000 },
                { title: 'Security Audit', status: 'pending', dueDate: new Date('2024-11-30'), amount: 20000 },
              ]
            },
            status: 'active',
            paymentStatus: 'partial',
            team: [
              { userId: 'd5', name: 'Robert Kim', role: 'Security Specialist' },
              { userId: 'd8', name: 'Maria Garcia', role: 'Healthcare Developer' },
              { userId: 'd2', name: 'Sarah Williams', role: 'UI/UX Designer' }
            ],
            technologies: ['React', 'Node.js', 'HIPAA', 'WebRTC', 'Encryption'],
            progress: 25,
            createdAt: new Date('2024-02-01')
          }
        ];
        
        setProjects(mockProjects);
        setLoading(false);
      }, 1000);
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = 
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.client.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const stats = [
    {
      title: 'Total Projects',
      value: projects.length.toString(), // Convert number to string
      icon: Folder,
      iconColor: 'text-primary-600 dark:text-primary-400',
      iconBg: 'bg-primary-500/10'
    },
    {
      title: 'Active Projects',
      value: projects.filter(p => p.status === 'active').length.toString(), // Convert number to string
      icon: TrendingUp,
      iconColor: 'text-green-600 dark:text-green-400',
      iconBg: 'bg-green-500/10'
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(
        projects.reduce((sum, p) => sum + p.budget.amount, 0),
        'USD',
        0
      ), // Already returns string
      icon: DollarSign,
      iconColor: 'text-blue-600 dark:text-blue-400',
      iconBg: 'bg-blue-500/10'
    },
    {
      title: 'Overdue Projects',
      value: projects.filter(p => {
        if (p.status !== 'active') return false;
        const endDate = new Date(p.timeline.endDate);
        const today = new Date();
        return endDate < today;
      }).length.toString(), // Convert number to string
      icon: AlertCircle,
      iconColor: 'text-red-600 dark:text-red-400',
      iconBg: 'bg-red-500/10'
    }
  ];

  const handleEditProject = (project: any) => {
    router.push(`/dashboard/admin/projects/${project._id}/edit`);
  };

  const handleAssignTeam = (projectId: string) => {
    router.push(`/dashboard/admin/projects/assign?id=${projectId}`);
  };

  const handleViewProject = (projectId: string) => {
    router.push(`/dashboard/admin/projects/${projectId}`);
  };

  return (
    <>
      <Head>
        <title>Projects | Admin Dashboard</title>
        <meta name="description" content="Manage all projects" />
      </Head>

      <DashboardLayout
        title="Projects"
        subtitle="Manage and track all active projects"
        actions={
          <button
            onClick={() => router.push('/dashboard/admin/projects/new')}
            className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </button>
        }
      >
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              iconColor={stat.iconColor}
              iconBg={stat.iconBg}
              loading={loading}
            />
          ))}
        </div>

        {/* Filters & Search */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search projects by name, client, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="on-hold">On Hold</option>
              </select>
              
              <button className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <Filter className="w-5 h-5" />
              </button>
              
              <button className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'all'
                  ? 'bg-primary-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              All ({projects.length})
            </button>
            
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'active'
                  ? 'bg-green-500 text-white'
                  : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
              }`}
            >
              Active ({projects.filter(p => p.status === 'active').length})
            </button>
            
            <button
              onClick={() => setStatusFilter('on-hold')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'on-hold'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
              }`}
            >
              On Hold ({projects.filter(p => p.status === 'on-hold').length})
            </button>
            
            <button
              onClick={() => setStatusFilter('completed')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'completed'
                  ? 'bg-blue-500 text-white'
                  : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
              }`}
            >
              Completed ({projects.filter(p => p.status === 'completed').length})
            </button>
          </div>
        </div>

        {/* Projects Table */}
        <ProjectTable
          projects={filteredProjects}
          loading={loading}
          onEdit={handleEditProject}
          onAssign={handleAssignTeam}
          onView={handleViewProject}
        />

        {/* Summary Cards */}
        {filteredProjects.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl p-6 border border-primary-500/20">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
                Project Summary
              </h4>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Total Budget:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(
                      filteredProjects.reduce((sum, p) => sum + p.budget.amount, 0),
                      'USD',
                      0
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Avg. Budget:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(
                      filteredProjects.length > 0 
                        ? filteredProjects.reduce((sum, p) => sum + p.budget.amount, 0) / filteredProjects.length
                        : 0,
                      'USD',
                      0
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Avg. Team Size:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {filteredProjects.length > 0
                      ? (filteredProjects.reduce((sum, p) => sum + p.team.length, 0) / filteredProjects.length).toFixed(1)
                      : '0'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Avg. Progress:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {filteredProjects.length > 0
                      ? Math.round(filteredProjects.reduce((sum, p) => sum + p.progress, 0) / filteredProjects.length)
                      : 0}%
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
                Technology Stack
              </h4>
              
              <div className="space-y-3">
                {Array.from(
                  new Set(filteredProjects.flatMap(p => p.technologies))
                )
                  .slice(0, 5)
                  .map(tech => {
                    const count = filteredProjects.filter(p => 
                      p.technologies.includes(tech)
                    ).length;
                    
                    return (
                      <div key={tech} className="flex items-center justify-between">
                        <span className="text-slate-900 dark:text-white">{tech}</span>
                        <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs">
                          {count} projects
                        </span>
                      </div>
                    );
                  })}
                
                <button className="w-full text-center py-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors text-sm">
                  View all technologies →
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
                Quick Actions
              </h4>
              
              <div className="space-y-3">
                <button 
                  onClick={() => router.push('/dashboard/admin/projects/assign')}
                  className="w-full flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex items-center">
                    <Users className="w-4 h-4 text-slate-400 mr-3" />
                    <span>Assign Team Members</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
                
                <button 
                  onClick={() => router.push('/dashboard/admin/projects/new')}
                  className="w-full flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex items-center">
                    <Plus className="w-4 h-4 text-slate-400 mr-3" />
                    <span>Create New Project</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
                
                <button 
                  onClick={() => {/* Generate report */}}
                  className="w-full flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex items-center">
                    <BarChart3 className="w-4 h-4 text-slate-400 mr-3" />
                    <span>Generate Report</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </>
  );
}