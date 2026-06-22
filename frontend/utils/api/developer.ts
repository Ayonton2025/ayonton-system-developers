// utils/api/developer.ts
import { api } from './client';

export interface Project {
  id: string;
  name: string;
  description: string;
  client: string;
  status: 'planning' | 'in_progress' | 'review' | 'completed' | 'on_hold';
  progress: number;
  startDate: string;
  endDate?: string;
  budget: number;
  spent: number;
  team: string[];
  tasks: Task[];
  files: ProjectFile[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  projectName: string;
  assignee: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'blocked';
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimatedHours: number;
  loggedHours: number;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  comments: TaskComment[];
}

export interface TaskComment {
  id: string;
  userId: string;
  userName: string;
  comment: string;
  timestamp: string;
}

export interface ProjectFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
}

export interface TimeEntry {
  id: string;
  taskId: string;
  taskName: string;
  projectId: string;
  projectName: string;
  startTime: string;
  endTime?: string;
  duration: number; // in minutes
  description: string;
  billable: boolean;
  rate?: number;
}

export interface Timer {
  id: string;
  taskId: string;
  startTime: string;
  running: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  online: boolean;
  skills: string[];
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  recipientId: string;
  message: string;
  read: boolean;
  timestamp: string;
}

export interface ReportData {
  period: string;
  totalHours: number;
  billableHours: number;
  tasksCompleted: number;
  productivityScore: number;
  projects: Array<{
    name: string;
    hours: number;
    progress: number;
  }>;
}

export interface GitRepo {
  id: string;
  name: string;
  url: string;
  branch: string;
  lastCommit: string;
  lastCommitMessage: string;
}

export interface CodeSnippet {
  id: string;
  title: string;
  language: string;
  code: string;
  description: string;
  tags: string[];
}

export const developerAPI = {
  // Projects
  getMyProjects: async (params?: any): Promise<{ status: string; data: Project[] }> => {
    try {
      const response = await api.get<{ status: string; data: Project[] }>('/developer/projects', { params });
      return response;
    } catch (error: any) {
      console.error('Get my projects error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch projects.');
    }
  },

  getProjectDetails: async (id: string): Promise<{ status: string; data: Project }> => {
    try {
      const response = await api.get<{ status: string; data: Project }>(`/developer/projects/${id}`);
      return response;
    } catch (error: any) {
      console.error('Get project details error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch project details.');
    }
  },

  updateProjectProgress: async (id: string, data: any): Promise<{ status: string; message: string; data?: Project }> => {
    try {
      const response = await api.put<{ status: string; message: string; data?: Project }>(
        `/developer/projects/${id}/progress`,
        data
      );
      return response;
    } catch (error: any) {
      console.error('Update project progress error:', error);
      throw new Error(error.response?.data?.message || 'Failed to update project progress.');
    }
  },

  uploadProjectFile: async (id: string, file: File): Promise<{ status: string; message: string; data: ProjectFile }> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await api.post<{ status: string; message: string; data: ProjectFile }>(
        `/developer/projects/${id}/files`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      );
      return response;
    } catch (error: any) {
      console.error('Upload project file error:', error);
      throw new Error(error.response?.data?.message || 'Failed to upload project file.');
    }
  },

  // Tasks
  getMyTasks: async (params?: any): Promise<{ status: string; data: Task[] }> => {
    try {
      const response = await api.get<{ status: string; data: Task[] }>('/developer/tasks', { params });
      return response;
    } catch (error: any) {
      console.error('Get my tasks error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch tasks.');
    }
  },

  getTaskById: async (id: string): Promise<{ status: string; data: Task }> => {
    try {
      const response = await api.get<{ status: string; data: Task }>(`/developer/tasks/${id}`);
      return response;
    } catch (error: any) {
      console.error('Get task by id error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch task.');
    }
  },

  updateTaskStatus: async (id: string, status: string): Promise<{ status: string; message: string; data?: Task }> => {
    try {
      const response = await api.put<{ status: string; message: string; data?: Task }>(
        `/developer/tasks/${id}/status`,
        { status }
      );
      return response;
    } catch (error: any) {
      console.error('Update task status error:', error);
      throw new Error(error.response?.data?.message || 'Failed to update task status.');
    }
  },

  logTaskTime: async (id: string, data: any): Promise<{ status: string; message: string; data?: TimeEntry }> => {
    try {
      const response = await api.post<{ status: string; message: string; data?: TimeEntry }>(
        `/developer/tasks/${id}/time`,
        data
      );
      return response;
    } catch (error: any) {
      console.error('Log task time error:', error);
      throw new Error(error.response?.data?.message || 'Failed to log task time.');
    }
  },

  addTaskComment: async (id: string, comment: string): Promise<{ status: string; message: string; data?: TaskComment }> => {
    try {
      const response = await api.post<{ status: string; message: string; data?: TaskComment }>(
        `/developer/tasks/${id}/comments`,
        { comment }
      );
      return response;
    } catch (error: any) {
      console.error('Add task comment error:', error);
      throw new Error(error.response?.data?.message || 'Failed to add task comment.');
    }
  },

  // Time Tracking
  startTimer: async (data: any): Promise<{ status: string; message: string; data: Timer }> => {
    try {
      const response = await api.post<{ status: string; message: string; data: Timer }>(
        '/developer/time/start',
        data
      );
      return response;
    } catch (error: any) {
      console.error('Start timer error:', error);
      throw new Error(error.response?.data?.message || 'Failed to start timer.');
    }
  },

  stopTimer: async (timerId: string): Promise<{ status: string; message: string; data?: TimeEntry }> => {
    try {
      const response = await api.post<{ status: string; message: string; data?: TimeEntry }>(
        `/developer/time/${timerId}/stop`
      );
      return response;
    } catch (error: any) {
      console.error('Stop timer error:', error);
      throw new Error(error.response?.data?.message || 'Failed to stop timer.');
    }
  },

  getTimeEntries: async (params?: any): Promise<{ status: string; data: TimeEntry[] }> => {
    try {
      const response = await api.get<{ status: string; data: TimeEntry[] }>('/developer/time/entries', { params });
      return response;
    } catch (error: any) {
      console.error('Get time entries error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch time entries.');
    }
  },

  updateTimeEntry: async (id: string, data: any): Promise<{ status: string; message: string; data?: TimeEntry }> => {
    try {
      const response = await api.put<{ status: string; message: string; data?: TimeEntry }>(
        `/developer/time/entries/${id}`,
        data
      );
      return response;
    } catch (error: any) {
      console.error('Update time entry error:', error);
      throw new Error(error.response?.data?.message || 'Failed to update time entry.');
    }
  },

  deleteTimeEntry: async (id: string): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.delete<{ status: string; message: string }>(`/developer/time/entries/${id}`);
      return response;
    } catch (error: any) {
      console.error('Delete time entry error:', error);
      throw new Error(error.response?.data?.message || 'Failed to delete time entry.');
    }
  },

  // Reports
  getWeeklyReport: async (params?: any): Promise<{ status: string; data: ReportData }> => {
    try {
      const response = await api.get<{ status: string; data: ReportData }>('/developer/reports/weekly', { params });
      return response;
    } catch (error: any) {
      console.error('Get weekly report error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch weekly report.');
    }
  },

  getProductivityReport: async (params?: any): Promise<{ status: string; data: ReportData }> => {
    try {
      const response = await api.get<{ status: string; data: ReportData }>('/developer/reports/productivity', { params });
      return response;
    } catch (error: any) {
      console.error('Get productivity report error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch productivity report.');
    }
  },

  getProjectReport: async (projectId: string): Promise<{ status: string; data: ReportData }> => {
    try {
      const response = await api.get<{ status: string; data: ReportData }>(`/developer/reports/projects/${projectId}`);
      return response;
    } catch (error: any) {
      console.error('Get project report error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch project report.');
    }
  },

  exportTimeSheet: async (params?: any): Promise<Blob> => {
  try {
    // Note: Your 'api.get' method returns the data directly (not the full response)
    // For blob responses, we need to use the underlying axios instance
    const response = await fetch(`/developer/reports/export/timesheet?${new URLSearchParams(params).toString()}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error('Failed to export timesheet');
    }
    
    const blob = await response.blob();
    return blob;
  } catch (error: any) {
    console.error('Export timesheet error:', error);
    throw new Error(error.response?.data?.message || 'Failed to export timesheet.');
  }
},

  // Collaboration
  getTeamMembers: async (): Promise<{ status: string; data: TeamMember[] }> => {
    try {
      const response = await api.get<{ status: string; data: TeamMember[] }>('/developer/team');
      return response;
    } catch (error: any) {
      console.error('Get team members error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch team members.');
    }
  },

  sendMessage: async (data: any): Promise<{ status: string; message: string; data?: Message }> => {
    try {
      const response = await api.post<{ status: string; message: string; data?: Message }>(
        '/developer/messages',
        data
      );
      return response;
    } catch (error: any) {
      console.error('Send message error:', error);
      throw new Error(error.response?.data?.message || 'Failed to send message.');
    }
  },

  getMessages: async (params?: any): Promise<{ status: string; data: Message[] }> => {
    try {
      const response = await api.get<{ status: string; data: Message[] }>('/developer/messages', { params });
      return response;
    } catch (error: any) {
      console.error('Get messages error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch messages.');
    }
  },

  markMessageRead: async (id: string): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.put<{ status: string; message: string }>(`/developer/messages/${id}/read`);
      return response;
    } catch (error: any) {
      console.error('Mark message read error:', error);
      throw new Error(error.response?.data?.message || 'Failed to mark message as read.');
    }
  },

  // Developer Tools
  getAPIDocs: async (): Promise<{ status: string; data: { content: string } }> => {
    try {
      const response = await api.get<{ status: string; data: { content: string } }>('/developer/tools/docs');
      return response;
    } catch (error: any) {
      console.error('Get API docs error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch API documentation.');
    }
  },

  getGitRepos: async (): Promise<{ status: string; data: GitRepo[] }> => {
    try {
      const response = await api.get<{ status: string; data: GitRepo[] }>('/developer/tools/git');
      return response;
    } catch (error: any) {
      console.error('Get git repos error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch git repositories.');
    }
  },

  getCodeSnippets: async (): Promise<{ status: string; data: CodeSnippet[] }> => {
    try {
      const response = await api.get<{ status: string; data: CodeSnippet[] }>('/developer/tools/snippets');
      return response;
    } catch (error: any) {
      console.error('Get code snippets error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch code snippets.');
    }
  },

  getDevelopmentEnvironment: async (): Promise<{ status: string; data: { url: string; credentials?: any } }> => {
    try {
      const response = await api.get<{ status: string; data: { url: string; credentials?: any } }>('/developer/tools/environment');
      return response;
    } catch (error: any) {
      console.error('Get development environment error:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch development environment.');
    }
  },
};

export default developerAPI;