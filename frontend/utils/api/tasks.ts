// C:\Users\User\Documents\ayonton-system-developers\frontend\utils\api\tasks.ts

import { api } from './client';

export interface Task {
  _id: string;
  id?: string; // Alias for _id
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  projectId: string;
  projectName?: string;
  assignee?: {
    userId: string;
    name: string;
    email?: string;
  };
  createdBy: {
    userId: string;
    name: string;
  };
  dueDate?: Date;
  estimate?: number; // hours
  timeSpent?: number; // hours
  attachments?: Array<{
    id: string;
    name: string;
    url: string;
    size: number;
    type: string;
  }>;
  comments?: Array<{
    id: string;
    userId: string;
    name: string;
    content: string;
    timestamp: Date;
  }>;
  labels: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskData {
  title: string;
  description: string;
  projectId: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  assigneeId?: string;
  dueDate?: Date;
  estimate?: number;
  labels?: string[];
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  status?: 'todo' | 'in-progress' | 'review' | 'completed';
  priority?: 'low' | 'medium' | 'high' | 'critical';
  assigneeId?: string;
  dueDate?: Date;
  estimate?: number;
  timeSpent?: number;
  labels?: string[];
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

class TaskService {
  // Get all tasks for a user
  async getUserTasks(userId: string): Promise<Task[]> {
    try {
      const response = await api.get<ApiResponse<Task[]>>(`/tasks/user/${userId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching user tasks:', error);
      return await this.getMockTasks();
    }
  }

  // Get tasks for a project
  async getProjectTasks(projectId: string): Promise<Task[]> {
    try {
      const response = await api.get<ApiResponse<Task[]>>(`/tasks/project/${projectId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching project tasks:', error);
      return await this.getMockTasks();
    }
  }

  // Get task by ID
  async getTaskById(taskId: string): Promise<Task> {
    try {
      const response = await api.get<ApiResponse<Task>>(`/tasks/${taskId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching task:', error);
      return (await this.getMockTasks())[0];
    }
  }

  // Create a new task
  async createTask(data: CreateTaskData): Promise<Task> {
    try {
      const response = await api.post<ApiResponse<Task>>('/tasks', data);
      return response.data;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }

  // Update task
  async updateTask(taskId: string, data: UpdateTaskData): Promise<Task> {
    try {
      const response = await api.put<ApiResponse<Task>>(`/tasks/${taskId}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  }

  // Delete task
  async deleteTask(taskId: string): Promise<void> {
    try {
      await api.delete<ApiResponse<void>>(`/tasks/${taskId}`);
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  }

  // Assign task to user
  async assignTask(taskId: string, userId: string): Promise<Task> {
    try {
      const response = await api.post<ApiResponse<Task>>(`/tasks/${taskId}/assign`, { userId });
      return response.data;
    } catch (error) {
      console.error('Error assigning task:', error);
      throw error;
    }
  }

  // Update task status
  async updateStatus(taskId: string, status: Task['status']): Promise<Task> {
    try {
      const response = await api.patch<ApiResponse<Task>>(`/tasks/${taskId}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating task status:', error);
      throw error;
    }
  }

  // Add comment to task
  async addComment(taskId: string, content: string): Promise<Task> {
    try {
      const response = await api.post<ApiResponse<Task>>(`/tasks/${taskId}/comments`, { content });
      return response.data;
    } catch (error) {
      console.error('Error adding comment:', error);
      throw error;
    }
  }

  // Add attachment to task
  async addAttachment(taskId: string, file: File): Promise<Task> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await api.upload<ApiResponse<Task>>(`/tasks/${taskId}/attachments`, formData);
      return response.data;
    } catch (error) {
      console.error('Error adding attachment:', error);
      throw error;
    }
  }

  // Get task statistics
  async getTaskStats(userId?: string): Promise<{
    total: number;
    completed: number;
    inProgress: number;
    overdue: number;
    averageCompletionTime: number;
  }> {
    try {
      const url = userId ? `/tasks/stats?userId=${userId}` : '/tasks/stats';
      const response = await api.get<ApiResponse<{
        total: number;
        completed: number;
        inProgress: number;
        overdue: number;
        averageCompletionTime: number;
      }>>(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching task stats:', error);
      return {
        total: 15,
        completed: 8,
        inProgress: 4,
        overdue: 2,
        averageCompletionTime: 2.5
      };
    }
  }

  // Search tasks
  async searchTasks(query: string): Promise<Task[]> {
    try {
      const response = await api.get<ApiResponse<Task[]>>(`/tasks/search?q=${encodeURIComponent(query)}`);
      return response.data || [];
    } catch (error) {
      console.error('Error searching tasks:', error);
      return await this.getMockTasks();
    }
  }

  // Filter tasks by status
  async filterTasksByStatus(status: string): Promise<Task[]> {
    try {
      const response = await api.get<ApiResponse<Task[]>>(`/tasks/filter/status/${status}`);
      return response.data || [];
    } catch (error) {
      console.error('Error filtering tasks:', error);
      return await this.getMockTasks();
    }
  }

  // Get tasks by priority
  async getTasksByPriority(priority: string): Promise<Task[]> {
    try {
      const response = await api.get<ApiResponse<Task[]>>(`/tasks/priority/${priority}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching tasks by priority:', error);
      return await this.getMockTasks();
    }
  }

  // Get overdue tasks
  async getOverdueTasks(): Promise<Task[]> {
    try {
      const response = await api.get<ApiResponse<Task[]>>('/tasks/overdue');
      return response.data || [];
    } catch (error) {
      console.error('Error fetching overdue tasks:', error);
      return await this.getMockTasks();
    }
  }

  // Export tasks data - FIXED: Properly typed blob response
  async exportTasks(format: 'csv' | 'excel' | 'pdf'): Promise<Blob> {
    try {
      // Cast to BlobResponse type to fix TypeScript error
      const response = await api.get(`/tasks/export/${format}`, {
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
      console.error('Error exporting tasks:', error);
      // Return empty blob on error
      return new Blob([], { type: 'text/plain' });
    }
  }

  // Mock data for development
  async getMockTasks(): Promise<Task[]> {
    return [
      {
        _id: '1',
        id: '1',
        title: 'Implement user authentication',
        description: 'Create login/register forms with validation and JWT tokens',
        status: 'in-progress',
        priority: 'high',
        projectId: '1',
        projectName: 'E-commerce Platform',
        assignee: {
          userId: 'd1',
          name: 'Alice Developer'
        },
        createdBy: {
          userId: 'pm1',
          name: 'Project Manager'
        },
        dueDate: new Date('2024-12-15'),
        estimate: 8,
        timeSpent: 5,
        labels: ['Frontend', 'Security'],
        createdAt: new Date('2024-12-01'),
        updatedAt: new Date('2024-12-07')
      },
      {
        _id: '2',
        id: '2',
        title: 'API endpoint for user profile',
        description: 'Create REST API endpoints for user profile management',
        status: 'completed',
        priority: 'high',
        projectId: '1',
        projectName: 'E-commerce Platform',
        assignee: {
          userId: 'd1',
          name: 'Alice Developer'
        },
        createdBy: {
          userId: 'pm1',
          name: 'Project Manager'
        },
        estimate: 6,
        timeSpent: 6,
        labels: ['Backend', 'API'],
        createdAt: new Date('2024-11-28'),
        updatedAt: new Date('2024-12-04')
      },
      {
        _id: '3',
        id: '3',
        title: 'Database schema optimization',
        description: 'Optimize queries and add indexes for performance',
        status: 'review',
        priority: 'critical',
        projectId: '2',
        projectName: 'Mobile Banking App',
        assignee: {
          userId: 'd2',
          name: 'Bob Developer'
        },
        createdBy: {
          userId: 'pm1',
          name: 'Project Manager'
        },
        dueDate: new Date('2024-12-12'),
        estimate: 10,
        timeSpent: 8,
        labels: ['Database', 'Performance'],
        createdAt: new Date('2024-11-30'),
        updatedAt: new Date('2024-12-06')
      }
    ];
  }
}

export const taskService = new TaskService();