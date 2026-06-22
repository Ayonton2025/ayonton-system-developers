// frontend/pages/dashboard/projects/new.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  Briefcase,
  Calendar,
  Users,
  DollarSign,
  FileText,
  MessageSquare,
  Globe,
  Smartphone,
  Database,
  Cloud,
  Bot,
  Shield,
  Code,
  Building,
  Plus,
  X,
  ChevronRight,
  Target,
  Clock,
  Zap,
  Palette,
  Settings,
  Server,
  Wifi,
  Terminal,
  Cpu,
  Brain,
  GitMerge,
  Layers,
  Package,
  ShoppingCart,
  CreditCard,
  Truck,
  Award,
  Star,
  CheckCircle,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';

interface ServiceType {
  id: string;
  name: string;
  icon: any;
  description: string;
  basePrice: number;
  timeline: string;
}

const SERVICE_TYPES: ServiceType[] = [
  { id: 'full-stack', name: 'Full-Stack Development', icon: Code, description: 'Complete web applications with frontend and backend', basePrice: 2999, timeline: '6-12 weeks' },
  { id: 'mobile', name: 'Mobile Development', icon: Smartphone, description: 'iOS and Android applications', basePrice: 2499, timeline: '8-16 weeks' },
  { id: 'database', name: 'Database Systems', icon: Database, description: 'Database design and optimization', basePrice: 1499, timeline: '3-6 weeks' },
  { id: 'cloud', name: 'Cloud Solutions', icon: Cloud, description: 'Cloud infrastructure and deployment', basePrice: 1999, timeline: '4-8 weeks' },
  { id: 'ai', name: 'AI & Chatbots', icon: Bot, description: 'AI-powered solutions and chatbots', basePrice: 3499, timeline: '8-12 weeks' },
  { id: 'security', name: 'Security Systems', icon: Shield, description: 'Security audits and implementations', basePrice: 1799, timeline: '4-6 weeks' },
  { id: 'enterprise', name: 'Enterprise Solutions', icon: Building, description: 'Custom enterprise software', basePrice: 4999, timeline: '12-24 weeks' },
  { id: 'integration', name: 'System Integration', icon: GitMerge, description: 'API and system integration', basePrice: 2199, timeline: '5-8 weeks' },
];

interface TeamMember {
  id: string;
  name: string;
  role: string;
  hourlyRate: number;
}

const TEAM_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Alex Johnson', role: 'Lead Developer', hourlyRate: 85 },
  { id: '2', name: 'Sarah Williams', role: 'UI/UX Designer', hourlyRate: 75 },
  { id: '3', name: 'Michael Chen', role: 'Backend Engineer', hourlyRate: 80 },
  { id: '4', name: 'Emma Davis', role: 'Frontend Developer', hourlyRate: 70 },
  { id: '5', name: 'David Kim', role: 'DevOps Engineer', hourlyRate: 90 },
  { id: '6', name: 'Priya Sharma', role: 'QA Engineer', hourlyRate: 65 },
];

export default function NewProjectPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    name: '',
    description: '',
    serviceType: '',
    
    // Step 2: Timeline & Budget
    startDate: '',
    endDate: '',
    budget: 0,
    hourlyRate: 75,
    
    // Step 3: Team
    teamMembers: [] as string[],
    projectLead: '',
    
    // Step 4: Client
    clientName: '',
    clientEmail: '',
    clientCompany: '',
    clientPhone: '',
    
    // Step 5: Additional
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    status: 'planning' as 'planning' | 'active' | 'review' | 'completed' | 'on-hold',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = () => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Project name is required';
      if (!formData.description.trim()) newErrors.description = 'Description is required';
      if (!formData.serviceType) newErrors.serviceType = 'Please select a service type';
    }

    if (step === 2) {
      if (!formData.startDate) newErrors.startDate = 'Start date is required';
      if (!formData.endDate) newErrors.endDate = 'End date is required';
      if (formData.budget <= 0) newErrors.budget = 'Budget must be greater than 0';
    }

    if (step === 4) {
      if (!formData.clientName.trim()) newErrors.clientName = 'Client name is required';
      if (!formData.clientEmail.trim()) newErrors.clientEmail = 'Client email is required';
      if (!/\S+@\S+\.\S+/.test(formData.clientEmail)) newErrors.clientEmail = 'Email is invalid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep()) return;

    // Calculate timeline in days
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const timelineDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

    // Prepare project data
    const projectData = {
      ...formData,
      timeline: {
        start: formData.startDate,
        end: formData.endDate,
        daysRemaining: timelineDays,
        totalDays: timelineDays,
      },
      budget: {
        total: formData.budget,
        spent: 0,
        remaining: formData.budget,
        hourlyRate: formData.hourlyRate,
        costPerTask: 0,
      },
      team: {
        lead: formData.projectLead,
        members: formData.teamMembers.map(id => TEAM_MEMBERS.find(m => m.id === id)),
        totalHours: 0,
        productivity: 0,
      },
      client: {
        name: formData.clientName,
        email: formData.clientEmail,
        company: formData.clientCompany,
        phone: formData.clientPhone,
      },
      progress: 0,
      health: 'good' as const,
      metrics: {
        tasksCompleted: 0,
        tasksTotal: 0,
        bugsReported: 0,
        bugsResolved: 0,
        clientSatisfaction: 0,
        onTimeDelivery: 0,
      },
      tasks: [],
      milestones: [],
      files: [],
      lastUpdated: new Date().toISOString(),
      nextMilestone: 'Project Kickoff',
    };

    try {
      // In real app: POST /api/dashboard/projects
      console.log('Creating project:', projectData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Redirect to projects page
      router.push('/dashboard/projects');
    } catch (error) {
      console.error('Error creating project:', error);
      setErrors({ submit: 'Failed to create project. Please try again.' });
    }
  };

  const selectedService = SERVICE_TYPES.find(s => s.id === formData.serviceType);
  const selectedTeamMembers = formData.teamMembers.map(id => TEAM_MEMBERS.find(m => m.id === id)).filter(Boolean) as TeamMember[];
  const totalTeamCost = selectedTeamMembers.reduce((sum, member) => sum + member.hourlyRate, 0);
  const estimatedHours = formData.budget / formData.hourlyRate;

  const steps = [
    { number: 1, title: 'Basic Info', description: 'Project overview and service type' },
    { number: 2, title: 'Timeline & Budget', description: 'Schedule and financial details' },
    { number: 3, title: 'Team Setup', description: 'Assign team members and roles' },
    { number: 4, title: 'Client Details', description: 'Client information and contact' },
    { number: 5, title: 'Review & Create', description: 'Finalize and launch project' },
  ];

  return (
    <>
      <Head>
        <title>Create New Project | Dashboard</title>
        <meta name="description" content="Create a new project in your dashboard" />
      </Head>

      <DashboardLayout
        title="Create New Project"
        subtitle="Set up a new development project with your team"
        actions={
          <button
            onClick={() => router.push('/dashboard/projects')}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Cancel
          </button>
        }
      >
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between">
            {steps.map((s) => (
              <div key={s.number} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= s.number
                    ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                }`}>
                  {step > s.number ? <CheckCircle className="w-5 h-5" /> : s.number}
                </div>
                {s.number < steps.length && (
                  <div className={`w-16 h-0.5 mx-2 ${
                    step > s.number ? 'bg-gradient-to-r from-primary-600 to-accent-500' : 'bg-slate-300 dark:bg-slate-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            {steps.map((s) => (
              <div key={s.number} className="text-center" style={{ width: '20%' }}>
                <div className={`text-sm font-medium ${
                  step >= s.number ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                }`}>
                  {s.title}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-500 mt-1">{s.description}</div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Project Information</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Project Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full bg-white dark:bg-slate-800 border ${
                        errors.name ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                      } rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors`}
                      placeholder="Enter project name"
                    />
                    {errors.name && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Description *
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className={`w-full bg-white dark:bg-slate-800 border ${
                        errors.description ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                      } rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors`}
                      rows={4}
                      placeholder="Describe your project goals, features, and requirements..."
                    />
                    {errors.description && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.description}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                      Service Type *
                    </label>
                    <div className="grid md:grid-cols-2 gap-4">
                      {SERVICE_TYPES.map((service) => {
                        const ServiceIcon = service.icon;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, serviceType: service.id })}
                            className={`p-4 rounded-xl border transition-all duration-300 text-left ${
                              formData.serviceType === service.id
                                ? 'border-primary-500 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20'
                                : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                            }`}
                          >
                            <div className="flex items-start">
                              <div className={`p-3 rounded-lg mr-4 ${
                                formData.serviceType === service.id
                                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                              }`}>
                                <ServiceIcon className="w-5 h-5" />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">{service.name}</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{service.description}</p>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-slate-700 dark:text-slate-300">From ${service.basePrice}</span>
                                  <span className="text-slate-600 dark:text-slate-400">{service.timeline}</span>
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    {errors.serviceType && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.serviceType}</p>}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Timeline & Budget */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Timeline & Budget</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Start Date *
                      </label>
                      <input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className={`w-full bg-white dark:bg-slate-800 border ${
                          errors.startDate ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                        } rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                      />
                      {errors.startDate && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.startDate}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        End Date *
                      </label>
                      <input
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className={`w-full bg-white dark:bg-slate-800 border ${
                          errors.endDate ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                        } rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                      />
                      {errors.endDate && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.endDate}</p>}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Total Budget ($) *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500">$</span>
                        <input
                          type="number"
                          min="0"
                          step="100"
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: parseFloat(e.target.value) || 0 })}
                          className={`w-full bg-white dark:bg-slate-800 border ${
                            errors.budget ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                          } rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                          placeholder="Enter project budget"
                        />
                      </div>
                      {errors.budget && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.budget}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Hourly Rate ($/hr)
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500">$</span>
                        <input
                          type="number"
                          min="0"
                          step="5"
                          value={formData.hourlyRate}
                          onChange={(e) => setFormData({ ...formData, hourlyRate: parseFloat(e.target.value) || 0 })}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                        <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500">/hr</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Budget Breakdown */}
                {selectedService && (
                  <div className="mt-8 p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Budget Breakdown</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Base Service Cost</span>
                        <span className="font-medium">${selectedService.basePrice}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Additional Budget</span>
                        <span className="font-medium">${formData.budget - selectedService.basePrice}</span>
                      </div>
                      <div className="border-t border-slate-300 dark:border-slate-700 pt-3">
                        <div className="flex justify-between font-semibold">
                          <span>Total Budget</span>
                          <span>${formData.budget}</span>
                        </div>
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 mt-4">
                        Estimated hours: ~{estimatedHours.toFixed(0)} hours at ${formData.hourlyRate}/hr
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 3: Team Setup */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Team Setup</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                      Select Team Members
                    </label>
                    <div className="grid md:grid-cols-2 gap-4">
                      {TEAM_MEMBERS.map((member) => (
                        <div
                          key={member.id}
                          className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                            formData.teamMembers.includes(member.id)
                              ? 'border-primary-500 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20'
                              : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                          }`}
                          onClick={() => {
                            const newMembers = formData.teamMembers.includes(member.id)
                              ? formData.teamMembers.filter(id => id !== member.id)
                              : [...formData.teamMembers, member.id];
                            setFormData({ ...formData, teamMembers: newMembers });
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                                <span className="font-bold text-white">{member.name.charAt(0)}</span>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 dark:text-white">{member.name}</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{member.role}</p>
                              </div>
                            </div>
                            <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                              formData.teamMembers.includes(member.id)
                                ? 'bg-primary-500 border-primary-500'
                                : 'border-slate-400'
                            }`}>
                              {formData.teamMembers.includes(member.id) && (
                                <CheckCircle className="w-4 h-4 text-white" />
                              )}
                            </div>
                          </div>
                          <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                            ${member.hourlyRate}/hour
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Project Lead
                    </label>
                    <select
                      value={formData.projectLead}
                      onChange={(e) => setFormData({ ...formData, projectLead: e.target.value })}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">Select project lead</option>
                      {selectedTeamMembers.map((member) => (
                        <option key={member.id} value={member.name}>
                          {member.name} - {member.role}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Team Summary */}
                  {selectedTeamMembers.length > 0 && (
                    <div className="mt-8 p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Team Summary</h4>
                      <div className="space-y-4">
                        {selectedTeamMembers.map((member) => (
                          <div key={member.id} className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                                <span className="font-bold text-white text-xs">{member.name.charAt(0)}</span>
                              </div>
                              <div>
                                <div className="font-medium">{member.name}</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">{member.role}</div>
                              </div>
                            </div>
                            <div className="text-slate-700 dark:text-slate-300">
                              ${member.hourlyRate}/hr
                            </div>
                          </div>
                        ))}
                        <div className="border-t border-slate-300 dark:border-slate-700 pt-4">
                          <div className="flex justify-between font-semibold">
                            <span>Total Team Cost</span>
                            <span>${totalTeamCost}/hr</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Client Details */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Client Information</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Client Name *
                      </label>
                      <input
                        type="text"
                        value={formData.clientName}
                        onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                        className={`w-full bg-white dark:bg-slate-800 border ${
                          errors.clientName ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                        } rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                        placeholder="Enter client name"
                      />
                      {errors.clientName && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.clientName}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Client Email *
                      </label>
                      <input
                        type="email"
                        value={formData.clientEmail}
                        onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                        className={`w-full bg-white dark:bg-slate-800 border ${
                          errors.clientEmail ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                        } rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                        placeholder="client@company.com"
                      />
                      {errors.clientEmail && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.clientEmail}</p>}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        value={formData.clientCompany}
                        onChange={(e) => setFormData({ ...formData, clientCompany: e.target.value })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Enter company name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.clientPhone}
                        onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                {/* Client Communication Preferences */}
                <div className="mt-8">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Communication Preferences</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <label className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-300 dark:border-slate-700 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500" defaultChecked />
                      <span className="ml-3 text-sm font-medium text-slate-700 dark:text-slate-300">Weekly Reports</span>
                    </label>
                    <label className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-300 dark:border-slate-700 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500" defaultChecked />
                      <span className="ml-3 text-sm font-medium text-slate-700 dark:text-slate-300">Daily Updates</span>
                    </label>
                    <label className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-300 dark:border-slate-700 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500" defaultChecked />
                      <span className="ml-3 text-sm font-medium text-slate-700 dark:text-slate-300">Milestone Alerts</span>
                    </label>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 5: Review & Create */}
          {step === 5 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Review & Create</h3>
                
                <div className="space-y-8">
                  {/* Project Summary */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Project Details</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Project Name</div>
                          <div className="font-medium">{formData.name}</div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Service Type</div>
                          <div className="font-medium">{selectedService?.name}</div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Description</div>
                          <div className="font-medium">{formData.description}</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Timeline & Budget</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Timeline</div>
                          <div className="font-medium">
                            {formData.startDate} to {formData.endDate}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Total Budget</div>
                          <div className="font-medium">${formData.budget}</div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Hourly Rate</div>
                          <div className="font-medium">${formData.hourlyRate}/hr</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Team & Client Summary */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Team Members ({selectedTeamMembers.length})</h4>
                      <div className="space-y-3">
                        {selectedTeamMembers.map((member) => (
                          <div key={member.id} className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                              <span className="font-bold text-white text-xs">{member.name.charAt(0)}</span>
                            </div>
                            <div>
                              <div className="font-medium">{member.name}</div>
                              <div className="text-sm text-slate-600 dark:text-slate-400">{member.role}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Client Information</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Client Name</div>
                          <div className="font-medium">{formData.clientName}</div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Email</div>
                          <div className="font-medium">{formData.clientEmail}</div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Company</div>
                          <div className="font-medium">{formData.clientCompany || 'Not specified'}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Settings */}
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Additional Settings</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Priority
                        </label>
                        <select
                          value={formData.priority}
                          onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                          <option value="urgent">Urgent</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Initial Status
                        </label>
                        <select
                          value={formData.status}
                          onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="planning">Planning</option>
                          <option value="active">Active</option>
                          <option value="on-hold">On Hold</option>
                        </select>
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Additional Notes
                      </label>
                      <textarea
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        rows={3}
                        placeholder="Any additional notes or special requirements..."
                      />
                    </div>
                  </div>

                  {errors.submit && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                      <p className="text-red-600 dark:text-red-400 text-sm">{errors.submit}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t border-slate-200 dark:border-slate-800">
            <div>
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 flex items-center"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </button>
              )}
            </div>

            <div>
              {step < 5 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
                >
                  Next Step
                  <ChevronRight className="w-4 h-4 ml-2" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Project
                </button>
              )}
            </div>
          </div>
        </form>
      </DashboardLayout>
    </>
  );
}