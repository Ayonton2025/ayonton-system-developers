// Currency formatting
export const formatCurrency = (
  amount: number,
  currency: string = 'USD',
  decimalPlaces: number = 2,
  locale: string = 'en-US'
): string => {
  if (isNaN(amount)) return `0.00 ${currency}`;
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(amount);
};

// Date formatting with timezone support
export const formatDate = (
  date: string | number | Date,
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  },
  timezone?: string
): string => {
  const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return 'Invalid Date';
  
  const formatOptions: Intl.DateTimeFormatOptions = {
    timeZone: timezone,
    ...options,
  };
  
  return new Intl.DateTimeFormat('en-US', formatOptions).format(dateObj);
};

// Relative time formatting with improved accuracy
export const formatRelativeTime = (date: string | number | Date): string => {
  const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return 'Invalid Date';
  
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);
  
  if (diffInSeconds < 0) {
    return 'in the future';
  }

  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
    { label: 'second', seconds: 1 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(diffInSeconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count === 1 ? '' : 's'} ago`;
    }
  }

  return 'just now';
};

// File size formatting with improved precision
export const formatFileSize = (bytes: number, decimals: number = 2): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + ' ' + sizes[i];
};

// Phone number formatting with international support
export const formatPhoneNumber = (phoneNumber: string, countryCode?: string): string => {
  const cleaned = phoneNumber.replace(/\D/g, '');
  
  if (countryCode === 'KE' && cleaned.length === 9) {
    // Kenya format: 712 345 678
    return cleaned.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
  } else if (countryCode === 'US' && cleaned.length === 10) {
    // US format: (123) 456-7890
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  } else if (cleaned.length === 10) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  } else if (cleaned.length === 11 && cleaned[0] === '1') {
    return cleaned.replace(/(\d{1})(\d{3})(\d{3})(\d{4})/, '+$1 ($2) $3-$4');
  }
  
  return phoneNumber;
};

// Number formatting with abbreviations
export const formatNumber = (num: number, decimals: number = 1): string => {
  if (num >= 1e12) return (num / 1e12).toFixed(decimals) + 'T';
  if (num >= 1e9) return (num / 1e9).toFixed(decimals) + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(decimals) + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(decimals) + 'K';
  
  return num.toFixed(0);
};

// Percentage formatting
export const formatPercentage = (value: number, decimals: number = 1): string => {
  if (isNaN(value)) return '0%';
  return `${Math.abs(value).toFixed(decimals)}%`;
};

// Truncate text with ellipsis and word boundary support
export const truncateText = (text: string, maxLength: number, useWordBoundary: boolean = true): string => {
  if (!text || text.length <= maxLength) return text;
  
  const subString = text.substring(0, maxLength - 1);
  
  if (useWordBoundary) {
    const lastSpaceIndex = subString.lastIndexOf(' ');
    if (lastSpaceIndex > 0) {
      return subString.substring(0, lastSpaceIndex) + '...';
    }
  }
  
  return subString + '...';
};

// Capitalize first letter
export const capitalize = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Title case (capitalize each word)
export const titleCase = (str: string): string => {
  if (!str) return '';
  
  const smallWords = /^(a|an|and|as|at|but|by|en|for|if|in|nor|of|on|or|per|the|to|v.?|vs.?|via)$/i;
  const alphanumericPattern = /[A-Za-z0-9\u00C0-\u00FF]+/g;
  
  return str.replace(alphanumericPattern, (word, index, match) => {
    if (index > 0 && index + word.length !== match.length &&
        smallWords.test(word) && word.match(/[A-Z]|\./) === null) {
      return word.toLowerCase();
    }
    
    if (word.substr(1).search(/[A-Z]|\../) > -1) {
      return word;
    }
    
    return word.charAt(0).toUpperCase() + word.substr(1).toLowerCase();
  });
};

// Slug generation with improved handling
export const generateSlug = (text: string): string => {
  if (!text) return '';
  
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

// Mask sensitive information
export const maskEmail = (email: string): string => {
  if (!email || !email.includes('@')) return email;
  
  const [local, domain] = email.split('@');
  const maskedLocal = local.length > 2 
    ? local.substring(0, 2) + '*'.repeat(Math.max(local.length - 2, 0))
    : '*'.repeat(local.length);
  
  const [domainName, ...domainParts] = domain.split('.');
  const maskedDomain = domainName.length > 2
    ? domainName.substring(0, 2) + '*'.repeat(Math.max(domainName.length - 2, 0))
    : '*'.repeat(domainName.length);
    
  return `${maskedLocal}@${maskedDomain}.${domainParts.join('.')}`;
};

export const maskPhone = (phone: string, visibleDigits: number = 4): string => {
  if (!phone) return '';
  
  const digits = phone.replace(/\D/g, '');
  const maskLength = Math.max(digits.length - visibleDigits, 0);
  
  return '*'.repeat(maskLength) + digits.slice(-visibleDigits);
};

// Duration formatting with improved readability
export const formatDuration = (seconds: number, showSeconds: boolean = true): string => {
  if (seconds < 0) seconds = 0;
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  const parts = [];
  
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0 || hours > 0) parts.push(`${minutes}m`);
  
  if (showSeconds) {
    parts.push(`${remainingSeconds}s`);
  }

  return parts.length > 0 ? parts.join(' ') : '0s';
};

// Color formatting
export const hexToRgba = (hex: string, alpha: number = 1): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return `rgba(0, 0, 0, ${alpha})`;
  
  const r = parseInt(result[1], 16);
  const g = parseInt(result[2], 16);
  const b = parseInt(result[3], 16);
  
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// URL formatting
export const ensureHttps = (url: string): string => {
  if (!url) return '';
  
  let cleanUrl = url.trim();
  
  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    cleanUrl = `https://${cleanUrl}`;
  } else if (cleanUrl.startsWith('http://')) {
    cleanUrl = cleanUrl.replace('http://', 'https://');
  }
  
  return cleanUrl;
};

// Social media formatting
export const formatSocialHandle = (handle: string, platform: string): string => {
  if (!handle) return '';
  
  const cleaned = handle.replace('@', '').trim();
  
  switch (platform.toLowerCase()) {
    case 'twitter':
    case 'x':
      return `@${cleaned}`;
    case 'instagram':
    case 'tiktok':
      return `@${cleaned}`;
    case 'linkedin':
      return cleaned;
    case 'github':
      return cleaned;
    default:
      return cleaned;
  }
};

// Format time for display (HH:MM AM/PM)
export const formatTime = (date: Date | string, showSeconds: boolean = false): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return 'Invalid Time';
  
  const options: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };
  
  if (showSeconds) {
    options.second = '2-digit';
  }
  
  return new Intl.DateTimeFormat('en-US', options).format(dateObj);
};

// Format date range
export const formatDateRange = (startDate: Date | string, endDate: Date | string): string => {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return 'Invalid Date Range';
  
  const sameYear = start.getFullYear() === end.getFullYear();
  const sameMonth = start.getMonth() === end.getMonth();
  
  if (sameYear && sameMonth && start.getDate() === end.getDate()) {
    // Same day
    return formatDate(start, { month: 'long', day: 'numeric', year: 'numeric' });
  } else if (sameYear && sameMonth) {
    // Same month, different days
    return `${formatDate(start, { month: 'long', day: 'numeric' })} - ${formatDate(end, { day: 'numeric', year: 'numeric' })}`;
  } else if (sameYear) {
    // Same year, different months
    return `${formatDate(start, { month: 'long', day: 'numeric' })} - ${formatDate(end, { month: 'long', day: 'numeric', year: 'numeric' })}`;
  } else {
    // Different years
    return `${formatDate(start, { month: 'long', day: 'numeric', year: 'numeric' })} - ${formatDate(end, { month: 'long', day: 'numeric', year: 'numeric' })}`;
  }
};

// Format countdown timer
export const formatCountdown = (seconds: number): string => {
  if (seconds <= 0) return '00:00:00';
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  
  return [
    hours.toString().padStart(2, '0'),
    minutes.toString().padStart(2, '0'),
    remainingSeconds.toString().padStart(2, '0')
  ].join(':');
};

// Format project status
export const formatProjectStatus = (status: string): string => {
  const statusMap: Record<string, string> = {
    'draft': 'Draft',
    'pending': 'Pending',
    'active': 'Active',
    'in-progress': 'In Progress',
    'review': 'Review',
    'completed': 'Completed',
    'on-hold': 'On Hold',
    'cancelled': 'Cancelled',
    'archived': 'Archived',
  };
  
  return statusMap[status.toLowerCase()] || capitalize(status);
};

// Format invoice status with color class
export const formatInvoiceStatus = (status: string): { text: string; color: string; bgColor: string } => {
  const statusConfig: Record<string, { text: string; color: string; bgColor: string }> = {
    'draft': { text: 'Draft', color: 'text-yellow-700', bgColor: 'bg-yellow-100' },
    'pending': { text: 'Pending', color: 'text-blue-700', bgColor: 'bg-blue-100' },
    'sent': { text: 'Sent', color: 'text-indigo-700', bgColor: 'bg-indigo-100' },
    'paid': { text: 'Paid', color: 'text-green-700', bgColor: 'bg-green-100' },
    'overdue': { text: 'Overdue', color: 'text-red-700', bgColor: 'bg-red-100' },
    'cancelled': { text: 'Cancelled', color: 'text-gray-700', bgColor: 'bg-gray-100' },
    'refunded': { text: 'Refunded', color: 'text-purple-700', bgColor: 'bg-purple-100' },
  };
  
  return statusConfig[status.toLowerCase()] || { 
    text: capitalize(status), 
    color: 'text-gray-700', 
    bgColor: 'bg-gray-100' 
  };
};

// Format payment method
export const formatPaymentMethod = (method: string): string => {
  const methodMap: Record<string, string> = {
    'credit_card': 'Credit Card',
    'debit_card': 'Debit Card',
    'paypal': 'PayPal',
    'stripe': 'Stripe',
    'paystack': 'Paystack',
    'flutterwave': 'Flutterwave',
    'bank_transfer': 'Bank Transfer',
    'mobile_money': 'Mobile Money',
    'cash': 'Cash',
  };
  
  return methodMap[method.toLowerCase()] || titleCase(method.replace('_', ' '));
};

// Generate invoice number
export const generateInvoiceNumber = (prefix: string = 'INV', sequence: number = 0): string => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const seq = String(sequence).padStart(4, '0');
  
  return `${prefix}-${year}${month}-${seq}`;
};

// Format user role
export const formatUserRole = (role: string): string => {
  const roleMap: Record<string, string> = {
    'client': 'Client',
    'developer': 'Developer',
    'admin': 'Administrator',
    'super_admin': 'Super Administrator',
    'manager': 'Manager',
    'viewer': 'Viewer',
  };
  
  return roleMap[role.toLowerCase()] || titleCase(role);
};

// Format currency symbol
export const getCurrencySymbol = (currency: string = 'USD'): string => {
  const symbols: Record<string, string> = {
    'USD': '$',
    'EUR': '€',
    'GBP': '£',
    'KES': 'KSh',
    'NGN': '₦',
    'GHS': 'GH₵',
    'ZAR': 'R',
    'INR': '₹',
    'JPY': '¥',
    'CNY': '¥',
  };
  
  return symbols[currency.toUpperCase()] || currency;
};

// Format bytes to human readable with progress
export const formatBytesWithProgress = (bytes: number, totalBytes: number): string => {
  const formatted = formatFileSize(bytes);
  const percentage = totalBytes > 0 ? (bytes / totalBytes) * 100 : 0;
  
  return `${formatted} (${percentage.toFixed(1)}%)`;
};

// Format task priority
export const formatTaskPriority = (priority: string): { text: string; color: string; bgColor: string } => {
  const priorityConfig: Record<string, { text: string; color: string; bgColor: string }> = {
    'low': { text: 'Low', color: 'text-green-700', bgColor: 'bg-green-100' },
    'medium': { text: 'Medium', color: 'text-yellow-700', bgColor: 'bg-yellow-100' },
    'high': { text: 'High', color: 'text-orange-700', bgColor: 'bg-orange-100' },
    'critical': { text: 'Critical', color: 'text-red-700', bgColor: 'bg-red-100' },
    'urgent': { text: 'Urgent', color: 'text-red-700', bgColor: 'bg-red-100' },
  };
  
  return priorityConfig[priority.toLowerCase()] || { 
    text: titleCase(priority), 
    color: 'text-gray-700', 
    bgColor: 'bg-gray-100' 
  };
};

// Format time since last update
export const formatTimeSince = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return 'Never';
  
  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks < 4) return `${diffWeeks} week${diffWeeks !== 1 ? 's' : ''} ago`;
  
  return formatDate(dateObj, { month: 'short', day: 'numeric', year: 'numeric' });
};

export default {
  formatCurrency,
  formatDate,
  formatRelativeTime,
  formatFileSize,
  formatPhoneNumber,
  formatNumber,
  formatPercentage,
  truncateText,
  capitalize,
  titleCase,
  generateSlug,
  maskEmail,
  maskPhone,
  formatDuration,
  hexToRgba,
  ensureHttps,
  formatSocialHandle,
  formatTime,
  formatDateRange,
  formatCountdown,
  formatProjectStatus,
  formatInvoiceStatus,
  formatPaymentMethod,
  generateInvoiceNumber,
  formatUserRole,
  getCurrencySymbol,
  formatBytesWithProgress,
  formatTaskPriority,
  formatTimeSince,
};