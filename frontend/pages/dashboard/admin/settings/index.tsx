'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Settings,
  User,
  Shield,
  Bell,
  Globe,
  Database,
  Key,
  Save,
  X,
  Check,
  AlertCircle,
  RefreshCw,
  Upload
} from 'lucide-react';
import { motion } from 'framer-motion';
import Topbar from '../../../../components/Dashboard/Topbar';
import Sidebar from '../../../../components/Dashboard/Sidebar';

interface SettingsSection {
  id: string;
  title: string;
  description: string;
  icon: any;
  fields: any[];
}

export default function AdminSettings() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeSection, setActiveSection] = useState('general');
  
  // Settings state
  const [settings, setSettings] = useState({
    // General Settings
    siteName: 'Ayonton Systems',
    siteDescription: 'World-Class System Development',
    adminEmail: 'admin@ayonton.com',
    timezone: 'Africa/Nairobi',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    language: 'en',
    
    // Security Settings
    twoFactorAuth: true,
    passwordExpiry: 90,
    maxLoginAttempts: 5,
    sessionTimeout: 30,
    ipWhitelist: [],
    forceSSL: true,
    
    // Notification Settings
    emailNotifications: true,
    projectUpdates: true,
    userActivity: true,
    systemAlerts: true,
    newsletter: false,
    
    // System Settings
    maintenanceMode: false,
    userRegistration: true,
    developerApplications: true,
    autoBackup: true,
    backupFrequency: 'daily',
    logRetention: 30,
    
    // API Settings
    apiEnabled: true,
    apiRateLimit: 100,
    webhookUrl: '',
    
    // Payment Settings
    currency: 'USD',
    taxRate: 0,
    invoicePrefix: 'AYO-',
    paymentMethods: ['card', 'mobile', 'bank'],
  });

  const sections: SettingsSection[] = [
    {
      id: 'general',
      title: 'General Settings',
      description: 'Basic system configuration',
      icon: Settings,
      fields: [
        { id: 'siteName', label: 'Site Name', type: 'text', required: true },
        { id: 'siteDescription', label: 'Site Description', type: 'textarea' },
        { id: 'adminEmail', label: 'Admin Email', type: 'email', required: true },
        { id: 'timezone', label: 'Timezone', type: 'select', options: [
          'Africa/Nairobi', 'UTC', 'America/New_York', 'Europe/London', 'Asia/Tokyo'
        ]},
        { id: 'dateFormat', label: 'Date Format', type: 'select', options: [
          'DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'
        ]},
        { id: 'timeFormat', label: 'Time Format', type: 'radio', options: [
          { value: '24h', label: '24 Hour' },
          { value: '12h', label: '12 Hour' }
        ]},
        { id: 'language', label: 'Language', type: 'select', options: [
          { value: 'en', label: 'English' },
          { value: 'sw', label: 'Swahili' },
          { value: 'fr', label: 'French' }
        ]},
      ]
    },
    {
      id: 'security',
      title: 'Security',
      description: 'Security and access control',
      icon: Shield,
      fields: [
        { id: 'twoFactorAuth', label: 'Enable 2FA', type: 'switch' },
        { id: 'passwordExpiry', label: 'Password Expiry (days)', type: 'number', min: 0, max: 365 },
        { id: 'maxLoginAttempts', label: 'Max Login Attempts', type: 'number', min: 1, max: 10 },
        { id: 'sessionTimeout', label: 'Session Timeout (minutes)', type: 'number', min: 5, max: 1440 },
        { id: 'forceSSL', label: 'Force SSL', type: 'switch' },
        { id: 'ipWhitelist', label: 'IP Whitelist', type: 'textarea', placeholder: 'Enter IPs separated by commas' },
      ]
    },
    {
      id: 'notifications',
      title: 'Notifications',
      description: 'Email and system notifications',
      icon: Bell,
      fields: [
        { id: 'emailNotifications', label: 'Email Notifications', type: 'switch' },
        { id: 'projectUpdates', label: 'Project Updates', type: 'switch' },
        { id: 'userActivity', label: 'User Activity Alerts', type: 'switch' },
        { id: 'systemAlerts', label: 'System Alerts', type: 'switch' },
        { id: 'newsletter', label: 'Newsletter Subscriptions', type: 'switch' },
      ]
    },
    {
      id: 'system',
      title: 'System',
      description: 'System operations and maintenance',
      icon: Database,
      fields: [
        { id: 'maintenanceMode', label: 'Maintenance Mode', type: 'switch' },
        { id: 'userRegistration', label: 'User Registration', type: 'switch' },
        { id: 'developerApplications', label: 'Developer Applications', type: 'switch' },
        { id: 'autoBackup', label: 'Auto Backup', type: 'switch' },
        { id: 'backupFrequency', label: 'Backup Frequency', type: 'select', options: [
          'hourly', 'daily', 'weekly', 'monthly'
        ]},
        { id: 'logRetention', label: 'Log Retention (days)', type: 'number', min: 1, max: 365 },
      ]
    },
    {
      id: 'api',
      title: 'API & Webhooks',
      description: 'API configuration and webhooks',
      icon: Globe,
      fields: [
        { id: 'apiEnabled', label: 'Enable API', type: 'switch' },
        { id: 'apiRateLimit', label: 'API Rate Limit (per minute)', type: 'number', min: 10, max: 1000 },
        { id: 'webhookUrl', label: 'Webhook URL', type: 'url', placeholder: 'https://example.com/webhook' },
      ]
    },
    {
      id: 'payments',
      title: 'Payments',
      description: 'Payment and billing settings',
      icon: Key,
      fields: [
        { id: 'currency', label: 'Currency', type: 'select', options: [
          'USD', 'EUR', 'GBP', 'KES', 'NGN'
        ]},
        { id: 'taxRate', label: 'Tax Rate (%)', type: 'number', min: 0, max: 100, step: 0.1 },
        { id: 'invoicePrefix', label: 'Invoice Prefix', type: 'text' },
        { id: 'paymentMethods', label: 'Payment Methods', type: 'multiselect', options: [
          { value: 'card', label: 'Credit/Debit Card' },
          { value: 'mobile', label: 'Mobile Money' },
          { value: 'bank', label: 'Bank Transfer' },
          { value: 'paypal', label: 'PayPal' },
        ]},
      ]
    }
  ];

  useEffect(() => {
    // Simulate loading settings
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (sectionId: string, fieldId: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      // Reset logic here
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'ayonton-settings.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <div className="flex h-screen items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      </div>
    );
  }

  const activeSectionData = sections.find(s => s.id === activeSection);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title="System Settings"
        subtitle="Configure system-wide settings and preferences"
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset
            </button>
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center"
            >
              <Upload className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        }
      />
      
      <main className="lg:pl-64 pt-20">
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                    System Settings
                  </h1>
                  <p className="text-slate-600 dark:text-slate-400 mt-2">
                    Manage system configuration and preferences
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  {saveSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-lg"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Settings saved successfully
                    </motion.div>
                  )}
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
              {/* Sidebar Navigation */}
              <div className="lg:col-span-1">
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      Settings Categories
                    </h3>
                  </div>
                  <div className="p-2">
                    {sections.map((section) => {
                      const Icon = section.icon;
                      return (
                        <button
                          key={section.id}
                          onClick={() => setActiveSection(section.id)}
                          className={`w-full flex items-center space-x-3 p-4 rounded-lg transition-colors text-left ${
                            activeSection === section.id
                              ? 'bg-gradient-to-r from-primary-500/10 to-accent-500/10 text-primary-600 dark:text-primary-400'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                          <div>
                            <div className="font-medium">{section.title}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              {section.description}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Settings Form */}
              <div className="lg:col-span-3">
                {activeSectionData && (
                  <motion.div
                    key={activeSectionData.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
                  >
                    <div className="flex items-center mb-6">
                      <div className="p-3 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-xl mr-4">
                        <activeSectionData.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                          {activeSectionData.title}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400">
                          {activeSectionData.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {activeSectionData.fields.map((field) => (
                        <div key={field.id} className="space-y-2">
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                            {field.label}
                            {field.required && <span className="text-red-500 ml-1">*</span>}
                          </label>
                          
                          {field.type === 'text' || field.type === 'email' || field.type === 'url' ? (
                            <input
                              type={field.type}
                              value={settings[field.id] || ''}
                              onChange={(e) => handleChange(activeSectionData.id, field.id, e.target.value)}
                              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                              placeholder={field.placeholder}
                              required={field.required}
                            />
                          ) : field.type === 'textarea' ? (
                            <textarea
                              value={settings[field.id] || ''}
                              onChange={(e) => handleChange(activeSectionData.id, field.id, e.target.value)}
                              rows={4}
                              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                              placeholder={field.placeholder}
                            />
                          ) : field.type === 'number' ? (
                            <input
                              type="number"
                              value={settings[field.id] || ''}
                              onChange={(e) => handleChange(activeSectionData.id, field.id, Number(e.target.value))}
                              min={field.min}
                              max={field.max}
                              step={field.step || 1}
                              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            />
                          ) : field.type === 'select' ? (
                            <select
                              value={settings[field.id] || ''}
                              onChange={(e) => handleChange(activeSectionData.id, field.id, e.target.value)}
                              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            >
                              <option value="">Select {field.label.toLowerCase()}</option>
                              {field.options.map((option: any) => (
                                <option key={option.value || option} value={option.value || option}>
                                  {option.label || option}
                                </option>
                              ))}
                            </select>
                          ) : field.type === 'multiselect' ? (
                            <div className="space-y-2">
                              {field.options.map((option: any) => (
                                <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={settings[field.id]?.includes(option.value) || false}
                                    onChange={(e) => {
                                      const current = settings[field.id] || [];
                                      const newValue = e.target.checked
                                        ? [...current, option.value]
                                        : current.filter((v: string) => v !== option.value);
                                      handleChange(activeSectionData.id, field.id, newValue);
                                    }}
                                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                                  />
                                  <span className="text-slate-700 dark:text-slate-300">
                                    {option.label}
                                  </span>
                                </label>
                              ))}
                            </div>
                          ) : field.type === 'radio' ? (
                            <div className="space-y-2">
                              {field.options.map((option: any) => (
                                <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                                  <input
                                    type="radio"
                                    name={field.id}
                                    value={option.value}
                                    checked={settings[field.id] === option.value}
                                    onChange={(e) => handleChange(activeSectionData.id, field.id, e.target.value)}
                                    className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                                  />
                                  <span className="text-slate-700 dark:text-slate-300">
                                    {option.label}
                                  </span>
                                </label>
                              ))}
                            </div>
                          ) : field.type === 'switch' ? (
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={settings[field.id] || false}
                                onChange={(e) => handleChange(activeSectionData.id, field.id, e.target.checked)}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                              <span className="ml-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                                {settings[field.id] ? 'Enabled' : 'Disabled'}
                              </span>
                            </label>
                          ) : null}
                          
                          {field.description && (
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {field.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Section Actions */}
                    <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-200 dark:border-slate-700">
                      <div className="text-sm text-slate-500 dark:text-slate-400">
                        Changes will be applied immediately
                      </div>
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center disabled:opacity-50"
                      >
                        {saving ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4 mr-2" />
                            Save {activeSectionData.title}
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Danger Zone */}
            <div className="mt-6">
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-red-700 dark:text-red-400 flex items-center">
                      <AlertCircle className="w-5 h-5 mr-2" />
                      Danger Zone
                    </h3>
                    <p className="text-red-600 dark:text-red-500 text-sm mt-1">
                      These actions are irreversible. Proceed with caution.
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to clear all system logs? This cannot be undone.')) {
                          // Clear logs logic
                        }
                      }}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    >
                      Clear System Logs
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to reset the entire system? This will delete all data.')) {
                          // Reset system logic
                        }
                      }}
                      className="px-4 py-2 border-2 border-red-500 text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      Reset System
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}