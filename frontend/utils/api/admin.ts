import api from './api';

export const adminAPI = {
  // User Management
  getUsers: (params?: any) => api.get('/admin/users', { params }),
  getUserById: (id: string) => api.get(`/admin/users/${id}`),
  createUser: (data: any) => api.post('/admin/users', data),
  updateUser: (id: string, data: any) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),
  bulkUpdateUsers: (data: any) => api.post('/admin/users/bulk-update', data),

  // Project Management
  getProjects: (params?: any) => api.get('/admin/projects', { params }),
  getProjectById: (id: string) => api.get(`/admin/projects/${id}`),
  updateProject: (id: string, data: any) => api.put(`/admin/projects/${id}`, data),
  assignTeam: (projectId: string, data: any) => api.post(`/admin/projects/${projectId}/assign`, data),
  updateProjectStatus: (projectId: string, status: string) => 
    api.put(`/admin/projects/${projectId}/status`, { status }),

  // Payment & Invoice Management
  getPayments: (params?: any) => api.get('/admin/payments', { params }),
  getPaymentById: (id: string) => api.get(`/admin/payments/${id}`),
  verifyPayment: (id: string) => api.post(`/admin/payments/${id}/verify`),
  refundPayment: (id: string, data: any) => api.post(`/admin/payments/${id}/refund`, data),
  createInvoice: (data: any) => api.post('/admin/invoices', data),
  sendInvoiceReminder: (id: string) => api.post(`/admin/invoices/${id}/reminder`),

  // Analytics
  getDashboardStats: () => api.get('/admin/dashboard/stats'),
  getRevenueAnalytics: (params: any) => api.get('/admin/analytics/revenue', { params }),
  getProjectAnalytics: (params: any) => api.get('/admin/analytics/projects', { params }),
  getUserAnalytics: (params: any) => api.get('/admin/analytics/users', { params }),

  // Services Management
  getServices: () => api.get('/admin/services'),
  createService: (data: any) => api.post('/admin/services', data),
  updateService: (id: string, data: any) => api.put(`/admin/services/${id}`, data),
  deleteService: (id: string) => api.delete(`/admin/services/${id}`),
  toggleServiceStatus: (id: string) => api.put(`/admin/services/${id}/toggle`),

  // System Management
  getSystemHealth: () => api.get('/admin/system/health'),
  getServerLogs: (params?: any) => api.get('/admin/system/logs', { params }),
  clearCache: () => api.post('/admin/system/clear-cache'),
  sendBulkEmail: (data: any) => api.post('/admin/email/bulk', data),
  backupDatabase: () => api.post('/admin/system/backup'),

  // Settings
  getSystemSettings: () => api.get('/admin/settings'),
  updateSystemSettings: (data: any) => api.put('/admin/settings', data),
  testEmailConfig: () => api.post('/admin/settings/test-email'),
  testPaymentGateway: (gateway: string) => api.post(`/admin/settings/test-payment/${gateway}`),
};