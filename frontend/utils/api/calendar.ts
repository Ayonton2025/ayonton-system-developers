// utils/api/calendar.ts
import { api } from './client';

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  start: Date;
  end: Date;
  type: 'meeting' | 'deadline' | 'milestone' | 'reminder' | 'other';
  project?: string;
  attendees: string[];
  location?: string;
  onlineMeeting?: boolean;
  status: 'scheduled' | 'completed' | 'cancelled';
  color: string;
}

export interface EventResponse {
  status: string;
  message?: string;
  data: CalendarEvent | CalendarEvent[];
}

export interface CreateEventData {
  title: string;
  description: string;
  start: Date;
  end: Date;
  type: 'meeting' | 'deadline' | 'milestone' | 'reminder' | 'other';
  projectId?: string;
  attendees: string[];
  location?: string;
  onlineMeeting?: boolean;
  color?: string;
}

export interface UpdateEventData {
  title?: string;
  description?: string;
  start?: Date;
  end?: Date;
  type?: 'meeting' | 'deadline' | 'milestone' | 'reminder' | 'other';
  projectId?: string;
  attendees?: string[];
  location?: string;
  onlineMeeting?: boolean;
  status?: 'scheduled' | 'completed' | 'cancelled';
  color?: string;
}

export const calendarService = {
  // Get all events
  getEvents: async (params?: {
    startDate?: Date;
    endDate?: Date;
    projectId?: string;
    type?: string;
  }): Promise<EventResponse> => {
    try {
      // Convert Date objects to ISO strings if they exist
      const queryParams = params ? {
        ...params,
        startDate: params.startDate?.toISOString(),
        endDate: params.endDate?.toISOString()
      } : {};
      
      const response = await api.get<EventResponse>('/api/calendar/events', { params: queryParams });
      return response;
    } catch (error: any) {
      console.error('Get events error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch events.');
    }
  },

  // Get single event
  getEvent: async (id: string): Promise<EventResponse> => {
    try {
      const response = await api.get<EventResponse>(`/api/calendar/events/${id}`);
      return response;
    } catch (error: any) {
      console.error('Get event error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch event.');
    }
  },

  // Create new event
  createEvent: async (data: CreateEventData): Promise<EventResponse> => {
    try {
      // Convert Date objects to ISO strings
      const eventData = {
        ...data,
        start: data.start.toISOString(),
        end: data.end.toISOString(),
      };
      
      const response = await api.post<EventResponse>('/api/calendar/events', eventData);
      return response;
    } catch (error: any) {
      console.error('Create event error:', error);
      throw new Error(error.response?.data?.message || 'Failed to create event.');
    }
  },

  // Update event
  updateEvent: async (id: string, data: UpdateEventData): Promise<EventResponse> => {
    try {
      // Convert Date objects to ISO strings if they exist
      const eventData = {
        ...data,
        start: data.start?.toISOString(),
        end: data.end?.toISOString(),
      };
      
      const response = await api.put<EventResponse>(`/api/calendar/events/${id}`, eventData);
      return response;
    } catch (error: any) {
      console.error('Update event error:', error);
      throw new Error(error.response?.data?.message || 'Failed to update event.');
    }
  },

  // Delete event
  deleteEvent: async (id: string): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.delete<{ status: string; message: string }>(`/api/calendar/events/${id}`);
      return response;
    } catch (error: any) {
      console.error('Delete event error:', error);
      throw new Error(error.response?.data?.message || 'Failed to delete event.');
    }
  },

  // Get upcoming events
  getUpcomingEvents: async (limit: number = 10): Promise<EventResponse> => {
    try {
      const response = await api.get<EventResponse>('/api/calendar/events/upcoming', {
        params: { limit }
      });
      return response;
    } catch (error: any) {
      console.error('Get upcoming events error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch upcoming events.');
    }
  },

  // Update event status
  updateEventStatus: async (id: string, status: 'scheduled' | 'completed' | 'cancelled'): Promise<EventResponse> => {
    try {
      const response = await api.patch<EventResponse>(`/api/calendar/events/${id}/status`, { status });
      return response;
    } catch (error: any) {
      console.error('Update event status error:', error);
      throw new Error(error.response?.data?.message || 'Failed to update event status.');
    }
  },

  // Share calendar
  shareCalendar: async (email: string, permission: 'view' | 'edit'): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.post<{ status: string; message: string }>('/api/calendar/share', {
        email,
        permission
      });
      return response;
    } catch (error: any) {
      console.error('Share calendar error:', error);
      throw new Error(error.response?.data?.message || 'Failed to share calendar.');
    }
  },

  // Export calendar (ICS format)
  exportCalendar: async (format: 'ics' | 'json' = 'ics'): Promise<{ status: string; data: { url: string } }> => {
    try {
      const response = await api.get<{ status: string; data: { url: string } }>('/api/calendar/export', {
        params: { format }
      });
      return response;
    } catch (error: any) {
      console.error('Export calendar error:', error);
      throw new Error(error.response?.data?.message || 'Failed to export calendar.');
    }
  },

  // Import events
  importEvents: async (file: File, format: 'ics' | 'csv'): Promise<{ status: string; message: string; data: { imported: number; failed: number } }> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('format', format);
      
      const response = await api.post<{ status: string; message: string; data: { imported: number; failed: number } }>(
        '/api/calendar/import',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response;
    } catch (error: any) {
      console.error('Import events error:', error);
      throw new Error(error.response?.data?.message || 'Failed to import events.');
    }
  },
};

export default calendarService;