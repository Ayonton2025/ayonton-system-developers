// frontend/utils/api/services.ts
import { api } from './client';

// ----------------------------
// Interfaces
// ----------------------------

export interface IServiceFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface IServicePricing {
  type: 'fixed' | 'hourly' | 'project-based' | 'custom';
  basePrice?: number;
  hourlyRate?: number;
  amount?: number; // used in backend
  currency?: string;
  range?: string;
  customPricing?: boolean;
}

export interface IServiceCategory {
  _id?: string;
  name: string;
  slug?: string;
  description?: string;
}

export interface IService {
  _id?: string;
  name: string;
  slug: string;
  description: string;
  longDescription?: string;
  category: string; // string (category name), not ObjectId
  features: string[] | IServiceFeature[];
  pricing: IServicePricing;
  deliveryTime: string; // ⚠️ Required by backend
  technologies?: string[];
  image?: string;
  heroImage?: string;
  isActive: boolean;
  isFeatured: boolean;
  tags?: string[];
  metaDescription?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Response wrappers
interface ServiceListData {
  services: IService[];
  pagination: {
    current: number;
    pages: number;
    total: number;
  };
}

interface ServiceDetailData {
  service: IService;
}

interface ServiceCategoriesData {
  categories: string[];
}

interface ApiResponse<T> {
  status: string;
  data: T;
  message?: string;
}

// ----------------------------
// Service Functions
// ----------------------------

const SERVICES_BASE = '/services';

/**
 * Fetch all public services (with optional query params)
 */
export const getServices = async (
  params: {
    page?: number;
    limit?: number;
    category?: string;
    isActive?: boolean;
    search?: string;
  } = {}
): Promise<ServiceListData> => {
  const response = await api.get<ApiResponse<ServiceListData>>(SERVICES_BASE, { params });
  return response.data; // ✅ ApiResponse<ServiceListData> → return .data directly
};

/**
 * Fetch featured services only
 */
export const getFeaturedServices = async (): Promise<IService[]> => {
  const response = await api.get<ApiResponse<{ services: IService[] }>>(
    `${SERVICES_BASE}/featured`
  );
  return response.data.services; // ✅ Already inside ApiResponse
};

/**
 * Get unique service categories (as strings)
 */
export const getServiceCategories = async (): Promise<string[]> => {
  const response = await api.get<ApiResponse<ServiceCategoriesData>>(
    `${SERVICES_BASE}/categories`
  );
  return response.data.categories;
};

/**
 * Get a single service by ID
 */
export const getServiceById = async (id: string): Promise<IService> => {
  if (!id) throw new Error('Service ID is required');
  const response = await api.get<ApiResponse<ServiceDetailData>>(
    `${SERVICES_BASE}/${id}`
  );
  return response.data.service;
};

// ----------------------------
// Admin-only functions (protected routes)
// ----------------------------

export const createService = async (
  serviceData: Omit<IService, '_id' | 'createdAt' | 'updatedAt'>
): Promise<IService> => {
  const response = await api.post<ApiResponse<ServiceDetailData>>(SERVICES_BASE, serviceData);
  return response.data.service;
};

export const updateService = async (id: string, serviceData: Partial<IService>): Promise<IService> => {
  if (!id) throw new Error('Service ID is required');
  const response = await api.put<ApiResponse<ServiceDetailData>>(`${SERVICES_BASE}/${id}`, serviceData);
  return response.data.service;
};

export const deleteService = async (id: string): Promise<void> => {
  if (!id) throw new Error('Service ID is required');
  await api.delete(`${SERVICES_BASE}/${id}`);
};

export const toggleServiceStatus = async (id: string): Promise<IService> => {
  if (!id) throw new Error('Service ID is required');
  const response = await api.put<ApiResponse<ServiceDetailData>>(
    `${SERVICES_BASE}/${id}/toggle-status`
  );
  return response.data.service;
};
