// utils/api/dashboard.ts
import { api, API_ENDPOINTS } from './client';

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  pendingPayments: number;
  totalRevenue: number;
  monthlyRevenue: number;
  notifications: number;
  unreadMessages: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'in_progress' | 'review' | 'completed' | 'on_hold';
  progress: number;
  startDate: string;
  endDate?: string;
  budget: number;
  spent: number;
  team: string[];
  client: string;
}

export interface Invoice {
  id: string;
  number: string;
  client: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  dueDate: string;
  issuedDate: string;
  project: string;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  details?: string;
  icon: string;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: string;
  link?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  start: string;
  end: string;
  type: 'meeting' | 'deadline' | 'milestone' | 'reminder';
  project?: string;
  attendees: string[];
  color: string;
}

export const dashboardAPI = {
  // Client Dashboard
  getClientStats: async (): Promise<{ status: string; data: DashboardStats }> => {
    try {
      const response = await api.get<{ status: string; data: DashboardStats }>('/dashboard/client/stats');
      return response;
    } catch (error: any) {
      console.error('Get client stats error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch client dashboard stats.');
    }
  },

  getClientProjects: async (params?: any): Promise<{ status: string; data: Project[] }> => {
    try {
      const response = await api.get<{ status: string; data: Project[] }>('/dashboard/client/projects', { params });
      return response;
    } catch (error: any) {
      console.error('Get client projects error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch client projects.');
    }
  },

  getClientInvoices: async (params?: any): Promise<{ status: string; data: Invoice[] }> => {
    try {
      const response = await api.get<{ status: string; data: Invoice[] }>('/dashboard/client/invoices', { params });
      return response;
    } catch (error: any) {
      console.error('Get client invoices error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch client invoices.');
    }
  },

  getClientMessages: async (params?: any): Promise<{ status: string; data: any[] }> => {
    try {
      const response = await api.get<{ status: string; data: any[] }>('/dashboard/client/messages', { params });
      return response;
    } catch (error: any) {
      console.error('Get client messages error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch client messages.');
    }
  },

  // Admin Dashboard
  getAdminStats: async (): Promise<{ status: string; data: DashboardStats }> => {
    try {
      const response = await api.get<{ status: string; data: DashboardStats }>('/dashboard/admin/stats');
      return response;
    } catch (error: any) {
      console.error('Get admin stats error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch admin dashboard stats.');
    }
  },

  getAdminActivity: async (params?: any): Promise<{ status: string; data: Activity[] }> => {
    try {
      const response = await api.get<{ status: string; data: Activity[] }>('/dashboard/admin/activity', { params });
      return response;
    } catch (error: any) {
      console.error('Get admin activity error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch admin activity.');
    }
  },

  getAdminAlerts: async (): Promise<{ status: string; data: Notification[] }> => {
    try {
      const response = await api.get<{ status: string; data: Notification[] }>('/dashboard/admin/alerts');
      return response;
    } catch (error: any) {
      console.error('Get admin alerts error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch admin alerts.');
    }
  },

  // Developer Dashboard
  getDeveloperStats: async (): Promise<{ status: string; data: DashboardStats }> => {
    try {
      const response = await api.get<{ status: string; data: DashboardStats }>('/dashboard/developer/stats');
      return response;
    } catch (error: any) {
      console.error('Get developer stats error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch developer dashboard stats.');
    }
  },

  getDeveloperActivity: async (params?: any): Promise<{ status: string; data: Activity[] }> => {
    try {
      const response = await api.get<{ status: string; data: Activity[] }>('/dashboard/developer/activity', { params });
      return response;
    } catch (error: any) {
      console.error('Get developer activity error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch developer activity.');
    }
  },

  getDeveloperNotifications: async (): Promise<{ status: string; data: Notification[] }> => {
    try {
      const response = await api.get<{ status: string; data: Notification[] }>('/dashboard/developer/notifications');
      return response;
    } catch (error: any) {
      console.error('Get developer notifications error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch developer notifications.');
    }
  },

  // Common
  getNotifications: async (): Promise<{ status: string; data: Notification[] }> => {
    try {
      const response = await api.get<{ status: string; data: Notification[] }>('/dashboard/notifications');
      return response;
    } catch (error: any) {
      console.error('Get notifications error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch notifications.');
    }
  },

  markNotificationRead: async (id: string): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.put<{ status: string; message: string }>(`/dashboard/notifications/${id}/read`);
      return response;
    } catch (error: any) {
      console.error('Mark notification read error:', error);
      throw new Error(error.response?.data?.message || 'Failed to mark notification as read.');
    }
  },

  markAllNotificationsRead: async (): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.post<{ status: string; message: string }>('/dashboard/notifications/read-all');
      return response;
    } catch (error: any) {
      console.error('Mark all notifications read error:', error);
      throw new Error(error.response?.data?.message || 'Failed to mark all notifications as read.');
    }
  },

  getCalendarEvents: async (params?: any): Promise<{ status: string; data: CalendarEvent[] }> => {
    try {
      const response = await api.get<{ status: string; data: CalendarEvent[] }>('/dashboard/calendar/events', { params });
      return response;
    } catch (error: any) {
      console.error('Get calendar events error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch calendar events.');
    }
  },

  createCalendarEvent: async (data: any): Promise<{ status: string; data: CalendarEvent; message?: string }> => {
    try {
      const response = await api.post<{ status: string; data: CalendarEvent; message?: string }>('/dashboard/calendar/events', data);
      return response;
    } catch (error: any) {
      console.error('Create calendar event error:', error);
      throw new Error(error.response?.data?.message || 'Failed to create calendar event.');
    }
  },

  updateCalendarEvent: async (id: string, data: any): Promise<{ status: string; data: CalendarEvent; message?: string }> => {
    try {
      const response = await api.put<{ status: string; data: CalendarEvent; message?: string }>(`/dashboard/calendar/events/${id}`, data);
      return response;
    } catch (error: any) {
      console.error('Update calendar event error:', error);
      throw new Error(error.response?.data?.message || 'Failed to update calendar event.');
    }
  },

  deleteCalendarEvent: async (id: string): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.delete<{ status: string; message: string }>(`/dashboard/calendar/events/${id}`);
      return response;
    } catch (error: any) {
      console.error('Delete calendar event error:', error);
      throw new Error(error.response?.data?.message || 'Failed to delete calendar event.');
    }
  },
};

export default dashboardAPI;