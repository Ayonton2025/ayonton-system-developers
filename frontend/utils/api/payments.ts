import { api, API_ENDPOINTS } from './client';

export interface PaymentData {
  amount: number;
  currency: string;
  email: string;
  paymentMethod: 'paystack' | 'stripe' | 'flutterwave';
  projectId?: string;
  serviceType: string;
  metadata?: Record<string, any>;
}

export interface PaymentVerificationData {
  paymentId?: string;
  reference?: string;
  provider?: string;
}

export const paymentService = {
  initialize: async (data: PaymentData) => {
    return await api.post(API_ENDPOINTS.PAYMENTS.INITIALIZE, data);
  },

  verify: async (data: PaymentVerificationData) => {
    return await api.post(API_ENDPOINTS.PAYMENTS.VERIFY, data);
  },

  getHistory: async (params?: { page?: number; limit?: number; status?: string }) => {
    return await api.get(API_ENDPOINTS.PAYMENTS.HISTORY, { params });
  },

  getDetails: async (id: string) => {
    return await api.get(API_ENDPOINTS.PAYMENTS.DETAILS(id));
  },
};

export default paymentService;