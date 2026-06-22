'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Server,
  Code2,
  Database,
  Bot,
  Cloud,
  Smartphone,
  Shield,
  Zap,
  Globe,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  MoreHorizontal,
  Eye,
  TrendingUp,
  Users,
  DollarSign,
  Star,
  ChevronRight,
  RefreshCw,
  CheckCircle,
  XCircle
} from 'lucide-react';
import Sidebar from '../../../../components/Dashboard/Sidebar';
import Topbar from '../../../../components/Dashboard/Topbar';
import StatsCard from '../../../../components/StatsCard';
import { formatCurrency } from '../../../../utils/helpers/format';

interface Service {
  _id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  price: {
    type: 'fixed' | 'hourly' | 'subscription' | 'custom';
    amount?: number;
    currency?: string;
    hourlyRate?: number;
  };
  features: string[];
  technologies: string[];
  status: 'active' | 'inactive' | 'coming-soon';
  popularity: number;
  totalProjects: number;
  revenue: number;
  averageRating: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export default function AdminServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [stats, setStats] = useState({
    totalServices: 0,
    activeServices: 0,
    totalRevenue: 0,
    averageRating: 0
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      // const data = await serviceService.getAdminServices();
      
      // Simulated data
      const simulatedServices: Service[] = [
        {
          _id: '1',
          name: 'Full-Stack Development',
          description: 'End-to-end web applications using modern frameworks and architectures.',
          icon: 'Code2',
          category: 'development',
          price: {
            type: 'hourly',
            hourlyRate: 75,
            currency: 'USD'
          },
          features: [
            'React/Next.js Development',
            'Node.js/Express Backend',
            'Database Integration',
            'API Development',
            'Deployment & DevOps'
          ],
          technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'AWS'],
          status: 'active',
          popularity: 95,
          totalProjects: 42,
          revenue: 315000,
          averageRating: 4.8,
          tags: ['popular', 'trending'],
          createdAt: new Date('2023-01-15'),
          updatedAt: new Date('2023-10-20')
        },
        {
          _id: '2',
          name: 'Database Systems',
          description: 'Scalable database design, optimization, and management solutions.',
          icon: 'Database',
          category: 'database',
          price: {
            type: 'fixed',
            amount: 5000,
            currency: 'USD'
          },
          features: [
            'SQL/NoSQL Design',
            'Performance Tuning',
            'Data Migration',
            'Backup Strategies',
            'Security Implementation'
          ],
          technologies: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'AWS RDS'],
          status: 'active',
          popularity: 85,
          totalProjects: 28,
          revenue: 140000,
          averageRating: 4.7,
          tags: ['essential'],
          createdAt: new Date('2023-02-10'),
          updatedAt: new Date('2023-10-15')
        },
        {
          _id: '3',
          name: 'AI & Chatbots',
          description: 'Intelligent systems and automated conversation agents.',
          icon: 'Bot',
          category: 'ai',
          price: {
            type: 'custom',
            currency: 'USD'
          },
          features: [
            'Machine Learning Models',
            'NLP Processing',
            'Custom AI Solutions',
            'Integration APIs',
            'Training & Optimization'
          ],
          technologies: ['Python', 'TensorFlow', 'OpenAI', 'ChatGPT', 'FastAPI'],
          status: 'active',
          popularity: 90,
          totalProjects: 18,
          revenue: 270000,
          averageRating: 4.9,
          tags: ['trending', 'premium'],
          createdAt: new Date('2023-03-05'),
          updatedAt: new Date('2023-10-25')
        },
        {
          _id: '4',
          name: 'Cloud Solutions',
          description: 'Deployment and management on leading cloud platforms.',
          icon: 'Cloud',
          category: 'cloud',
          price: {
            type: 'subscription',
            amount: 999,
            currency: 'USD'
          },
          features: [
            'AWS/Azure/GCP Setup',
            'Serverless Architecture',
            'CI/CD Pipelines',
            'Auto-scaling',
            'Monitoring & Security'
          ],
          technologies: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
          status: 'active',
          popularity: 80,
          totalProjects: 35,
          revenue: 34965,
          averageRating: 4.6,
          tags: ['essential'],
          createdAt: new Date('2023-01-20'),
          updatedAt: new Date('2023-10-18')
        },
        {
          _id: '5',
          name: 'Mobile Development',
          description: 'Cross-platform mobile applications for iOS and Android.',
          icon: 'Smartphone',
          category: 'mobile',
          price: {
            type: 'fixed',
            amount: 8000,
            currency: 'USD'
          },
          features: [
            'React Native/Flutter',
            'Native iOS/Android',
            'App Store Deployment',
            'Push Notifications',
            'Offline Support'
          ],
          technologies: ['React Native', 'Flutter', 'iOS', 'Android', 'Firebase'],
          status: 'active',
          popularity: 75,
          totalProjects: 22,
          revenue: 176000,
          averageRating: 4.5,
          tags: [],
          createdAt: new Date('2023-02-28'),
          updatedAt: new Date('2023-10-22')
        },
        {
          _id: '6',
          name: 'Blockchain Solutions',
          description: 'Decentralized applications and smart contract development.',
          icon: 'Shield',
          category: 'blockchain',
          price: {
            type: 'custom',
            currency: 'USD'
          },
          features: [
            'Smart Contract Development',
            'DApp Creation',
            'Tokenization',
            'DeFi Solutions',
            'NFT Marketplace'
          ],
          technologies: ['Solidity', 'Ethereum', 'Web3.js', 'Hardhat', 'IPFS'],
          status: 'coming-soon',
          popularity: 60,
          totalProjects: 0,
          revenue: 0,
          averageRating: 0,
          tags: ['new'],
          createdAt: new Date('2023-10-01'),
          updatedAt: new Date('2023-10-01')
        }
      ];

      setServices(simulatedServices);

      // Calculate stats
      const totalServices = simulatedServices.length;
      const activeServices = simulatedServices.filter(s => s.status === 'active').length;
      const totalRevenue = simulatedServices.reduce((sum, s) => sum + s.revenue, 0);
      const activeRatings = simulatedServices.filter(s => s.status === 'active' && s.averageRating > 0);
      const averageRating = activeRatings.length > 0 
        ? activeRatings.reduce((sum, s) => sum + s.averageRating, 0) / activeRatings.length
        : 0;

      setStats({
        totalServices,
        activeServices,
        totalRevenue,
        averageRating
      });
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'Database': return Database;
      case 'Bot': return Bot;
      case 'Cloud': return Cloud;
      case 'Smartphone': return Smartphone;
      case 'Shield': return Shield;
      case 'Zap': return Zap;
      case 'Globe': return Globe;
      default: return Server;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      case 'coming-soon': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getPriceDisplay = (price: Service['price']) => {
    switch (price.type) {
      case 'fixed':
        return `${formatCurrency(price.amount || 0, price.currency || 'USD', 0)} one-time`;
      case 'hourly':
        return `${formatCurrency(price.hourlyRate || 0, price.currency || 'USD', 0)}/hour`;
      case 'subscription':
        return `${formatCurrency(price.amount || 0, price.currency || 'USD', 0)}/month`;
      case 'custom':
        return 'Custom pricing';
      default:
        return 'Contact for pricing';
    }
  };

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'development', label: 'Development' },
    { id: 'database', label: 'Database' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'cloud', label: 'Cloud' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'blockchain', label: 'Blockchain' }
  ];

  const filteredServices = services.filter(service => {
    if (selectedCategory !== 'all' && service.category !== selectedCategory) return false;
    if (selectedStatus !== 'all' && service.status !== selectedStatus) return false;
    if (searchQuery && 
        !service.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !service.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !service.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) &&
        !service.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()))) {
      return false;
    }
    return true;
  });

  const handleEditService = (serviceId: string) => {
    router.push(`/dashboard/admin/services/edit/${serviceId}`);
  };

  const handleToggleStatus = async (serviceId: string, currentStatus: string) => {
    try {
      // TODO: Implement API call to toggle service status
      console.log('Toggling service status:', serviceId, currentStatus);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      loadServices(); // Reload services
    } catch (error) {
      console.error('Error toggling service status:', error);
    }
  };

  const handleCreateService = () => {
    router.push('/dashboard/admin/services/create');
  };

  const handleRefresh = () => {
    loadServices();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title="Services Management"
        subtitle="Manage and configure service offerings"
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={handleRefresh}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Refresh"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button
              onClick={handleCreateService}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Service
            </button>
          </div>
        }
      />

      <main className="lg:ml-64 pt-20 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Services"
              value={stats.totalServices}
              icon={Server}
              iconColor="text-blue-600 dark:text-blue-400"
              iconBg="bg-blue-500/10"
              loading={loading}
            />
            <StatsCard
              title="Active Services"
              value={stats.activeServices}
              icon={CheckCircle}
              iconColor="text-green-600 dark:text-green-400"
              iconBg="bg-green-500/10"
              loading={loading}
            />
            <StatsCard
              title="Total Revenue"
              value={formatCurrency(stats.totalRevenue, 'USD', 0)}
              icon={DollarSign}
              iconColor="text-green-600 dark:text-green-400"
              iconBg="bg-green-500/10"
              loading={loading}
            />
            <StatsCard
              title="Average Rating"
              value={stats.averageRating.toFixed(1)}
              icon={Star}
              iconColor="text-yellow-600 dark:text-yellow-400"
              iconBg="bg-yellow-500/10"
              loading={loading}
            />
          </div>

          {/* Filters */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full md:w-64"
                  />
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="coming-soon">Coming Soon</option>
                </select>
              </div>

              <div className="text-sm text-slate-600 dark:text-slate-400">
                {filteredServices.length} services found
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 animate-pulse">
                  <div className="h-6 w-32 bg-slate-200 dark:bg-slate-700 rounded mb-4"></div>
                  <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>
                  <div className="h-8 w-24 bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>
                  <div className="space-y-2">
                    {Array.from({ length: 3 }).map((_, j) => (
                      <div key={j} className="h-3 bg-slate-200 dark:bg-slate-700 rounded"></div>
                    ))}
                  </div>
                </div>
              ))
            ) : filteredServices.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <Server className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  No services found
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {searchQuery ? 'Try a different search' : 'No services available yet'}
                </p>
                <button
                  onClick={handleCreateService}
                  className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors mx-auto"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Service
                </button>
              </div>
            ) : (
              filteredServices.map(service => {
                const Icon = getIconComponent(service.icon);
                return (
                  <motion.div
                    key={service._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 flex items-center justify-center mr-4">
                          <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            {service.name}
                          </h3>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs mt-1 ${getStatusColor(service.status)}`}>
                            {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                          </span>
                        </div>
                      </div>
                      <div className="relative">
                        <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                          <MoreHorizontal className="w-5 h-5 text-slate-400" />
                        </button>
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                      {service.description}
                    </p>

                    <div className="mb-4">
                      <div className="font-semibold text-slate-900 dark:text-white mb-1">
                        {getPriceDisplay(service.price)}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-500">
                        {service.totalProjects} projects • ${formatCurrency(service.revenue, 'USD', 0)} revenue
                      </div>
                    </div>

                    {/* Tags */}
                    {service.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {service.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1 mb-6">
                      {service.technologies.slice(0, 3).map(tech => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                      {service.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs">
                          +{service.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-1" />
                        <span className="font-medium text-slate-900 dark:text-white">
                          {service.averageRating > 0 ? service.averageRating.toFixed(1) : 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                        <span className="font-medium text-slate-900 dark:text-white">
                          {service.popularity}%
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 text-blue-500 mr-1" />
                        <span className="font-medium text-slate-900 dark:text-white">
                          {service.totalProjects}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                      <button
                        onClick={() => handleEditService(service._id)}
                        className="flex items-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </button>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleToggleStatus(service._id, service.status)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            service.status === 'active'
                              ? 'hover:bg-red-100 dark:hover:bg-red-900/30'
                              : 'hover:bg-green-100 dark:hover:bg-green-900/30'
                          }`}
                          title={service.status === 'active' ? 'Deactivate' : 'Activate'}
                        >
                          {service.status === 'active' ? (
                            <XCircle className="w-4 h-4 text-red-500" />
                          ) : (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          )}
                        </button>
                        <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Categories Overview */}
          <div className="mt-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
              Categories Overview
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.slice(1).map(category => {
                const categoryServices = services.filter(s => s.category === category.id);
                const categoryRevenue = categoryServices.reduce((sum, s) => sum + s.revenue, 0);
                const categoryProjects = categoryServices.reduce((sum, s) => sum + s.totalProjects, 0);
                
                return (
                  <div key={category.id} className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-slate-900 dark:text-white">
                        {category.label}
                      </span>
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        {categoryServices.length}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Revenue</span>
                        <span className="font-medium text-slate-900 dark:text-white">
                          {formatCurrency(categoryRevenue, 'USD', 0)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Projects</span>
                        <span className="font-medium text-slate-900 dark:text-white">
                          {categoryProjects}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export const getServerSideProps = async () => {
  // Force server-side rendering for this page
  return { props: {} };
};