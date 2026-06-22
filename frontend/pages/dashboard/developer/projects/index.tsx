'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Head from 'next/head';
import { useRouter } from 'next/navigation';
import DashboardLayout from '../../Layout';
import StatsCard from '../../../../components/Dashboard/StatsCard';
import TaskBoard from '../../../../components/Developer/TaskBoard';
import {
  Folder,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Users,
  DollarSign,
  Search,
  Filter,
  Grid,
  List,
  Calendar,
  Target,
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { formatCurrency } from '../../../../utils/helpers/format';

export default function DeveloperProjectsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [projects, setProjects] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);

  // Mock data - Replace with API calls
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      setTimeout(() => {
        // Mock projects
        const mockProjects = [
          {
            _id: '1',
            title: 'E-commerce Platform',
            description: 'Modern e-commerce platform with React frontend and Node.js backend',
            status: 'active',
            progress: 65,
            dueDate: new Date('2024-06-30'),
            client: 'TechCorp Inc.',
            budget: 75000,
            technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
            team: [
              { name: 'Alex Johnson', role: 'Lead Developer' },
              { name: 'Sarah Williams', role: 'UI/UX Designer' },
              { name: 'Mike Chen', role: 'Backend Developer' }
            ],
            tasks: {
              completed: 24,
              total: 42,
              overdue: 2
            },
            color: '#8B5CF6'
          },
          {
            _id: '2',
            title: 'Mobile Banking App',
            description: 'Secure mobile banking application with biometric authentication',
            status: 'active',
            progress: 30,
            dueDate: new Date('2024-09-30'),
            client: 'FinancePro',
            budget: 120000,
            technologies: ['React Native', 'Firebase', 'iOS', 'Android'],
            team: [
              { name: 'Emma Davis', role: 'Mobile Developer' },
              { name: 'Robert Kim', role: 'Security Specialist' }
            ],
            tasks: {
              completed: 12,
              total: 56,
              overdue: 0
            },
            color: '#10B981'
          },
          {
            _id: '3',
            title: 'AI Chatbot System',
            description: 'Intelligent chatbot with natural language processing capabilities',
            status: 'active',
            progress: 50,
            dueDate: new Date('2024-05-31'),
            client: 'Startup.io',
            budget: 45000,
            technologies: ['Python', 'TensorFlow', 'NLP'],
            team: [
              { name: 'David Lee', role: 'AI Engineer' }
            ],
            tasks: {
              completed: 18,
              total: 32,
              overdue: 1
            },
            color: '#F59E0B'
          }
        ];

        // Mock tasks
        const mockTasks = [
          {
            id: '1',
            title: 'Implement user authentication',
            description: 'Create secure login system with JWT tokens',
            status: 'in-progress',
            priority: 'high',
            project: { id: '1', name: 'E-commerce Platform', color: '#8B5CF6' },
            dueDate: new Date('2024-04-15'),
            estimate: 8,
            timeSpent: 5,
            assignee: { id: 'd1', name: 'Alex Johnson' },
            attachments: 2,
            comments: 5,
            labels: ['backend', 'security'],
            createdAt: new Date('2024-03-10'),
            updatedAt: new Date('2024-04-05')
          },
          {
            id: '2',
            title: 'Design product detail page',
            description: 'Create responsive product page with image gallery',
            status: 'todo',
            priority: 'medium',
            project: { id: '1', name: 'E-commerce Platform', color: '#8B5CF6' },
            dueDate: new Date('2024-04-20'),
            estimate: 12,
            timeSpent: 0,
            assignee: { id: 'd2', name: 'Sarah Williams' },
            attachments: 3,
            comments: 2,
            labels: ['frontend', 'design'],
            createdAt: new Date('2024-03-15'),
            updatedAt: new Date('2024-03-15')
          },
          {
            id: '3',
            title: 'Setup payment gateway',
            description: 'Integrate Stripe payment processing',
            status: 'review',
            priority: 'critical',
            project: { id: '1', name: 'E-commerce Platform', color: '#8B5CF6' },
            dueDate: new Date('2024-04-10'),
            estimate: 16,
            timeSpent: 14,
            assignee: { id: 'd3', name: 'Mike Chen' },
            attachments: 1,
            comments: 8,
            labels: ['backend', 'payments'],
            createdAt: new Date('2024-03-01'),
            updatedAt: new Date('2024-04-08')
          },
          {
            id: '4',
            title: 'Implement biometric login',
            description: 'Add fingerprint and face recognition',
            status: 'completed',
            priority: 'high',
            project: { id: '2', name: 'Mobile Banking App', color: '#10B981' },
            dueDate: new Date('2024-03-31'),
            estimate: 20,
            timeSpent: 18,
            assignee: { id: 'd5', name: 'Robert Kim' },
            attachments: 4,
            comments: 12,
            labels: ['mobile', 'security'],
            createdAt: new Date('2024-02-15'),
            updatedAt: new Date('2024-03-30')
          },
          {
            id: '5',
            title: 'Train AI model',
            description: 'Train NLP model for customer queries',
            status: 'in-progress',
            priority: 'medium',
            project: { id: '3', name: 'AI Chatbot System', color: '#F59E0B' },
            dueDate: new Date('2024-04-30'),
            estimate: 40,
            timeSpent: 25,
            assignee: { id: 'd6', name: 'David Lee' },
            attachments: 5,
            comments: 3,
            labels: ['ai', 'ml'],
            createdAt: new Date('2024-03-01'),
            updatedAt: new Date('2024-04-05')
          }
        ];

        setProjects(mockProjects);
        setTasks(mockTasks);
        setLoading(false);
      }, 1000);
    };

    fetchData();
  }, []);

  const stats = [
    {
      title: 'Active Projects',
      value: projects.length,
      icon: Folder,
      iconColor: 'text-primary-600 dark:text-primary-400',
      iconBg: 'bg-primary-500/10'
    },
    {
      title: 'Tasks Assigned',
      value: tasks.length,
      icon: Target,
      iconColor: 'text-blue-600 dark:text-blue-400',
      iconBg: 'bg-blue-500/10'
    },
    {
      title: 'Avg. Progress',
      value: `${Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length)}%`,
      icon: TrendingUp,
      iconColor: 'text-green-600 dark:text-green-400',
      iconBg: 'bg-green-500/10'
    },
    {
      title: 'Overdue Tasks',
      value: tasks.filter(t => 
        t.dueDate < new Date() && t.status !== 'completed'
      ).length,
      icon: AlertCircle,
      iconColor: 'text-red-600 dark:text-red-400',
      iconBg: 'bg-red-500/10'
    }
  ];

  const handleTaskClick = (task: any) => {
    router.push(`/dashboard/developer/tasks/${task.id}`);
  };

  const handleTaskMove = (taskId: string, sourceColumn: string, destinationColumn: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, status: destinationColumn as any }
        : task
    ));
  };

  return (
    <>
      <Head>
        <title>My Projects | Developer Dashboard</title>
        <meta name="description" content="Manage your assigned projects and tasks" />
      </Head>

      <DashboardLayout
        title="My Projects"
        subtitle="Track and manage your assigned projects"
        actions={
          <div className="flex items-center space-x-3">
            <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
              <button
                onClick={() => setView('grid')}
                className={`p-2 rounded-md transition-colors ${
                  view === 'grid'
                    ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Grid View"
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView('list')}
                className={`p-2 rounded-md transition-colors ${
                  view === 'list'
                    ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="List View"
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            
            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <Filter className="w-4 h-4 inline mr-2" />
              Filter
            </button>
          </div>
        }
      >
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatsCard
                key={stat.title}
                title={stat.title}
                value={String(stat.value)} // Convert to string
                icon={stat.icon}
                iconColor={stat.iconColor}
                iconBg={stat.iconBg}
                loading={loading}
                />
          ))}
        </div>

        {/* Task Board */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              Task Board
            </h3>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {tasks.length} total tasks • Drag to update status
            </div>
          </div>
          
          <TaskBoard
            tasks={tasks}
            loading={loading}
            onTaskClick={handleTaskClick}
            onTaskMove={handleTaskMove}
          />
        </div>

        {/* Projects */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              My Projects ({projects.length})
            </h3>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-64 bg-slate-200 dark:bg-slate-700 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : view === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => router.push(`/dashboard/developer/projects/${project._id}`)}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 cursor-pointer hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center mb-2">
                        <div
                          className="w-3 h-3 rounded-full mr-3"
                          style={{ backgroundColor: project.color }}
                        ></div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">
                          {project.title}
                        </h4>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                      <MoreHorizontal className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600 dark:text-slate-400">Progress</span>
                        <span className="font-semibold text-slate-900 dark:text-white">{project.progress}%</span>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full"
                          style={{
                            backgroundColor: project.color,
                            width: `${project.progress}%`
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Client & Budget */}
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <div className="text-slate-600 dark:text-slate-400">Client</div>
                        <div className="font-medium text-slate-900 dark:text-white">{project.client}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-slate-600 dark:text-slate-400">Budget</div>
                        <div className="font-bold text-slate-900 dark:text-white">
                          {formatCurrency(project.budget, 'USD', 0)}
                        </div>
                      </div>
                    </div>

                    {/* Team & Due Date */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center">
                        <div className="flex -space-x-2 mr-3">
                          {project.team.slice(0, 3).map((member: any, idx: number) => (
                            <div
                              key={idx}
                              className="w-6 h-6 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center border-2 border-white dark:border-slate-800"
                              title={member.name}
                            >
                              <span className="text-white text-xs font-bold">
                                {member.name.charAt(0)}
                              </span>
                            </div>
                          ))}
                          {project.team.length > 3 && (
                            <div className="w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center border-2 border-white dark:border-slate-800 text-xs">
                              +{project.team.length - 3}
                            </div>
                          )}
                        </div>
                        <span className="text-slate-600 dark:text-slate-400">
                          {project.team.length} members
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-slate-600 dark:text-slate-400">Due Date</div>
                        <div className={`font-medium ${
                          project.dueDate < new Date()
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-slate-900 dark:text-white'
                        }`}>
                          {project.dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">Technologies</div>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech: string) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs"
                          >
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

                    {/* Task Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="text-center">
                        <div className="text-lg font-bold text-slate-900 dark:text-white">
                          {project.tasks.completed}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">Done</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-slate-900 dark:text-white">
                          {project.tasks.total - project.tasks.completed}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">Pending</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-red-600 dark:text-red-400">
                          {project.tasks.overdue}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">Overdue</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Project</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Client</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Progress</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Due Date</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Team</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Tasks</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project, index) => (
                    <tr
                      key={project._id}
                      className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                    >
                      <td className="p-6">
                        <div className="flex items-center">
                          <div
                            className="w-3 h-3 rounded-full mr-4"
                            style={{ backgroundColor: project.color }}
                          ></div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {project.title}
                            </div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">
                              {project.technologies.slice(0, 2).join(', ')}
                              {project.technologies.length > 2 && '...'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="font-medium text-slate-900 dark:text-white">
                          {project.client}
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="w-32">
                          <div className="flex justify-between text-sm mb-1">
                            <span>{project.progress}%</span>
                          </div>
                          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full"
                              style={{
                                backgroundColor: project.color,
                                width: `${project.progress}%`
                              }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <div className={`flex items-center ${
                          project.dueDate < new Date()
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-slate-900 dark:text-white'
                        }`}>
                          <Calendar className="w-4 h-4 mr-2" />
                          {project.dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex -space-x-2">
                          {project.team.slice(0, 3).map((member: any, idx: number) => (
                            <div
                              key={idx}
                              className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center border-2 border-white dark:border-slate-800"
                              title={member.name}
                            >
                              <span className="text-white text-xs font-bold">
                                {member.name.charAt(0)}
                              </span>
                            </div>
                          ))}
                          {project.team.length > 3 && (
                            <div className="w-8 h-8 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center border-2 border-white dark:border-slate-800 text-xs">
                              +{project.team.length - 3}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="text-center">
                          <div className="font-bold text-slate-900 dark:text-white">
                            {project.tasks.completed}/{project.tasks.total}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            {project.tasks.overdue} overdue
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => router.push(`/dashboard/developer/projects/${project._id}`)}
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </DashboardLayout>
    </>
  );
}