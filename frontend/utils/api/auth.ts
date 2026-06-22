// frontend/utils/api/auth.ts
import { api, API_ENDPOINTS } from './client';

// Helper functions to safely access localStorage only on client side
const getLocalStorage = (key: string): string | null => {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const setLocalStorage = (key: string, value: string): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // Silently fail
  }
};

const removeLocalStorage = (key: string): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(key);
  } catch {
    // Silently fail
  }
};

const setSessionStorage = (key: string, value: string): void => {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // Silently fail
  }
};

const removeSessionStorage = (key: string): void => {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(key);
  } catch {
    // Silently fail
  }
};

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'admin' | 'developer';
  company?: string;
  profile?: {
    phone?: string;
    company?: string;
    position?: string;
    avatar?: string;
    address?: string;
    bio?: string;
  };
  preferences?: {
    notifications: boolean;
    emailUpdates: boolean;
    darkMode: boolean;
    language: string;
    timezone: string;
  };
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
  stats?: {
    totalProjects: number;
    activeProjects: number;
    completedProjects: number;
    totalSpent: number;
    satisfaction: number;
  };
}

export interface AuthResponse {
  status: string;
  message: string;
  data: {
    user: User;
    token: string;
    expiresIn: number;
  };
}

export interface LoginData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  name: string;           // ✅ Required
  email: string;          // ✅ Required
  password: string;       // ✅ Required
  phone?: string;
  company?: string;
  role?: 'client' | 'admin' | 'developer';
  acceptTerms?: boolean;
  marketingEmails?: boolean;
}

export interface ProfileUpdateData {
  name?: string;
  phone?: string;
  company?: string;
  position?: string;
  address?: string;
  bio?: string;
  avatar?: string;
  preferences?: {
    notifications?: boolean;
    emailUpdates?: boolean;
    darkMode?: boolean;
    language?: string;
    timezone?: string;
  };
}

export interface PasswordChangeData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface EmailVerificationData {
  email: string;
  token: string;
}

export interface TwoFactorData {
  code: string;
  rememberDevice?: boolean;
}

export const authService = {
  /**
   * User login with email and password
   */
  login: async (credentials: LoginData): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials);
      
      if (response.status === 'success' && response.data?.token) {
        const { user, token } = response.data;
        
        // Store authentication data
        setLocalStorage('auth_token', token);
        setLocalStorage('user', JSON.stringify(user));
        setLocalStorage('role', user.role);
        setLocalStorage('userId', user.id);
        setLocalStorage('userName', user.name);
        
        // Store in session storage for remember me
        if (credentials.rememberMe) {
          setSessionStorage('remembered_user', user.email);
        }
        
        // Apply user preferences
        if (user.preferences?.darkMode && typeof window !== 'undefined') {
          setLocalStorage('darkMode', 'true');
          document.documentElement.classList.add('dark');
        }
      }
      
      return response;
    } catch (error: any) {
      console.error('Login error:', error);
      throw new Error(error.response?.data?.message || 'Login failed. Please check your credentials.');
    }
  },

  /**
   * User registration
   */
  register: async (userData: RegisterData): Promise<AuthResponse> => {
    try {
      // ✅ Sends { name, email, password, role } — matches backend validation
      const response = await api.post<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, userData);
      
      if (response.status === 'success' && response.data?.token) {
        const { user, token } = response.data;
        
        // Store authentication data
        localStorage.setItem('auth_token', token);
        localStorage.setItem('user', JSON.stringify(user));
        setLocalStorage('role', user.role);
        setLocalStorage('userId', user.id);
        setLocalStorage('userName', user.name);
      }
      
      return response;
    } catch (error: any) {
      console.error('Registration error:', error);
      throw new Error(error.response?.data?.message || 'Registration failed. Please try again.');
    }
  },

  /**
   * Get current user profile
   */
  getProfile: async (): Promise<{ status: string; data: { user: User } }> => {
    try {
      const response = await api.get<{ status: string; data: { user: User } }>(
        API_ENDPOINTS.AUTH.PROFILE
      );
      
      if (response.status === 'success' && response.data?.user) {
        // Update localStorage with fresh user data
        setLocalStorage('user', JSON.stringify(response.data.user));
        setLocalStorage('role', response.data.user.role);
      }
      
      return response;
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  },

  /**
   * Update user profile
   */
  updateProfile: async (profileData: ProfileUpdateData): Promise<{ status: string; data: { user: User } }> => {
    try {
      const response = await api.put<{ status: string; data: { user: User } }>(
        API_ENDPOINTS.AUTH.PROFILE,
        profileData
      );
      
      if (response.status === 'success' && response.data?.user) {
        const user = response.data.user;
        
        // Update localStorage
        setLocalStorage('user', JSON.stringify(user));
        setLocalStorage('userName', user.name);
        
        // Apply preferences if updated
        if (profileData.preferences?.darkMode !== undefined && typeof window !== 'undefined') {
          setLocalStorage('darkMode', profileData.preferences.darkMode.toString());
          if (profileData.preferences.darkMode) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
      }
      
      return response;
    } catch (error: any) {
      console.error('Update profile error:', error);
      throw new Error(error.response?.data?.message || 'Profile update failed.');
    }
  },

  /**
   * Change password
   */
  changePassword: async (passwordData: PasswordChangeData): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.put<{ status: string; message: string }>(
        API_ENDPOINTS.AUTH.CHANGE_PASSWORD,
        passwordData
      );
      return response;
    } catch (error: any) {
      console.error('Change password error:', error);
      throw new Error(error.response?.data?.message || 'Password change failed.');
    }
  },

  /**
   * Forgot password - request reset link
   */
  forgotPassword: async (email: string): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.post<{ status: string; message: string }>(
        API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
        { email }
      );
      return response;
    } catch (error: any) {
      console.error('Forgot password error:', error);
      throw new Error(error.response?.data?.message || 'Password reset request failed.');
    }
  },

  /**
   * Reset password with token
   */
  resetPassword: async (token: string, password: string): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.post<{ status: string; message: string }>(
        API_ENDPOINTS.AUTH.RESET_PASSWORD,
        { token, password }
      );
      return response;
    } catch (error: any) {
      console.error('Reset password error:', error);
      throw new Error(error.response?.data?.message || 'Password reset failed.');
    }
  },

  /**
   * Verify email with token
   */
  verifyEmail: async (verificationData: EmailVerificationData): Promise<{ status: string; message: string }> => {
    try {
      // Note: This endpoint might not exist in your current API
      // You may need to add it to API_ENDPOINTS or implement it differently
      const response = await api.post<{ status: string; message: string }>(
        '/auth/verify-email',
        verificationData
      );
      return response;
    } catch (error: any) {
      console.error('Verify email error:', error);
      throw new Error(error.response?.data?.message || 'Email verification failed.');
    }
  },

  /**
   * Resend verification email
   */
  resendVerification: async (email: string): Promise<{ status: string; message: string }> => {
    try {
      // Note: This endpoint might not exist in your current API
      // You may need to add it to API_ENDPOINTS or implement it differently
      const response = await api.post<{ status: string; message: string }>(
        '/auth/resend-verification',
        { email }
      );
      return response;
    } catch (error: any) {
      console.error('Resend verification error:', error);
      throw new Error(error.response?.data?.message || 'Failed to resend verification email.');
    }
  },

  /**
   * Two-factor authentication setup
   */
  setupTwoFactor: async (): Promise<{ status: string; data: { qrCode: string; secret: string } }> => {
    try {
      // Note: This endpoint might not exist in your current API
      // You may need to add it to API_ENDPOINTS or implement it differently
      const response = await api.post<{ status: string; data: { qrCode: string; secret: string } }>(
        '/auth/setup-2fa'
      );
      return response;
    } catch (error: any) {
      console.error('Setup 2FA error:', error);
      throw new Error(error.response?.data?.message || 'Two-factor setup failed.');
    }
  },

  /**
   * Verify two-factor code
   */
  verifyTwoFactor: async (twoFactorData: TwoFactorData): Promise<{ status: string; message: string }> => {
    try {
      // Note: This endpoint might not exist in your current API
      // You may need to add it to API_ENDPOINTS or implement it differently
      const response = await api.post<{ status: string; message: string }>(
        '/auth/verify-2fa',
        twoFactorData
      );
      return response;
    } catch (error: any) {
      console.error('Verify 2FA error:', error);
      throw new Error(error.response?.data?.message || 'Two-factor verification failed.');
    }
  },

  /**
   * Disable two-factor authentication
   */
  disableTwoFactor: async (password: string): Promise<{ status: string; message: string }> => {
    try {
      // Note: This endpoint might not exist in your current API
      // You may need to add it to API_ENDPOINTS or implement it differently
      const response = await api.post<{ status: string; message: string }>(
        '/auth/disable-2fa',
        { password }
      );
      return response;
    } catch (error: any) {
      console.error('Disable 2FA error:', error);
      throw new Error(error.response?.data?.message || 'Failed to disable two-factor authentication.');
    }
  },

  /**
   * User logout
   */
  logout: (redirectToLogin: boolean = true): void => {
    try {
      // Clear all auth-related storage
      removeLocalStorage('auth_token');
      removeLocalStorage('user');
      removeLocalStorage('role');
      removeLocalStorage('userId');
      removeLocalStorage('userName');
      
      // Clear session storage
      removeSessionStorage('remembered_user');
      
      // Redirect to login if specified
      if (redirectToLogin && typeof window !== 'undefined') {
        window.location.href = '/auth/login';
      }
    } catch (error) {
      console.error('Logout error:', error);
      // Force redirect anyway
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login';
      }
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: (): boolean => {
    try {
      const token = getLocalStorage('auth_token');
      const user = getLocalStorage('user');
      return !!(token && user);
    } catch {
      return false;
    }
  },

  /**
   * Get current user from localStorage
   */
  getCurrentUser: (): User | null => {
    try {
      const userStr = getLocalStorage('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  },

  /**
   * Get authentication token
   */
  getToken: (): string | null => {
    return getLocalStorage('auth_token');
  },

  /**
   * Check if user has specific role
   */
  hasRole: (role: string): boolean => {
    const user = authService.getCurrentUser();
    return user?.role === role;
  },

  /**
   * Check if user has any of the specified roles
   */
  hasAnyRole: (roles: string[]): boolean => {
    const user = authService.getCurrentUser();
    return user ? roles.includes(user.role) : false;
  },

  /**
   * Check if user has admin role
   */
  isAdmin: (): boolean => {
    return authService.hasRole('admin');
  },

  /**
   * Check if user has developer role
   */
  isDeveloper: (): boolean => {
    return authService.hasRole('developer');
  },

  /**
   * Check if user has client role
   */
  isClient: (): boolean => {
    return authService.hasRole('client');
  },

  /**
   * Get user stats for dashboard
   */
  getUserStats: (): { totalProjects: number; activeProjects: number; completedProjects: number; totalSpent: number } => {
    const user = authService.getCurrentUser();
    return user?.stats || {
      totalProjects: 0,
      activeProjects: 0,
      completedProjects: 0,
      totalSpent: 0
    };
  },

  /**
   * Get user preferences
   */
  getUserPreferences: () => {
    const user = authService.getCurrentUser();
    return user?.preferences || {
      notifications: true,
      emailUpdates: true,
      darkMode: false,
      language: 'en',
      timezone: 'UTC'
    };
  },

  /**
   * Refresh user data from server
   */
  refreshUserData: async (): Promise<User | null> => {
    try {
      if (!authService.isAuthenticated()) {
        return null;
      }
      
      const profile = await authService.getProfile();
      if (profile?.status === 'success' && profile.data?.user) {
        return profile.data.user;
      }
      
      return null;
    } catch (error) {
      console.error('Refresh user data error:', error);
      return null;
    }
  },

  /**
   * Check if token is about to expire (within 5 minutes)
   */
  isTokenExpiringSoon: (): boolean => {
    // This would check token expiration from JWT payload
    // For now, we'll assume token is valid if it exists
    return false;
  },

  /**
   * Get role-based dashboard path
   */
  getDashboardPath: (): string => {
    const user = authService.getCurrentUser();
    if (!user) return '/auth/login';
    
    switch (user.role) {
      case 'admin': return '/dashboard/admin';
      case 'developer': return '/dashboard/developer';
      default: return '/dashboard';
    }
  },

  /**
   * Validate session and redirect if needed
   */
  validateSession: (): boolean => {
    if (!authService.isAuthenticated()) {
      window.location.href = '/auth/login';
      return false;
    }
    return true;
  }
};

/**
 * Higher-order function to require authentication
 */
export const requireAuth = (): boolean => {
  return authService.validateSession();
};

/**
 * Higher-order function to require specific role
 */
export const requireRole = (role: string | string[], redirectPath?: string): boolean => {
  if (!authService.validateSession()) {
    return false;
  }
  
  const user = authService.getCurrentUser();
  const roles = Array.isArray(role) ? role : [role];
  
  if (!user || !roles.includes(user.role)) {
    window.location.href = redirectPath || '/unauthorized';
    return false;
  }
  
  return true;
};

/**
 * Higher-order function to require admin role
 */
export const requireAdmin = (): boolean => {
  return requireRole('admin', '/dashboard');
};

/**
 * Higher-order function to require developer role
 */
export const requireDeveloper = (): boolean => {
  return requireRole('developer', '/dashboard');
};

/**
 * Higher-order function to require client role
 */
export const requireClient = (): boolean => {
  return requireRole('client', '/auth/login');
};

export default authService;