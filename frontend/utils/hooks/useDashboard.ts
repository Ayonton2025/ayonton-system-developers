// C:\Users\User\Documents\ayonton-system-developers\frontend\utils\hooks\useDashboard.ts

import { useState, useEffect, useCallback } from 'react';
import { authService, User } from '../api/auth';
import { projectService, Project } from '../api/projects';
import { taskService, Task } from '../api/tasks';
import { timeService, TimeEntry } from '../api/time';


interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects?: number; // Added for client role
  completedTasks: number;
  pendingTasks: number;
  totalHours: number;
  billableHours: number;
  revenue: number;
}

interface RecentActivity {
  id: string;
  type: 'project' | 'task' | 'time' | 'payment';
  action: string;
  timestamp: Date;
  user?: string;
  projectName?: string;
}

interface UseDashboardProps {
  role?: 'admin' | 'developer' | 'client';
}

export const useDashboard = ({ role = 'client' }: UseDashboardProps = {}) => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    activeProjects: 0,
    completedTasks: 0,
    pendingTasks: 0,
    totalHours: 0,
    billableHours: 0,
    revenue: 0
  });
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([]);

  // Fetch dashboard data based on user role
  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const user = authService.getCurrentUser();
      if (!user) {
        throw new Error('User not authenticated');
      }

      // Get user ID - use id property from User interface
      const userId = user.id;
      if (!userId) {
        throw new Error('User ID not found');
      }

      // Fetch data based on role
      switch (role) {
        case 'admin':
          await fetchAdminData();
          break;
        case 'developer':
          await fetchDeveloperData(userId);
          break;
        case 'client':
          await fetchClientData(userId);
          break;
      }

      // Fetch recent activities
      await fetchRecentActivities();
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set mock data on error
      await setMockData();
    } finally {
      setLoading(false);
    }
  }, [role]);

  const fetchAdminData = async () => {
    try {
      // Fetch all projects
      const allProjects = await projectService.getAllProjects();
      setProjects(allProjects);

      // Calculate stats
      const activeProjects = allProjects.filter((p) => p.status === 'active').length;
      
      setStats(prev => ({
        ...prev,
        totalProjects: allProjects.length,
        activeProjects
      }));
    } catch (error) {
      console.error('Error fetching admin data:', error);
      throw error;
    }
  };

  const fetchDeveloperData = async (userId: string) => {
    try {
      // Fetch assigned projects
      const devProjects = await projectService.getUserProjects(userId);
      setProjects(devProjects);

      // Fetch developer's tasks
      const devTasks = await taskService.getUserTasks(userId);
      setTasks(devTasks);

      // Fetch time entries
      const entries = await timeService.getUserTimeEntries(userId);
      setTimeEntries(entries);

      // Calculate stats
      const completedTasks = devTasks.filter((t) => t.status === 'completed').length;
      const totalHours = entries.reduce((sum: number, entry) => sum + entry.duration, 0) / 60;
      const billableHours = entries
        .filter((e) => e.billable)
        .reduce((sum: number, entry) => sum + entry.duration, 0) / 60;
      const revenue = entries
        .filter((e) => e.billable)
        .reduce((sum: number, entry) => sum + (entry.duration / 60) * (entry.rate || 50), 0);

      setStats(prev => ({
        ...prev,
        totalProjects: devProjects.length,
        activeProjects: devProjects.filter((p) => p.status === 'active').length,
        completedTasks,
        pendingTasks: devTasks.length - completedTasks,
        totalHours,
        billableHours,
        revenue
      }));
    } catch (error) {
      console.error('Error fetching developer data:', error);
      throw error;
    }
  };

  const fetchClientData = async (userId: string) => {
    try {
      // Fetch client's projects
      const clientProjects = await projectService.getClientProjects(userId);
      setProjects(clientProjects);

      // Calculate stats
      const activeProjects = clientProjects.filter((p) => p.status === 'active').length;
      const completedProjects = clientProjects.filter((p) => p.status === 'completed').length;

      // Estimate tasks from projects (note: projects might not have tasks property)
      // For now, use mock tasks if needed
      const allTasks = await taskService.getMockTasks();
      const completedTasks = allTasks.filter((t) => t.status === 'completed').length;

      setStats(prev => ({
        ...prev,
        totalProjects: clientProjects.length,
        activeProjects,
        completedProjects,
        completedTasks,
        pendingTasks: allTasks.length - completedTasks
      }));
    } catch (error) {
      console.error('Error fetching client data:', error);
      throw error;
    }
  };

  const fetchRecentActivities = async () => {
    try {
      // In a real app, fetch from an activities endpoint
      // For now, simulate with mock data
      const mockActivities: RecentActivity[] = [
        {
          id: '1',
          type: 'project',
          action: 'Project "E-commerce Platform" was updated',
          timestamp: new Date(Date.now() - 3600000), // 1 hour ago
          user: 'Project Manager',
          projectName: 'E-commerce Platform'
        },
        {
          id: '2',
          type: 'task',
          action: 'Task "Implement authentication" was completed',
          timestamp: new Date(Date.now() - 7200000), // 2 hours ago
          user: 'John Developer'
        },
        {
          id: '3',
          type: 'time',
          action: 'Time entry added: 3.5 hours on "Frontend Development"',
          timestamp: new Date(Date.now() - 10800000), // 3 hours ago
          user: 'You'
        },
        {
          id: '4',
          type: 'payment',
          action: 'Payment processed for milestone #2',
          timestamp: new Date(Date.now() - 86400000), // 1 day ago
          projectName: 'Mobile Banking App'
        }
      ];

      setRecentActivities(mockActivities);
    } catch (error) {
      console.error('Error fetching recent activities:', error);
    }
  };

  const setMockData = async () => {
    // Set mock data when API calls fail
    const mockProjects = await projectService.getMockProjects();
    const mockTasks = await taskService.getMockTasks();
    const mockTimeEntries = await timeService.getMockTimeEntries();
    
    setProjects(mockProjects);
    setTasks(mockTasks);
    setTimeEntries(mockTimeEntries);
    
    setStats({
      totalProjects: mockProjects.length,
      activeProjects: mockProjects.filter((p) => p.status === 'active').length,
      completedTasks: mockTasks.filter((t) => t.status === 'completed').length,
      pendingTasks: mockTasks.filter((t) => t.status !== 'completed').length,
      totalHours: mockTimeEntries.reduce((sum, entry) => sum + entry.duration, 0) / 60,
      billableHours: mockTimeEntries
        .filter(e => e.billable)
        .reduce((sum, entry) => sum + entry.duration, 0) / 60,
      revenue: mockTimeEntries
        .filter(e => e.billable)
        .reduce((sum, entry) => sum + (entry.duration / 60) * (entry.rate || 50), 0)
    });
  };

  // Refresh dashboard data
  const refresh = () => {
    fetchDashboardData();
  };

  // Get stats for specific period
  const getStatsForPeriod = useCallback(async (period: 'day' | 'week' | 'month' | 'year') => {
    try {
      const user = authService.getCurrentUser();
      const userId = user?.id;
      
      if (userId) {
        const stats = await timeService.getTimeStats(userId, period);
        return {
          totalHours: stats.totalHours,
          billableHours: stats.billableHours,
          revenue: stats.revenue
        };
      }
      
      // Return mock data if no user
      return {
        totalHours: period === 'day' ? 6.5 : period === 'week' ? 32 : 140,
        billableHours: period === 'day' ? 5.5 : period === 'week' ? 28 : 120,
        revenue: period === 'day' ? 275 : period === 'week' ? 1400 : 6000
      };
    } catch (error) {
      console.error('Error fetching period stats:', error);
      return null;
    }
  }, []);

  // Export data
  const exportData = useCallback(async (type: 'time' | 'tasks' | 'projects', format: 'csv' | 'excel' | 'pdf') => {
    setLoading(true);
    try {
      switch (type) {
        case 'time':
          return await timeService.exportTimeData(format);
        case 'tasks':
          return await taskService.exportTasks(format);
        case 'projects':
          return await projectService.exportProjects(format);
        default:
          throw new Error(`Unsupported export type: ${type}`);
      }
    } catch (error) {
      console.error('Error exporting data:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Initialize on mount
  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return {
    loading,
    stats,
    recentActivities,
    projects,
    tasks,
    timeEntries,
    refresh,
    getStatsForPeriod,
    exportData
  };
};

// Helper hook for specific dashboard sections
export const useDashboardSection = (section: 'overview' | 'projects' | 'tasks' | 'time') => {
  const [sectionData, setSectionData] = useState<any>(null);
  const [sectionLoading, setSectionLoading] = useState(true);

  useEffect(() => {
    const fetchSectionData = async () => {
      setSectionLoading(true);
      try {
        switch (section) {
          case 'projects':
            const projects = await projectService.getAllProjects();
            setSectionData(projects);
            break;
          case 'tasks':
            const tasks = await taskService.getMockTasks();
            setSectionData(tasks);
            break;
          case 'time':
            const timeEntries = await timeService.getMockTimeEntries();
            setSectionData(timeEntries);
            break;
          default:
            break;
        }
      } catch (error) {
        console.error(`Error fetching ${section} data:`, error);
      } finally {
        setSectionLoading(false);
      }
    };

    fetchSectionData();
  }, [section]);

  return { sectionData, sectionLoading };
};

// Hook for real-time updates (WebSocket/polling)
export const useDashboardUpdates = (interval = 30000) => {
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [hasUpdates, setHasUpdates] = useState(false);

  useEffect(() => {
    const checkForUpdates = async () => {
      try {
        // Simulate periodic updates
        const shouldUpdate = Math.random() > 0.7; // 30% chance
        if (shouldUpdate) {
          setHasUpdates(true);
          setLastUpdate(new Date());
        }
      } catch (error) {
        console.error('Error checking for updates:', error);
      }
    };

    const intervalId = setInterval(checkForUpdates, interval);
    return () => clearInterval(intervalId);
  }, [interval]);

  const acknowledgeUpdates = () => {
    setHasUpdates(false);
  };

  return { lastUpdate, hasUpdates, acknowledgeUpdates };
};