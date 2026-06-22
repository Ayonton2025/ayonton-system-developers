'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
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
  ChevronRight,
  Download,
  Mail,
  MessageSquare,
  FileText,
  Settings,
  Trash2,
  Share2,
  Plus,
  BarChart3,
  Clock as ClockIcon,
  Tag,
  Code,
  Database,
  Cloud,
  Smartphone,
  Shield,
  Zap,
  Globe
} from 'lucide-react';
import Sidebar from '../../../../components/Dashboard/Sidebar';
import Topbar from '../../../../components/Dashboard/Topbar';
import StatsCard from '../../../../components/StatsCard';
import { formatCurrency, formatDate } from '../../../../utils/helpers/format';

interface ProjectData {
  _id: string;
  title: string;
  description: string;
  client: {
    userId: string;
    name: string;
    email: string;
    company?: string;
    phone?: string;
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
      description?: string;
    }>;
  };
  status: 'draft' | 'active' | 'completed' | 'on-hold';
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  team: Array<{
    userId: string;
    name: string;
    role: string;
    email: string;
  }>;
  technologies: string[];
  progress: number;
  createdAt: Date;
  updatedAt: Date;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  attachments?: Array<{
    name: string;
    url: string;
    type: string;
    size: number;
    uploadedAt: Date;
  }>;
  notes?: string;
}

export default function ProjectDetailPage() {
  const router = useRouter();
  const params = useParams();
  const projectId = typeof params?.id === 'string' ? params.id : null;

  const [project, setProject] = useState<ProjectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!projectId) return;
    loadProject();
  }, [projectId]);

  const loadProject = async () => {
    if (!projectId) return; 
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      // const data = await projectService.getProjectById(projectId);
      
      // Simulated data
      setTimeout(() => {
        setProject({
          _id: projectId!,
          title: 'E-commerce Platform',
          description: 'A full-featured e-commerce platform with admin dashboard, payment integration, and inventory management.',
          client: {
            userId: 'client1',
            name: 'John Doe',
            email: 'john@example.com',
            company: 'Tech Solutions Inc.',
            phone: '+1 (555) 123-4567'
          },
          budget: {
            amount: 15000,
            currency: 'USD',
            paymentPlan: 'milestone'
          },
          timeline: {
            startDate: new Date('2023-09-01'),
            endDate: new Date('2023-12-31'),
            milestones: [
              {
                title: 'Requirements Analysis',
                status: 'completed',
                dueDate: new Date('2023-09-15'),
                amount: 3000,
                description: 'Gather and document all requirements'
              },
              {
                title: 'UI/UX Design',
                status: 'completed',
                dueDate: new Date('2023-10-15'),
                amount: 4000,
                description: 'Design user interface and user experience'
              },
              {
                title: 'Frontend Development',
                status: 'in-progress',
                dueDate: new Date('2023-11-30'),
                amount: 5000,
                description: 'Develop frontend using React/Next.js'
              },
              {
                title: 'Backend Development',
                status: 'pending',
                dueDate: new Date('2023-12-15'),
                amount: 3000,
                description: 'Develop backend API and database'
              }
            ]
          },
          status: 'active',
          paymentStatus: 'partial',
          team: [
            {
              userId: 'dev1',
              name: 'Alice Johnson',
              role: 'Frontend Developer',
              email: 'alice@ayonton.com'
            },
            {
              userId: 'dev2',
              name: 'Bob Smith',
              role: 'Backend Developer',
              email: 'bob@ayonton.com'
            },
            {
              userId: 'dev3',
              name: 'Carol Davis',
              role: 'UI/UX Designer',
              email: 'carol@ayonton.com'
            }
          ],
          technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'AWS'],
          progress: 45,
          createdAt: new Date('2023-08-15'),
          updatedAt: new Date('2023-10-25'),
          category: 'Web Development',
          priority: 'high',
          attachments: [
            {
              name: 'Requirements Document.pdf',
              url: '#',
              type: 'pdf',
              size: 2457600,
              uploadedAt: new Date('2023-09-10')
            },
            {
              name: 'Design Mockups.fig',
              url: '#',
              type: 'figma',
              size: 5242880,
              uploadedAt: new Date('2023-10-05')
            }
          ],
          notes: 'Client requested additional features for inventory management. Need to discuss scope changes.'
        });
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading project:', error);
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'on-hold': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const calculateProgress = (milestones: any[]) => {
    if (!milestones.length) return 0;
    const completed = milestones.filter(m => m.status === 'completed' || m.status === 'paid').length;
    return Math.round((completed / milestones.length) * 100);
  };

  const getMilestoneStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'paid': return 'bg-blue-500';
      case 'in-progress': return 'bg-yellow-500';
      case 'pending': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const handleAssignTeam = () => {
    router.push(`/dashboard/admin/projects/${projectId}/assign`);
  };

  const handleEditProject = () => {
    router.push(`/dashboard/admin/projects/${projectId}/edit`);
  };

  const handleSendMessage = () => {
    // TODO: Implement send message
    console.log('Sending message to client');
  };

  const handleGenerateReport = () => {
    // TODO: Implement generate report
    console.log('Generating project report');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Sidebar role="admin" />
        <Topbar title="Project Details" subtitle="Loading..." />
        <main className="lg:ml-64 pt-20 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-6">
              <div className="h-8 w-64 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
                  <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
                </div>
                <div className="space-y-6">
                  <div className="h-48 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
                  <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Sidebar role="admin" />
        <Topbar title="Project Details" subtitle="Project not found" />
        <main className="lg:ml-64 pt-20 p-6">
          <div className="max-w-4xl mx-auto text-center py-12">
            <Folder className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Project Not Found
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              The project you're looking for doesn't exist or has been removed.
            </p>
            <button
              onClick={() => router.push('/dashboard/admin/projects')}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors mx-auto"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </button>
          </div>
        </main>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Eye },
    { id: 'milestones', label: 'Milestones', icon: CheckCircle },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'activity', label: 'Activity', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title={project.title}
        subtitle={`Project ID: ${project._id}`}
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push('/dashboard/admin/projects')}
              className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <button
              onClick={handleEditProject}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Project
            </button>
          </div>
        }
      />

      <main className="lg:ml-64 pt-20 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Project Header */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center space-x-4 mb-2">
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h1>
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm ${getStatusColor(project.status)}`}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </span>
                  <span className={`w-2 h-2 rounded-full ${getPriorityColor(project.priority)}`}
                    title={`${project.priority.charAt(0).toUpperCase() + project.priority.slice(1)} Priority`}
                  ></span>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleSendMessage}
                  className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Message Client
                </button>
                <button
                  onClick={handleGenerateReport}
                  className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6">
            <div className="flex overflow-x-auto space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <>
                  {/* Description */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                      Project Description
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Milestones Overview */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                        Milestones Progress
                      </h2>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-slate-900 dark:text-white">
                          {calculateProgress(project.timeline.milestones)}%
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {project.timeline.milestones.filter(m => m.status === 'completed' || m.status === 'paid').length} of {project.timeline.milestones.length} completed
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {project.timeline.milestones.map((milestone, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                          <div className="flex items-center">
                            <div className={`w-3 h-3 rounded-full mr-3 ${getMilestoneStatusColor(milestone.status)}`}></div>
                            <div>
                              <div className="font-medium text-slate-900 dark:text-white">
                                {milestone.title}
                              </div>
                              {milestone.description && (
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                  {milestone.description}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {formatCurrency(milestone.amount, project.budget.currency, 0)}
                            </div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">
                              Due: {formatDate(milestone.dueDate, { month: 'short', day: 'numeric' })}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                      Technologies Used
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map(tech => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded-lg text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Milestones Tab */}
              {activeTab === 'milestones' && (
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                      Project Milestones
                    </h2>
                    <button className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Milestone
                    </button>
                  </div>
                  <div className="space-y-4">
                    {project.timeline.milestones.map((milestone, index) => (
                      <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <div className="flex items-center mb-2">
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm mr-3 ${getMilestoneStatusColor(milestone.status)} text-white`}>
                                  {milestone.status.charAt(0).toUpperCase() + milestone.status.slice(1)}
                                </span>
                                <h3 className="font-semibold text-slate-900 dark:text-white">
                                  {milestone.title}
                                </h3>
                              </div>
                              {milestone.description && (
                                <p className="text-slate-600 dark:text-slate-400 mb-4">
                                  {milestone.description}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                                {formatCurrency(milestone.amount, project.budget.currency, 0)}
                              </div>
                              <div className="text-sm text-slate-600 dark:text-slate-400">
                                {formatDate(milestone.dueDate, { month: 'long', day: 'numeric', year: 'numeric' })}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                            <div className="flex items-center space-x-4">
                              <button className="flex items-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                                <Edit className="w-4 h-4 mr-1" />
                                Edit
                              </button>
                              {milestone.status === 'completed' && (
                                <button className="flex items-center text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300">
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Mark as Paid
                                </button>
                              )}
                            </div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">
                              Milestone #{index + 1}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Team Tab */}
              {activeTab === 'team' && (
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                      Project Team
                    </h2>
                    <button
                      onClick={handleAssignTeam}
                      className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <Users className="w-4 h-4 mr-2" />
                      Assign Team Member
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {project.team.map(member => (
                      <div key={member.userId} className="flex items-center p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                          <span className="font-bold text-white">
                            {member.name.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {member.name}
                          </div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">
                            {member.role}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-500">
                            {member.email}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg">
                            <MessageSquare className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project Stats */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Project Stats
                </h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-slate-400">Progress</span>
                      <span className="font-semibold text-slate-900 dark:text-white">{project.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          project.progress >= 80 ? 'bg-green-500' :
                          project.progress >= 50 ? 'bg-blue-500' :
                          project.progress >= 30 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Budget</div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {formatCurrency(project.budget.amount, project.budget.currency, 0)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Team Size</div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {project.team.length} members
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Info */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Client Information
                </h2>
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                    <span className="font-bold text-white">
                      {project.client.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{project.client.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{project.client.email}</p>
                    {project.client.company && (
                      <p className="text-sm text-slate-600 dark:text-slate-400">{project.client.company}</p>
                    )}
                    {project.client.phone && (
                      <p className="text-sm text-slate-600 dark:text-slate-400">{project.client.phone}</p>
                    )}
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <button
                    onClick={handleSendMessage}
                    className="w-full flex items-center justify-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Send Message
                  </button>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Project Timeline
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center text-slate-600 dark:text-slate-400">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Start: {project.timeline.startDate ? formatDate(project.timeline.startDate, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Not started'}</span>
                  </div>
                  <div className="flex items-center text-slate-600 dark:text-slate-400">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>End: {project.timeline.endDate ? formatDate(project.timeline.endDate, { month: 'short', day: 'numeric', year: 'numeric' }) : 'No deadline'}</span>
                  </div>
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">Time Remaining</div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {project.timeline.endDate 
                        ? `${Math.ceil((new Date(project.timeline.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days`
                        : 'No deadline'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Quick Actions
                </h2>
                <div className="space-y-2">
                  <button
                    onClick={handleAssignTeam}
                    className="w-full flex items-center px-4 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Manage Team
                  </button>
                  <button className="w-full flex items-center px-4 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                    <DollarSign className="w-4 h-4 mr-2" />
                    View Invoices
                  </button>
                  <button className="w-full flex items-center px-4 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </button>
                  <button className="w-full flex items-center px-4 py-2.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Archive Project
                  </button>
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