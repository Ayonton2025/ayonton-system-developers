export const PAYMENT_METHODS = [
  { id: 'paystack', name: 'Paystack', icon: '💳' },
  { id: 'stripe', name: 'Stripe', icon: '💳' },
  { id: 'flutterwave', name: 'Flutterwave', icon: '🌍' },
];

export const SERVICE_TYPES = [
  'website',
  'mobile-app',
  'api',
  'database',
  'ai-bot',
  'cloud-deployment',
];

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling' },
  { code: 'GHS', symbol: '₵', name: 'Ghanaian Cedi' },
];

export const ROLES = {
  CLIENT: 'client',
  ADMIN: 'admin',
  DEVELOPER: 'developer',
} as const;

export const STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
} as const;