'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Save,
  Code2,
  Database,
  Bot,
  Cloud,
  Smartphone,
  Shield,
  Zap,
  Globe,
  Server,
  X,
  Plus,
  Trash2,
  Eye,
  Upload,
  Image as ImageIcon,
  DollarSign,
  Tag,
  CheckCircle,
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import Sidebar from '../../../../../components/Dashboard/Sidebar';
import Topbar from '../../../../../components/Dashboard/Topbar';

interface ServiceFormData {
  name: string;
  description: string;
  category: string;
  icon: string;
  price: {
    type: 'fixed' | 'hourly' | 'subscription' | 'custom';
    amount?: number;
    currency: string;
    hourlyRate?: number;
  };
  features: string[];
  technologies: string[];
  status: 'active' | 'inactive' | 'coming-soon';
  tags: string[];
  metaDescription?: string;
  longDescription?: string;
}

const iconOptions = [
  { value: 'Code2', label: 'Code', icon: Code2 },
  { value: 'Database', label: 'Database', icon: Database },
  { value: 'Bot', label: 'AI', icon: Bot },
  { value: 'Cloud', label: 'Cloud', icon: Cloud },
  { value: 'Smartphone', label: 'Mobile', icon: Smartphone },
  { value: 'Shield', label: 'Security', icon: Shield },
  { value: 'Zap', label: 'Integration', icon: Zap },
  { value: 'Globe', label: 'Web', icon: Globe },
  { value: 'Server', label: 'Server', icon: Server }
];

const categoryOptions = [
  { value: 'development', label: 'Development' },
  { value: 'database', label: 'Database' },
  { value: 'ai', label: 'AI & Machine Learning' },
  { value: 'cloud', label: 'Cloud' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'security', label: 'Security' },
  { value: 'integration', label: 'Integration' },
  { value: 'enterprise', label: 'Enterprise' }
];

const technologyOptions = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Django',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'AWS', 'Azure', 'GCP',
  'Docker', 'Kubernetes', 'React Native', 'Flutter', 'TensorFlow',
  'OpenAI', 'ChatGPT', 'FastAPI', 'GraphQL', 'REST API'
];

export default function EditServicePage() {
  const router = useRouter();
  const params = useParams();
  const serviceId = typeof params?.id === 'string' ? params.id : null;

  const [formData, setFormData] = useState<ServiceFormData>({
    name: '',
    description: '',
    category: 'development',
    icon: 'Code2',
    price: {
      type: 'hourly',
      currency: 'USD',
      hourlyRate: 75
    },
    features: [''],
    technologies: [],
    status: 'active',
    tags: []
  });
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [newFeature, setNewFeature] = useState('');
  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    if (!serviceId) return;
    loadService();
  }, [serviceId]);

  const loadService = async () => {
    if (!serviceId) return; 
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      // const data = await serviceService.getServiceById(serviceId);
      
      // Simulated data
      setTimeout(() => {
        setFormData({
          name: 'Full-Stack Development',
          description: 'End-to-end web applications using modern frameworks and architectures.',
          category: 'development',
          icon: 'Code2',
          price: {
            type: 'hourly',
            currency: 'USD',
            hourlyRate: 75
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
          tags: ['popular', 'trending'],
          metaDescription: 'Professional full-stack development services for modern web applications.',
          longDescription: 'We build scalable, performant web applications using cutting-edge technologies. Our full-stack development service covers everything from initial concept to deployment and maintenance.'
        });
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading service:', error);
      setError('Failed to load service data');
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name.startsWith('price.')) {
      const priceField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        price: {
          ...prev.price,
          [priceField]: priceField === 'amount' || priceField === 'hourlyRate' ? Number(value) : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }));
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (index: number) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const handleAddTag = () => {
    if (newTag.trim()) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const handleToggleTechnology = (tech: string) => {
    setFormData(prev => ({
      ...prev,
      technologies: prev.technologies.includes(tech)
        ? prev.technologies.filter(t => t !== tech)
        : [...prev.technologies, tech]
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      setError('Service name is required');
      return false;
    }
    if (!formData.description.trim()) {
      setError('Description is required');
      return false;
    }
    if (formData.features.length === 0 || formData.features.every(f => !f.trim())) {
      setError('At least one feature is required');
      return false;
    }
    if (formData.technologies.length === 0) {
      setError('At least one technology is required');
      return false;
    }
    if (formData.price.type === 'fixed' && (!formData.price.amount || formData.price.amount <= 0)) {
      setError('Fixed price amount is required');
      return false;
    }
    if (formData.price.type === 'hourly' && (!formData.price.hourlyRate || formData.price.hourlyRate <= 0)) {
      setError('Hourly rate is required');
      return false;
    }
    if (formData.price.type === 'subscription' && (!formData.price.amount || formData.price.amount <= 0)) {
      setError('Subscription amount is required');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      setSaving(true);
      setError('');
      setSuccess('');
      
      // TODO: Replace with actual API call
      // await serviceService.updateService(serviceId, formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Service updated successfully!');
      
      // Redirect after success
      setTimeout(() => {
        router.push('/dashboard/admin/services');
      }, 1500);
    } catch (error) {
      console.error('Error updating service:', error);
      setError('Failed to update service. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handlePreview = () => {
    // TODO: Implement preview functionality
    console.log('Preview service:', formData);
  };

  if (!serviceId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Invalid service ID</p>
      </div>
    );
  }



  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Sidebar role="admin" />
        <Topbar title="Edit Service" subtitle="Loading..." />
        <main className="lg:ml-64 pt-20 p-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
              <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
              <div className="h-48 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title="Edit Service"
        subtitle={formData.name}
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push('/dashboard/admin/services')}
              className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </button>
            <button
              onClick={handlePreview}
              className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </button>
            <button
              onClick={handleSubmit}
              disabled={saving}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        }
      />

      <main className="lg:ml-64 pt-20 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Error/Success Messages */}
          {(error || success) && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                  </div>
                </div>
              )}
              {success && (
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-green-600 dark:text-green-400">{success}</p>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                Basic Information
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Service Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                  >
                    {categoryOptions.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="mt-6">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white resize-none"
                />
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  A brief description that appears in service listings
                </p>
              </div>
              
              <div className="mt-6">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Long Description
                </label>
                <textarea
                  name="longDescription"
                  value={formData.longDescription || ''}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white resize-none"
                  placeholder="Detailed description for the service page..."
                />
              </div>
            </div>

            {/* Icon Selection */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                Icon Selection
              </h2>
              
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                {iconOptions.map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, icon: value }))}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                      formData.icon === value
                        ? 'border-primary-500 bg-primary-500/10'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mb-2 ${
                      formData.icon === value
                        ? 'text-primary-600 dark:text-primary-400'
                        : 'text-slate-400'
                    }`} />
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                Pricing Configuration
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Pricing Type *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {(['fixed', 'hourly', 'subscription', 'custom'] as const).map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData(prev => ({
                          ...prev,
                          price: { ...prev.price, type }
                        }))}
                        className={`p-3 rounded-lg border text-sm transition-all ${
                          formData.price.type === type
                            ? 'border-primary-500 bg-primary-500/10 text-primary-700 dark:text-primary-400'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {formData.price.type === 'fixed' && (
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Fixed Price *
                      </label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="number"
                          name="price.amount"
                          value={formData.price.amount || ''}
                          onChange={handleChange}
                          required
                          min="0"
                          step="0.01"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  )}
                  
                  {formData.price.type === 'hourly' && (
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Hourly Rate *
                      </label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="number"
                          name="price.hourlyRate"
                          value={formData.price.hourlyRate || ''}
                          onChange={handleChange}
                          required
                          min="0"
                          step="0.01"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  )}
                  
                  {formData.price.type === 'subscription' && (
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Monthly Price *
                      </label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="number"
                          name="price.amount"
                          value={formData.price.amount || ''}
                          onChange={handleChange}
                          required
                          min="0"
                          step="0.01"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Currency *
                    </label>
                    <select
                      name="price.currency"
                      value={formData.price.currency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="KES">KES (KSh)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                Features
              </h2>
              
              <div className="space-y-4">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => {
                        const newFeatures = [...formData.features];
                        newFeatures[index] = e.target.value;
                        setFormData(prev => ({ ...prev, features: newFeatures }));
                      }}
                      className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                      placeholder="Enter a feature..."
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveFeature(index)}
                      className="ml-3 p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                ))}
                
                <div className="flex items-center">
                  <input
                    type="text"
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
                    className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                    placeholder="Add a new feature..."
                  />
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="ml-3 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Technologies */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                Technologies
              </h2>
              
              <div className="flex flex-wrap gap-2">
                {technologyOptions.map(tech => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => handleToggleTechnology(tech)}
                    className={`px-3 py-1.5 rounded-lg border transition-all ${
                      formData.technologies.includes(tech)
                        ? 'bg-primary-500 text-white border-primary-500'
                        : 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-primary-500'
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
              
              <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                {formData.technologies.length} technologies selected
              </div>
            </div>

            {/* Tags & Status */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                    Tags
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.tags.map(tag => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded-lg text-sm"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-2 hover:text-red-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="text"
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                      className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                      placeholder="Add a tag..."
                    />
                    <button
                      type="button"
                      onClick={handleAddTag}
                      className="ml-3 px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                    >
                      <Tag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                    Status
                  </h3>
                  
                  <div className="space-y-3">
                    {(['active', 'inactive', 'coming-soon'] as const).map(status => (
                      <label
                        key={status}
                        className="flex items-center space-x-3 cursor-pointer"
                      >
                        <div className="relative">
                          <input
                            type="radio"
                            name="status"
                            value={status}
                            checked={formData.status === status}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                            formData.status === status
                              ? 'border-primary-500'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}>
                            {formData.status === status && (
                              <div className="w-2.5 h-2.5 bg-primary-500 rounded-full"></div>
                            )}
                          </div>
                        </div>
                        <span className="text-slate-700 dark:text-slate-300 capitalize">
                          {status}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Meta Information */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
                SEO & Meta Information
              </h2>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Meta Description
                </label>
                <textarea
                  name="metaDescription"
                  value={formData.metaDescription || ''}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white resize-none"
                  placeholder="Brief description for search engines (max 160 characters)..."
                  maxLength={160}
                />
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {formData.metaDescription?.length || 0}/160 characters
                </p>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => router.push('/dashboard/admin/services')}
                className="px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              >
                Cancel
              </button>
              
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={handlePreview}
                  className="px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </button>
                
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Saving Changes...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}