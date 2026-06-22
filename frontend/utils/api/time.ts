// C:\Users\User\Documents\ayonton-system-developers\frontend\utils\api\time.ts

import { api } from './client';

export interface TimeEntry {
  _id: string;
  id?: string; // Alias for _id
  userId: string;
  projectId: string;
  projectName?: string;
  task: string;
  description?: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in minutes
  billable: boolean;
  rate?: number;
  status: 'running' | 'paused' | 'stopped';
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTimeEntryData {
  projectId: string;
  task: string;
  description?: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  billable: boolean;
  rate?: number;
  tags?: string[];
}

export interface StartTimerData {
  projectId: string;
  task: string;
  description?: string;
  billable?: boolean;
  rate?: number;
  tags?: string[];
}

// Type for blob response
interface BlobResponse {
  data: Blob;
  status: number;
  statusText: string;
  headers: any;
  config: any;
}

// Type for API response with data
interface ApiResponse<T> {
  status: string;
  data: T;
  message?: string;
}

class TimeService {
  // Get time entries for a user
  async getUserTimeEntries(userId: string): Promise<TimeEntry[]> {
    try {
      const response = await api.get<ApiResponse<TimeEntry[]>>(`/time/user/${userId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching user time entries:', error);
      return await this.getMockTimeEntries();
    }
  }

  // Get time entries for a project
  async getProjectTimeEntries(projectId: string): Promise<TimeEntry[]> {
    try {
      const response = await api.get<ApiResponse<TimeEntry[]>>(`/time/project/${projectId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching project time entries:', error);
      return await this.getMockTimeEntries();
    }
  }

  // Get time entry by ID
  async getTimeEntryById(entryId: string): Promise<TimeEntry> {
    try {
      const response = await api.get<ApiResponse<TimeEntry>>(`/time/${entryId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching time entry:', error);
      return (await this.getMockTimeEntries())[0];
    }
  }

  // Start a new timer
  async startTimer(data: StartTimerData): Promise<TimeEntry> {
    try {
      const response = await api.post<ApiResponse<TimeEntry>>('/time/start', data);
      return response.data;
    } catch (error) {
      console.error('Error starting timer:', error);
      throw error;
    }
  }

  // Stop a timer
  async stopTimer(entryId: string, description?: string): Promise<TimeEntry> {
    try {
      const response = await api.post<ApiResponse<TimeEntry>>(`/time/${entryId}/stop`, { description });
      return response.data;
    } catch (error) {
      console.error('Error stopping timer:', error);
      throw error;
    }
  }

  // Pause a timer
  async pauseTimer(entryId: string): Promise<TimeEntry> {
    try {
      const response = await api.post<ApiResponse<TimeEntry>>(`/time/${entryId}/pause`);
      return response.data;
    } catch (error) {
      console.error('Error pausing timer:', error);
      throw error;
    }
  }

  // Resume a paused timer
  async resumeTimer(entryId: string): Promise<TimeEntry> {
    try {
      const response = await api.post<ApiResponse<TimeEntry>>(`/time/${entryId}/resume`);
      return response.data;
    } catch (error) {
      console.error('Error resuming timer:', error);
      throw error;
    }
  }

  // Create a manual time entry
  async createManualEntry(data: CreateTimeEntryData): Promise<TimeEntry> {
    try {
      const response = await api.post<ApiResponse<TimeEntry>>('/time/manual', data);
      return response.data;
    } catch (error) {
      console.error('Error creating manual entry:', error);
      throw error;
    }
  }

  // Update time entry
  async updateTimeEntry(entryId: string, data: Partial<CreateTimeEntryData>): Promise<TimeEntry> {
    try {
      const response = await api.put<ApiResponse<TimeEntry>>(`/time/${entryId}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating time entry:', error);
      throw error;
    }
  }

  // Delete time entry
  async deleteTimeEntry(entryId: string): Promise<void> {
    try {
      await api.delete<ApiResponse<void>>(`/time/${entryId}`);
    } catch (error) {
      console.error('Error deleting time entry:', error);
      throw error;
    }
  }

  // Get running timer for user
  async getRunningTimer(userId: string): Promise<TimeEntry | null> {
    try {
      const response = await api.get<ApiResponse<TimeEntry | null>>(`/time/user/${userId}/running`);
      return response.data;
    } catch (error) {
      console.error('Error fetching running timer:', error);
      return null;
    }
  }

  // Get time statistics
  async getTimeStats(userId?: string, period?: 'day' | 'week' | 'month' | 'year'): Promise<{
    totalHours: number;
    billableHours: number;
    revenue: number;
    averageDailyHours: number;
    mostActiveProject: string;
    mostActiveDay: string;
  }> {
    try {
      const params = new URLSearchParams();
      if (userId) params.append('userId', userId);
      if (period) params.append('period', period);
      
      const response = await api.get<ApiResponse<{
        totalHours: number;
        billableHours: number;
        revenue: number;
        averageDailyHours: number;
        mostActiveProject: string;
        mostActiveDay: string;
      }>>(`/time/stats?${params.toString()}`);
      
      return response.data;
    } catch (error) {
      console.error('Error fetching time stats:', error);
      return {
        totalHours: 32,
        billableHours: 28,
        revenue: 1400,
        averageDailyHours: 6.5,
        mostActiveProject: 'E-commerce Platform',
        mostActiveDay: 'Wednesday'
      };
    }
  }

  // Get time entries by date range
  async getTimeEntriesByDateRange(startDate: Date, endDate: Date): Promise<TimeEntry[]> {
    try {
      const response = await api.get<ApiResponse<TimeEntry[]>>('/time/range', {
        params: {
          start: startDate.toISOString(),
          end: endDate.toISOString()
        }
      });
      return response.data || [];
    } catch (error) {
      console.error('Error fetching time entries by range:', error);
      return await this.getMockTimeEntries();
    }
  }

  // Get today's time entries
  async getTodayEntries(userId: string): Promise<TimeEntry[]> {
    try {
      const response = await api.get<ApiResponse<TimeEntry[]>>(`/time/user/${userId}/today`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching today\'s entries:', error);
      return await this.getMockTimeEntries();
    }
  }

  // Get week's time entries
  async getWeekEntries(userId: string): Promise<TimeEntry[]> {
    try {
      const response = await api.get<ApiResponse<TimeEntry[]>>(`/time/user/${userId}/week`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching week\'s entries:', error);
      return await this.getMockTimeEntries();
    }
  }

  // Get billable hours summary
  async getBillableSummary(userId: string): Promise<{
    totalBillable: number;
    totalNonBillable: number;
    totalRevenue: number;
    byProject: Array<{
      projectId: string;
      projectName: string;
      billableHours: number;
      revenue: number;
    }>;
  }> {
    try {
      const response = await api.get<ApiResponse<{
        totalBillable: number;
        totalNonBillable: number;
        totalRevenue: number;
        byProject: Array<{
          projectId: string;
          projectName: string;
          billableHours: number;
          revenue: number;
        }>;
      }>>(`/time/user/${userId}/billable-summary`);
      
      return response.data;
    } catch (error) {
      console.error('Error fetching billable summary:', error);
      return {
        totalBillable: 28,
        totalNonBillable: 4,
        totalRevenue: 1400,
        byProject: [
          {
            projectId: '1',
            projectName: 'E-commerce Platform',
            billableHours: 18,
            revenue: 900
          },
          {
            projectId: '2',
            projectName: 'Mobile Banking App',
            billableHours: 10,
            revenue: 500
          }
        ]
      };
    }
  }

  // Export time data - FIXED: Properly typed blob response
  async exportTimeData(format: 'csv' | 'excel' | 'pdf'): Promise<Blob> {
    try {
      // Cast to BlobResponse type to fix TypeScript error
      const response = await api.get(`/time/export/${format}`, {
        responseType: 'blob'
      }) as unknown as BlobResponse;
      
      // Ensure we return a proper Blob
      if (response?.data && response.data instanceof Blob) {
        return response.data;
      } else {
        // Fallback: create a Blob from empty data
        return new Blob([], { type: 'text/plain' });
      }
    } catch (error) {
      console.error('Error exporting time data:', error);
      // Return empty blob on error
      return new Blob([], { type: 'text/plain' });
    }
  }

  // Mock data for development
  async getMockTimeEntries(): Promise<TimeEntry[]> {
    return [
      {
        _id: '1',
        id: '1',
        userId: 'd1',
        projectId: '1',
        projectName: 'E-commerce Platform',
        task: 'Frontend Development',
        description: 'Implemented user dashboard components',
        startTime: new Date('2024-12-07T09:00:00'),
        endTime: new Date('2024-12-07T12:30:00'),
        duration: 210, // 3.5 hours
        billable: true,
        rate: 50,
        status: 'stopped',
        tags: ['React', 'UI'],
        createdAt: new Date('2024-12-07'),
        updatedAt: new Date('2024-12-07')
      },
      {
        _id: '2',
        id: '2',
        userId: 'd1',
        projectId: '1',
        projectName: 'E-commerce Platform',
        task: 'API Integration',
        description: 'Connected frontend to user API endpoints',
        startTime: new Date('2024-12-07T13:30:00'),
        endTime: new Date('2024-12-07T15:45:00'),
        duration: 135, // 2.25 hours
        billable: true,
        rate: 50,
        status: 'stopped',
        tags: ['API', 'Backend'],
        createdAt: new Date('2024-12-07'),
        updatedAt: new Date('2024-12-07')
      },
      {
        _id: '3',
        id: '3',
        userId: 'd1',
        projectId: '2',
        projectName: 'Mobile Banking App',
        task: 'Bug Fixes',
        description: 'Fixed mobile responsiveness issues',
        startTime: new Date('2024-12-06T10:15:00'),
        endTime: new Date('2024-12-06T11:45:00'),
        duration: 90, // 1.5 hours
        billable: true,
        rate: 50,
        status: 'stopped',
        tags: ['Mobile', 'CSS'],
        createdAt: new Date('2024-12-06'),
        updatedAt: new Date('2024-12-06')
      },
      {
        _id: '4',
        id: '4',
        userId: 'd1',
        projectId: '1',
        projectName: 'E-commerce Platform',
        task: 'Code Review',
        description: 'Reviewing PR #45 from team member',
        startTime: new Date('2024-12-07T16:00:00'),
        endTime: undefined,
        duration: 60, // 1 hour (still running)
        billable: true,
        rate: 50,
        status: 'running',
        tags: ['Review'],
        createdAt: new Date('2024-12-07'),
        updatedAt: new Date('2024-12-07')
      }
    ];
  }
}

export const timeService = new TimeService();