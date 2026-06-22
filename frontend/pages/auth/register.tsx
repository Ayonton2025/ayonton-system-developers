// frontend/pages/auth/register.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authService } from '../../utils/api/auth';
import { 
  Eye, 
  EyeOff, 
  User, 
  Mail, 
  Lock, 
  Phone, 
  Building, 
  AlertCircle, 
  CheckCircle,
  Briefcase,
  Code,
  Shield,
  UserCheck,
  UserPlus,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatPhoneNumber } from '../../utils/helpers/format';

const RegisterPage = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Information
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    
    // Company Information
    company: '',
    companySize: '',
    industry: '',
    website: '',
    
    // Role Selection
    role: 'client' as 'client' | 'developer' | 'admin',
    skills: [] as string[],
    experience: '',
    portfolio: '',
    
    // Terms
    acceptTerms: false,
    acceptMarketing: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Skills options for developers
  const skillOptions = [
    'Frontend Development', 'Backend Development', 'Full Stack',
    'Mobile Development', 'UI/UX Design', 'DevOps',
    'Database Design', 'API Development', 'Cloud Architecture',
    'Machine Learning', 'Blockchain', 'Cybersecurity'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else if (name === 'skills') {
      const skill = value;
      setFormData(prev => ({
        ...prev,
        skills: prev.skills.includes(skill)
          ? prev.skills.filter(s => s !== skill)
          : [...prev.skills, skill]
      }));
    } else if (name === 'phone') {
      // Format phone number as user types
      setFormData(prev => ({
        ...prev,
        [name]: formatPhoneNumber(value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear errors when user starts typing
    if (error) setError('');
  };

  const validateStep = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        if (!formData.name.trim()) {
          setError('Please enter your full name');
          return false;
        }
        if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
          setError('Please enter a valid email address');
          return false;
        }
        if (formData.password.length < 8) {
          setError('Password must be at least 8 characters long');
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          return false;
        }
        return true;
        
      case 2:
        if (!formData.company.trim() && formData.role === 'client') {
          setError('Please enter your company name');
          return false;
        }
        if (formData.role === 'developer' && formData.skills.length === 0) {
          setError('Please select at least one skill');
          return false;
        }
        return true;
        
      case 3:
        if (!formData.acceptTerms) {
          setError('You must accept the Terms and Conditions');
          return false;
        }
        return true;
        
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1);
      setError('');
    }
  };

  const prevStep = () => {
    setStep(step - 1);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(step)) {
      return;
    }

    if (!formData.acceptTerms) {
      setError('You must accept the Terms and Conditions');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Prepare data for API
      const registrationData: any = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        phone: formData.phone || undefined,
      };

      // Add profile data based on role
      if (formData.role === 'client') {
        registrationData.profile = {
          company: formData.company,
          companySize: formData.companySize || undefined,
          industry: formData.industry || undefined,
          website: formData.website || undefined,
        };
      } else if (formData.role === 'developer') {
        registrationData.profile = {
          skills: formData.skills,
          experience: formData.experience || undefined,
          portfolio: formData.portfolio || undefined,
          company: formData.company || undefined,
        };
      }

      // Add preferences
      registrationData.preferences = {
        notifications: true,
        emailUpdates: formData.acceptMarketing,
        darkMode: false,
        language: 'en'
      };

      // Register the user
      await authService.register(registrationData);

      // Show success message
      let successMessage = 'Account created successfully!';
      
      if (formData.role === 'developer') {
        successMessage += ' Your developer account is pending admin approval. You will be notified once approved.';
      } else if (formData.role === 'admin') {
        successMessage += ' Admin registration requires manual approval. Please contact support.';
      } else {
        successMessage += ' Redirecting to your dashboard...';
      }

      setSuccess(successMessage);

      // Redirect based on role
      if (formData.role === 'client') {
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } else {
        // For developer/admin, show success message and redirect to login
        setTimeout(() => {
          router.push('/auth/login');
        }, 3000);
      }

    } catch (err: any) {
      console.error('Registration error:', err);
      
      let errorMessage = 'Registration failed. Please try again.';
      
      if (err.message?.includes('already exists') || err.message?.includes('duplicate')) {
        errorMessage = 'An account with this email already exists.';
      } else if (err.message?.includes('validation failed')) {
        errorMessage = 'Please check your information and try again.';
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getRoleDescription = (role: string) => {
    switch (role) {
      case 'client':
        return 'Hire developers, manage projects, and track progress';
      case 'developer':
        return 'Join our team, work on exciting projects, and build your portfolio';
      case 'admin':
        return 'Manage the platform, users, and system operations (requires approval)';
      default:
        return '';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'client': return Briefcase;
      case 'developer': return Code;
      case 'admin': return Shield;
      default: return User;
    }
  };

  const renderStepButtons = () => {
    return (
      <div className="flex justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
        {step > 1 ? (
          <button
            type="button"
            onClick={prevStep}
            disabled={loading}
            className="px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
        ) : (
          <div></div> // Empty div for spacing
        )}
        
        {step < 3 ? (
          <button
            type="button"
            onClick={nextStep}
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={loading || !formData.acceptTerms}
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                Creating Account...
              </>
            ) : (
              <>
                Complete Registration
                <UserCheck className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl"
      >
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex flex-col items-center">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-300
                  ${step === stepNumber 
                    ? 'bg-primary-500 text-white scale-110' 
                    : step > stepNumber
                    ? 'bg-green-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                  }
                `}>
                  {stepNumber}
                </div>
                <span className={`
                  text-sm font-medium transition-colors
                  ${step === stepNumber 
                    ? 'text-primary-600 dark:text-primary-400' 
                    : step > stepNumber
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-slate-500 dark:text-slate-500'
                  }
                `}>
                  {stepNumber === 1 ? 'Account' : stepNumber === 2 ? 'Details' : 'Review'}
                </span>
              </div>
            ))}
          </div>
          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${((step - 1) / 2) * 100}%` }}
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
            />
          </div>
        </div>

        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary-600 to-accent-500 rounded-2xl mb-4">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Join Ayonton Systems
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Create your account and start your journey with us
          </p>
        </div>

        {/* Error/Success Messages */}
        <AnimatePresence>
          {(error || success) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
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
        </AnimatePresence>

        {/* Main Form */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {/* Step 1: Basic Information */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-8"
                >
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                    Basic Information
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="John Doe"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="you@example.com"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    {/* Password */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Password *
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          required
                          minLength={8}
                          placeholder="••••••••"
                          className="w-full pl-12 pr-12 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Minimum 8 characters with letters and numbers
                      </p>
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Confirm Password *
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          required
                          placeholder="••••••••"
                          className="w-full pl-12 pr-12 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                        >
                          {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 123-4567"
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Role and Details */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-8"
                >
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                    Select Your Role & Details
                  </h2>

                  {/* Role Selection */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                      What best describes you? *
                    </label>
                    <div className="grid md:grid-cols-3 gap-4">
                      {(['client', 'developer', 'admin'] as const).map((role) => {
                        const Icon = getRoleIcon(role);
                        return (
                          <div
                            key={role}
                            onClick={() => {
                              setFormData(prev => ({ ...prev, role }));
                              if (role === 'admin') {
                                setError('Admin registration requires manual approval. Please contact support.');
                              } else {
                                setError('');
                              }
                            }}
                            className={`
                              p-6 rounded-xl border-2 cursor-pointer transition-all duration-300
                              ${formData.role === role
                                ? 'border-primary-500 bg-primary-500/5'
                                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                              }
                            `}
                          >
                            <div className="flex flex-col items-center text-center">
                              <div className={`
                                w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors
                                ${formData.role === role
                                  ? 'bg-primary-500 text-white'
                                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                                }
                              `}>
                                <Icon className="w-6 h-6" />
                              </div>
                              <h3 className="font-semibold text-slate-900 dark:text-white mb-2 capitalize">
                                {role}
                              </h3>
                              <p className="text-sm text-slate-600 dark:text-slate-400">
                                {getRoleDescription(role)}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Conditional Fields based on Role */}
                  {formData.role === 'client' && (
                    <div className="space-y-6 mb-8">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        Company Information
                      </h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Company Name *
                          </label>
                          <div className="relative">
                            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              required={formData.role === 'client'}
                              placeholder="Your Company Inc."
                              className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Company Size
                          </label>
                          <select
                            name="companySize"
                            value={formData.companySize}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                          >
                            <option value="">Select size</option>
                            <option value="1-10">1-10 employees</option>
                            <option value="11-50">11-50 employees</option>
                            <option value="51-200">51-200 employees</option>
                            <option value="201-500">201-500 employees</option>
                            <option value="501+">501+ employees</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {formData.role === 'developer' && (
                    <div className="space-y-6 mb-8">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        Developer Profile
                      </h3>
                      
                      {/* Skills */}
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                          Skills & Expertise * (Select at least one)
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {skillOptions.map((skill) => (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => handleChange({ 
                                target: { name: 'skills', value: skill } 
                              } as any)}
                              className={`
                                px-4 py-2 rounded-lg border transition-all duration-200
                                ${formData.skills.includes(skill)
                                  ? 'bg-primary-500 text-white border-primary-500'
                                  : 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-primary-500'
                                }
                              `}
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Experience */}
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Years of Experience
                          </label>
                          <select
                            name="experience"
                            value={formData.experience}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                          >
                            <option value="">Select experience</option>
                            <option value="0-1">0-1 years</option>
                            <option value="1-3">1-3 years</option>
                            <option value="3-5">3-5 years</option>
                            <option value="5-10">5-10 years</option>
                            <option value="10+">10+ years</option>
                          </select>
                        </div>

                        {/* Portfolio */}
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Portfolio/Website
                          </label>
                          <input
                            type="url"
                            name="portfolio"
                            value={formData.portfolio}
                            onChange={handleChange}
                            placeholder="https://yourportfolio.com"
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-900 dark:text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Note for Admin registration */}
                  {formData.role === 'admin' && (
                    <div className="mb-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                      <div className="flex items-start space-x-3">
                        <Shield className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm text-yellow-700 dark:text-yellow-400 font-medium">
                            Admin Registration Notice
                          </p>
                          <p className="text-sm text-yellow-600 dark:text-yellow-500 mt-1">
                            Admin accounts require manual approval. Your registration will be reviewed,
                            and you will be contacted for verification. In the meantime, you can explore
                            the platform with limited access.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Step 3: Review & Terms */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-8"
                >
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                    Review & Complete Registration
                  </h2>

                  {/* Review Summary */}
                  <div className="mb-8 bg-slate-50 dark:bg-slate-900/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                      Registration Summary
                    </h3>
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Name</p>
                          <p className="font-medium text-slate-900 dark:text-white">{formData.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
                          <p className="font-medium text-slate-900 dark:text-white">{formData.email}</p>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Role</p>
                          <p className="font-medium text-slate-900 dark:text-white capitalize">
                            {formData.role}
                          </p>
                        </div>
                        {formData.phone && (
                          <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Phone</p>
                            <p className="font-medium text-slate-900 dark:text-white">{formData.phone}</p>
                          </div>
                        )}
                      </div>
                      {formData.company && (
                        <div>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Company</p>
                          <p className="font-medium text-slate-900 dark:text-white">{formData.company}</p>
                        </div>
                      )}
                      {formData.role === 'developer' && formData.skills.length > 0 && (
                        <div>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Skills</p>
                          <p className="font-medium text-slate-900 dark:text-white">
                            {formData.skills.join(', ')}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="mb-8">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <div className="relative mt-1">
                        <input
                          type="checkbox"
                          name="acceptTerms"
                          checked={formData.acceptTerms}
                          onChange={handleChange}
                          required
                          className="sr-only"
                        />
                        <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                          formData.acceptTerms
                            ? 'bg-primary-500 border-primary-500'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {formData.acceptTerms && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          I agree to the{' '}
                          <Link href="/terms" className="text-primary-600 dark:text-primary-400 hover:underline">
                            Terms and Conditions
                          </Link>{' '}
                          and{' '}
                          <Link href="/privacy" className="text-primary-600 dark:text-primary-400 hover:underline">
                            Privacy Policy
                          </Link>
                        </span>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          By creating an account, you agree to our terms and privacy policy.
                        </p>
                      </div>
                    </label>
                  </div>

                  {/* Marketing Consent */}
                  <div className="mb-8">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <div className="relative mt-1">
                        <input
                          type="checkbox"
                          name="acceptMarketing"
                          checked={formData.acceptMarketing}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                          formData.acceptMarketing
                            ? 'bg-primary-500 border-primary-500'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {formData.acceptMarketing && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          I want to receive updates, newsletters, and promotional emails
                        </span>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          You can unsubscribe at any time from your account settings.
                        </p>
                      </div>
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            {renderStepButtons()}
          </form>
        </div>

        {/* Login Link */}
        <div className="mt-8 text-center">
          <p className="text-slate-600 dark:text-slate-400">
            Already have an account?{' '}
            <Link 
              href="/auth/login" 
              className="font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;