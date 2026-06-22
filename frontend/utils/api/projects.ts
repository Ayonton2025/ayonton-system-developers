// C:\Users\User\Documents\ayonton-system-developers\frontend\utils\api\projects.ts

import { api, API_ENDPOINTS } from './client';

export interface Project {
  _id: string;
  id?: string; // Alias for _id
  title: string;
  description: string;
  status: 'draft' | 'active' | 'completed' | 'on-hold';
  client: {
    userId: string;
    name: string;
    email: string;
    company?: string;
  };
  budget: {
    amount: number;
    currency: string;
    paymentPlan: 'one-time' | 'milestone' | 'subscription';
  };
  timeline: {
    startDate?: Date;
    endDate?: Date;
    milestones: Array<{
      title: string;
      status: 'pending' | 'in-progress' | 'completed' | 'paid';
      dueDate: Date;
      amount: number;
    }>;
  };
  team: Array<{
    userId: string;
    name: string;
    role: string;
  }>;
  technologies: string[];
  progress: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProjectData {
  title: string;
  description: string;
  clientId: string;
  budget: {
    amount: number;
    currency: string;
    paymentPlan: 'one-time' | 'milestone' | 'subscription';
  };
  timeline: {
    startDate?: Date;
    endDate?: Date;
    milestones: Array<{
      title: string;
      dueDate: Date;
      amount: number;
    }>;
  };
  technologies: string[];
}

export interface UpdateProjectData {
  title?: string;
  description?: string;
  status?: 'draft' | 'active' | 'completed' | 'on-hold';
  budget?: {
    amount?: number;
    currency?: string;
    paymentPlan?: 'one-time' | 'milestone' | 'subscription';
  };
  timeline?: {
    startDate?: Date;
    endDate?: Date;
    milestones?: Array<{
      title: string;
      status?: 'pending' | 'in-progress' | 'completed' | 'paid';
      dueDate?: Date;
      amount?: number;
    }>;
  };
  technologies?: string[];
}

// Type for blob response
interface BlobResponse {
  data: Blob;
  status: number;
  statusText: string;
  headers: any;
  config: any;
}

class ProjectService {
  // Get all projects (admin only)
  async getAllProjects(): Promise<Project[]> {
    try {
      const response = await api.get<{ status: string; data: Project[] }>(API_ENDPOINTS.PROJECTS.LIST);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching all projects:', error);
      return await this.getMockProjects();
    }
  }

  // Get projects for a specific user
  async getUserProjects(userId: string): Promise<Project[]> {
    try {
      const response = await api.get<{ status: string; data: Project[] }>(`${API_ENDPOINTS.PROJECTS.LIST}/user/${userId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching user projects:', error);
      return await this.getMockProjects();
    }
  }

  // Get client's projects
  async getClientProjects(clientId: string): Promise<Project[]> {
    try {
      const response = await api.get<{ status: string; data: Project[] }>(`${API_ENDPOINTS.PROJECTS.LIST}/client/${clientId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching client projects:', error);
      return await this.getMockProjects();
    }
  }

  // Get project by ID
  async getProjectById(projectId: string): Promise<Project> {
    try {
      const response = await api.get<{ status: string; data: Project }>(API_ENDPOINTS.PROJECTS.DETAILS(projectId));
      return response.data;
    } catch (error) {
      console.error('Error fetching project:', error);
      return (await this.getMockProjects())[0];
    }
  }

  // Create a new project
  async createProject(data: CreateProjectData): Promise<Project> {
    try {
      const response = await api.post<{ status: string; data: Project }>(API_ENDPOINTS.PROJECTS.CREATE, data);
      return response.data;
    } catch (error) {
      console.error('Error creating project:', error);
      throw error;
    }
  }

  // Update project
  async updateProject(projectId: string, data: UpdateProjectData): Promise<Project> {
    try {
      const response = await api.put<{ status: string; data: Project }>(API_ENDPOINTS.PROJECTS.UPDATE(projectId), data);
      return response.data;
    } catch (error) {
      console.error('Error updating project:', error);
      throw error;
    }
  }

  // Delete project
  async deleteProject(projectId: string): Promise<void> {
    try {
      await api.delete<{ status: string; message: string }>(API_ENDPOINTS.PROJECTS.DETAILS(projectId));
    } catch (error) {
      console.error('Error deleting project:', error);
      throw error;
    }
  }

  // Assign team member to project
  async assignTeamMember(projectId: string, userId: string, role: string): Promise<Project> {
    try {
      const response = await api.post<{ status: string; data: Project }>(`${API_ENDPOINTS.PROJECTS.DETAILS(projectId)}/team`, {
        userId,
        role
      });
      return response.data;
    } catch (error) {
      console.error('Error assigning team member:', error);
      throw error;
    }
  }

  // Remove team member from project
  async removeTeamMember(projectId: string, userId: string): Promise<Project> {
    try {
      const response = await api.delete<{ status: string; data: Project }>(`${API_ENDPOINTS.PROJECTS.DETAILS(projectId)}/team/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error removing team member:', error);
      throw error;
    }
  }

  // Update project progress
  async updateProgress(projectId: string, progress: number): Promise<Project> {
    try {
      const response = await api.patch<{ status: string; data: Project }>(`${API_ENDPOINTS.PROJECTS.DETAILS(projectId)}/progress`, { progress });
      return response.data;
    } catch (error) {
      console.error('Error updating progress:', error);
      throw error;
    }
  }

  // Get project statistics
  async getProjectStats(): Promise<{
    total: number;
    active: number;
    completed: number;
    onHold: number;
    revenue: number;
  }> {
    try {
      const response = await api.get<{ status: string; data: {
        total: number;
        active: number;
        completed: number;
        onHold: number;
        revenue: number;
      } }>(`${API_ENDPOINTS.PROJECTS.LIST}/stats`);
      return response.data;
    } catch (error) {
      console.error('Error fetching project stats:', error);
      return {
        total: 12,
        active: 8,
        completed: 3,
        onHold: 1,
        revenue: 45000
      };
    }
  }

  // Search projects
  async searchProjects(query: string): Promise<Project[]> {
    try {
      const response = await api.get<{ status: string; data: Project[] }>(`${API_ENDPOINTS.PROJECTS.LIST}/search?q=${encodeURIComponent(query)}`);
      return response.data || [];
    } catch (error) {
      console.error('Error searching projects:', error);
      return await this.getMockProjects();
    }
  }

  // Filter projects by status
  async filterProjectsByStatus(status: string): Promise<Project[]> {
    try {
      const response = await api.get<{ status: string; data: Project[] }>(`${API_ENDPOINTS.PROJECTS.LIST}/filter/status/${status}`);
      return response.data || [];
    } catch (error) {
      console.error('Error filtering projects:', error);
      return await this.getMockProjects();
    }
  }

  // Get recent projects
  async getRecentProjects(limit: number = 5): Promise<Project[]> {
    try {
      const response = await api.get<{ status: string; data: Project[] }>(`${API_ENDPOINTS.PROJECTS.LIST}/recent?limit=${limit}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching recent projects:', error);
      return await this.getMockProjects();
    }
  }

  // Export projects data - FIXED: Properly typed blob response
  async exportProjects(format: 'csv' | 'excel' | 'pdf'): Promise<Blob> {
    try {
      // Cast to BlobResponse type to fix TypeScript error
      const response = await api.get(`${API_ENDPOINTS.PROJECTS.LIST}/export/${format}`, {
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
      console.error('Error exporting projects:', error);
      // Return empty blob on error
      return new Blob([], { type: 'text/plain' });
    }
  }

  // Mock data for development
  async getMockProjects(): Promise<Project[]> {
    return [
      {
        _id: '1',
        id: '1',
        title: 'E-commerce Platform',
        description: 'Full-featured online shopping platform',
        status: 'active',
        client: {
          userId: 'c1',
          name: 'John Client',
          email: 'john@example.com',
          company: 'Retail Corp'
        },
        budget: {
          amount: 15000,
          currency: 'USD',
          paymentPlan: 'milestone'
        },
        timeline: {
          startDate: new Date('2024-11-01'),
          endDate: new Date('2025-02-28'),
          milestones: [
            {
              title: 'Design Phase',
              status: 'completed',
              dueDate: new Date('2024-11-15'),
              amount: 3000
            },
            {
              title: 'Development Phase 1',
              status: 'in-progress',
              dueDate: new Date('2024-12-15'),
              amount: 5000
            },
            {
              title: 'Development Phase 2',
              status: 'pending',
              dueDate: new Date('2025-01-15'),
              amount: 5000
            },
            {
              title: 'Testing & Deployment',
              status: 'pending',
              dueDate: new Date('2025-02-15'),
              amount: 2000
            }
          ]
        },
        team: [
          { userId: 'd1', name: 'Alice Developer', role: 'Frontend' },
          { userId: 'd2', name: 'Bob Developer', role: 'Backend' }
        ],
        technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
        progress: 40,
        createdAt: new Date('2024-10-15'),
        updatedAt: new Date('2024-12-07')
      },
      {
        _id: '2',
        id: '2',
        title: 'Mobile Banking App',
        description: 'Secure mobile banking application',
        status: 'active',
        client: {
          userId: 'c2',
          name: 'Jane Banker',
          email: 'jane@bank.com',
          company: 'FinTech Bank'
        },
        budget: {
          amount: 25000,
          currency: 'USD',
          paymentPlan: 'milestone'
        },
        timeline: {
          startDate: new Date('2024-10-01'),
          endDate: new Date('2025-03-31'),
          milestones: [
            {
              title: 'Requirements Analysis',
              status: 'completed',
              dueDate: new Date('2024-10-15'),
              amount: 5000
            },
            {
              title: 'UI/UX Design',
              status: 'completed',
              dueDate: new Date('2024-11-15'),
              amount: 5000
            },
            {
              title: 'Core Development',
              status: 'in-progress',
              dueDate: new Date('2025-01-15'),
              amount: 10000
            },
            {
              title: 'Security Implementation',
              status: 'pending',
              dueDate: new Date('2025-02-28'),
              amount: 5000
            }
          ]
        },
        team: [
          { userId: 'd3', name: 'Charlie Developer', role: 'Mobile' },
          { userId: 'd4', name: 'Diana Developer', role: 'Security' }
        ],
        technologies: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
        progress: 55,
        createdAt: new Date('2024-09-20'),
        updatedAt: new Date('2024-12-05')
      }
    ];
  }
}

export const projectService = new ProjectService();