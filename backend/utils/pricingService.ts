import { convertFromKES } from './currencyService';

/**
 * Service Pricing Configuration
 * All base prices are in KES (Kenyan Shillings)
 */

export interface ServicePackage {
  id: string;
  name: string;
  tier: 'starter' | 'basic' | 'business' | 'advanced' | 'enterprise';
  category: string;
  description: string;
  basePrice: number; // in KES
  deliveryDays: number;
  features: string[];
  technologies?: string[];
  image?: string;
  isPopular?: boolean;
}

export interface AddonService {
  id: string;
  name: string;
  description: string;
  basePrice: number; // in KES
  category: string;
}

/**
 * Machine Learning & AI Services
 */
const ML_AI_SERVICES: ServicePackage[] = [
  {
    id: 'ml-basic-script',
    name: 'ML Script or Small Project',
    tier: 'basic',
    category: 'Machine Learning & AI',
    description: 'Predictive models, small-scale recommendation engines, basic ML automation',
    basePrice: 30000,
    deliveryDays: 14,
    features: [
      'Predictive model development',
      'Data preparation',
      'Model training',
      'Documentation',
      'Testing',
    ],
  },
  {
    id: 'ml-intermediate',
    name: 'Intermediate ML Model',
    tier: 'business',
    category: 'Machine Learning & AI',
    description: 'Model tuning, optimization, and deployment integration',
    basePrice: 82500,
    deliveryDays: 28,
    features: [
      'Model tuning & optimization',
      'Deployment integration',
      'Performance testing',
      'API wrapper',
      'User documentation',
    ],
  },
  {
    id: 'ml-complete-solution',
    name: 'Complete ML Solution',
    tier: 'advanced',
    category: 'Machine Learning & AI',
    description: 'Fully integrated ML solution integrated into app or business process',
    basePrice: 210000,
    deliveryDays: 45,
    features: [
      'Full system design',
      'Model selection & tuning',
      'Data pipeline setup',
      'Production deployment',
      'Monitoring & alerts',
      'Full documentation',
    ],
  },
];

/**
 * Web & Data Scraping Services
 */
const SCRAPING_SERVICES: ServicePackage[] = [
  {
    id: 'scraping-starter',
    name: 'Web Scraping - Starter',
    tier: 'starter',
    category: 'Web & Data Scraping',
    description: 'Scrape up to ~100 pages, delivered in CSV/Excel',
    basePrice: 14000,
    deliveryDays: 5,
    features: [
      'Scrape up to 100 pages',
      'CSV/Excel export',
      'Basic data cleaning',
      'Documentation',
    ],
  },
  {
    id: 'scraping-standard',
    name: 'Web Scraping - Standard',
    tier: 'business',
    category: 'Web & Data Scraping',
    description: 'Multiple sites with data cleaning and simple dashboard',
    basePrice: 37500,
    deliveryDays: 10,
    features: [
      'Multiple websites',
      'Advanced data cleaning',
      'Simple dashboard',
      'Dataset export',
      'API access',
    ],
  },
  {
    id: 'scraping-advanced',
    name: 'Web Scraping - Advanced',
    tier: 'advanced',
    category: 'Web & Data Scraping',
    description: 'Large/protected sites with captcha handling, IP rotation, scheduled scraping',
    basePrice: 102500,
    deliveryDays: 20,
    features: [
      'Captcha handling',
      'IP rotation',
      'Scheduled scraping',
      'Large datasets',
      'API endpoints',
      'Real-time updates',
    ],
  },
];

/**
 * Automation & Custom Scripts Services
 */
const AUTOMATION_SERVICES: ServicePackage[] = [
  {
    id: 'automation-simple',
    name: 'Simple Automation Script',
    tier: 'starter',
    category: 'Automation & Scripts',
    description: 'File automation, Excel formatting, small tasks',
    basePrice: 5000,
    deliveryDays: 2,
    features: [
      'File automation',
      'Batch processing',
      'Excel formatting',
      'Documentation',
    ],
  },
  {
    id: 'automation-mid-level',
    name: 'Mid-Level Automation',
    tier: 'business',
    category: 'Automation & Scripts',
    description: 'Scheduled scripts, database interaction, workflow automation',
    basePrice: 16500,
    deliveryDays: 7,
    features: [
      'Scheduled execution',
      'Database interaction',
      'Error handling',
      'Logging',
      'Documentation',
    ],
  },
  {
    id: 'automation-advanced',
    name: 'Advanced Workflow Automation',
    tier: 'advanced',
    category: 'Automation & Scripts',
    description: 'Complex tasks, multiple system integrations, enterprise workflows',
    basePrice: 42500,
    deliveryDays: 14,
    features: [
      'Multi-system integration',
      'Complex logic',
      'Monitoring & alerts',
      'Retry mechanisms',
      'Full documentation',
      'Training',
    ],
  },
];

/**
 * Data Analysis & Visualization Services
 */
const DATA_ANALYSIS_SERVICES: ServicePackage[] = [
  {
    id: 'analysis-basic',
    name: 'Basic Data Analysis',
    tier: 'starter',
    category: 'Data Analysis & Visualization',
    description: 'Single dataset, summary statistics, simple charting',
    basePrice: 20000,
    deliveryDays: 5,
    features: [
      'Data cleaning',
      'Summary statistics',
      'Basic charts',
      'Excel report',
    ],
  },
  {
    id: 'analysis-advanced',
    name: 'Advanced Analytics',
    tier: 'business',
    category: 'Data Analysis & Visualization',
    description: 'Feature engineering, predictive components, multiple datasets',
    basePrice: 55000,
    deliveryDays: 12,
    features: [
      'Feature engineering',
      'Statistical testing',
      'Predictive modeling',
      'Multiple visualizations',
      'Insights report',
    ],
  },
  {
    id: 'analysis-dashboard',
    name: 'Full BI Dashboard',
    tier: 'advanced',
    category: 'Data Analysis & Visualization',
    description: 'Interactive reports, deployable web dashboard, real-time data',
    basePrice: 115000,
    deliveryDays: 21,
    features: [
      'Interactive dashboard',
      'Real-time updates',
      'Multiple reports',
      'User authentication',
      'Export capabilities',
      'Scheduled reports',
    ],
  },
];

/**
 * API Integration & Backend Services
 */
const API_INTEGRATION_SERVICES: ServicePackage[] = [
  {
    id: 'api-integration-basic',
    name: 'API Integration - Single Service',
    tier: 'business',
    category: 'API Integration & Backend',
    description: 'Integrate one payment or data API into your system',
    basePrice: 50000,
    deliveryDays: 7,
    features: [
      'Single API integration',
      'Error handling',
      'Webhook setup',
      'Testing',
      'Documentation',
    ],
  },
  {
    id: 'api-integration-advanced',
    name: 'API Integration - Multiple Services',
    tier: 'advanced',
    category: 'API Integration & Backend',
    description: 'Multiple API integrations with complex workflows',
    basePrice: 100000,
    deliveryDays: 20,
    features: [
      'Multi-service integration',
      'Workflow orchestration',
      'Rate limiting',
      'Retry logic',
      'Monitoring',
      'Full documentation',
    ],
  },
];

/**
 * Student & Learner Coding Support
 */
const STUDENT_CODING_SERVICES: ServicePackage[] = [
  {
    id: 'student-snippet',
    name: 'Code Snippet / Small Script',
    tier: 'starter',
    category: 'Student & Learner Support',
    description: '1-2 small programming tasks with working code and explanations',
    basePrice: 1500,
    deliveryDays: 1,
    features: [
      'Working code solution',
      'Comments & explanations',
      'Testing included',
    ],
  },
  {
    id: 'student-multi-task',
    name: 'Multiple Task Script / Tool',
    tier: 'starter',
    category: 'Student & Learner Support',
    description: 'Functional tool combining 3-5 programming tasks',
    basePrice: 6250,
    deliveryDays: 3,
    features: [
      'Complete functional tool',
      'Well-commented code',
      'Usage instructions',
      'Edge case handling',
    ],
  },
  {
    id: 'student-mini-project',
    name: 'Mini Project',
    tier: 'business',
    category: 'Student & Learner Support',
    description: 'Automation series or mini project with multiple components',
    basePrice: 20000,
    deliveryDays: 5,
    features: [
      'Multiple modules',
      'Configuration file',
      'README documentation',
      'Example usage',
    ],
  },
  {
    id: 'student-bundle',
    name: 'Learning Bundle',
    tier: 'business',
    category: 'Student & Learner Support',
    description: '5 scripts with detailed explanations and learning materials',
    basePrice: 27500,
    deliveryDays: 10,
    features: [
      '5 complete scripts',
      'Video explanations',
      'Tutorial documents',
      'Code walkthroughs',
      'Q&A support',
    ],
  },
];

/**
 * Recurring Retainer Services
 */
const RETAINER_SERVICES: ServicePackage[] = [
  {
    id: 'retainer-basic',
    name: 'Basic Monthly Retainer',
    tier: 'starter',
    category: 'Retainers & Recurring',
    description: 'Monthly support for script updates and minor fixes',
    basePrice: 13000,
    deliveryDays: 30,
    features: [
      'Monthly updates',
      'Bug fixes',
      'Minor changes',
      'Email support',
    ],
  },
  {
    id: 'retainer-pipeline',
    name: 'Data Pipeline Monitoring',
    tier: 'business',
    category: 'Retainers & Recurring',
    description: 'Monthly monitoring of scraping and analytics systems',
    basePrice: 25000,
    deliveryDays: 30,
    features: [
      '24/7 monitoring',
      'Automated alerts',
      'Performance reports',
      'Priority fixes',
      'Uptime guarantees',
    ],
  },
  {
    id: 'retainer-ml-maintenance',
    name: 'ML Model Maintenance',
    tier: 'advanced',
    category: 'Retainers & Recurring',
    description: 'Monthly ML model retraining and performance tuning',
    basePrice: 55000,
    deliveryDays: 30,
    features: [
      'Monthly retraining',
      'Performance monitoring',
      'Model optimization',
      'Accuracy reports',
      'Priority support',
    ],
  },
];

/**
 * Core Service Packages (all prices in KES)
 */
export const SERVICE_PACKAGES: ServicePackage[] = [
  // ===== WEBSITE PACKAGES =====
  {
    id: 'starter-site',
    name: 'Starter Website',
    tier: 'starter',
    category: 'Website Development',
    description: 'Simple business website with essential pages and responsive design',
    basePrice: 30000,
    deliveryDays: 14,
    features: [
      '3-7 pages',
      'Responsive design',
      'Contact form',
      'Social media links',
      'Basic SEO',
      '1 month support',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    isPopular: false,
  },
  {
    id: 'business-site',
    name: 'Business Website',
    tier: 'business',
    category: 'Website Development',
    description: 'Professional business website with SEO and content management',
    basePrice: 85000,
    deliveryDays: 21,
    features: [
      '8-15 pages',
      'Basic SEO optimization',
      'Contact & inquiry forms',
      'Social media integration',
      'Mobile responsive',
      'Content management basics',
      '3 months support',
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'MongoDB'],
    isPopular: true,
  },

  // ===== E-COMMERCE PACKAGES =====
  {
    id: 'ecommerce-starter',
    name: 'E-Commerce Starter',
    tier: 'business',
    category: 'E-Commerce',
    description: 'Online shop with product catalog and payment integration',
    basePrice: 185000,
    deliveryDays: 35,
    features: [
      'Product catalog (up to 30 items)',
      'M-Pesa payment integration',
      'Card payment support',
      'Shopping cart',
      'Checkout process',
      'Order notifications',
      'Admin dashboard',
      '30 days support',
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Paystack', 'Stripe'],
    isPopular: true,
  },
  {
    id: 'ecommerce-advanced',
    name: 'Advanced E-Commerce',
    tier: 'advanced',
    category: 'E-Commerce',
    description: 'Feature-rich e-commerce with inventory and order management',
    basePrice: 375000,
    deliveryDays: 45,
    features: [
      'Product catalog (unlimited)',
      'Inventory management',
      'Order tracking system',
      'User accounts & profiles',
      'Customer reviews',
      'Multi-payment methods',
      'Analytics dashboard',
      'Email automation',
      'SMS notifications',
      '60 days support',
    ],
    technologies: [
      'React',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'Paystack',
      'Stripe',
      'Flutterwave',
    ],
    isPopular: false,
  },

  // ===== CUSTOM WEB APPLICATIONS =====
  {
    id: 'custom-webapp',
    name: 'Custom Web Application',
    tier: 'enterprise',
    category: 'Web Application Development',
    description: 'Fully custom web application - booking systems, portals, dashboards',
    basePrice: 750000,
    deliveryDays: 60,
    features: [
      'Custom functionality',
      'User management system',
      'Admin dashboard',
      'API development',
      'Database design',
      'Security implementation',
      'Performance optimization',
      'Scalable architecture',
      '90 days support',
    ],
    technologies: [
      'React',
      'Node.js',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Kubernetes',
    ],
    isPopular: false,
  },

  // ===== HOURLY SERVICES =====
  {
    id: 'hourly-junior',
    name: 'Junior Developer (Hourly)',
    tier: 'starter',
    category: 'Hourly Services',
    description: 'Hourly rate for junior developers - small tasks & support',
    basePrice: 5000,
    deliveryDays: 0,
    features: [
      'Small tasks & fixes',
      'Debugging',
      'Code updates',
      'Component development',
      'Quick turnaround',
    ],
  },
  {
    id: 'hourly-intermediate',
    name: 'Intermediate Developer (Hourly)',
    tier: 'business',
    category: 'Hourly Services',
    description: 'Hourly rate for intermediate developers - complex features',
    basePrice: 8000,
    deliveryDays: 0,
    features: [
      'Feature development',
      'System architecture',
      'Performance optimization',
      'Code review',
      'Mentoring',
    ],
  },
  {
    id: 'hourly-senior',
    name: 'Senior Developer (Hourly)',
    tier: 'advanced',
    category: 'Hourly Services',
    description: 'Hourly rate for senior developers - complex systems',
    basePrice: 12000,
    deliveryDays: 0,
    features: [
      'Complex system design',
      'Technical leadership',
      'Architecture decisions',
      'Critical bug fixes',
      'Strategic guidance',
    ],
  },

  // ===== NEW EXPANDED SERVICES =====
  ...ML_AI_SERVICES,
  ...SCRAPING_SERVICES,
  ...AUTOMATION_SERVICES,
  ...DATA_ANALYSIS_SERVICES,
  ...API_INTEGRATION_SERVICES,
  ...STUDENT_CODING_SERVICES,
  ...RETAINER_SERVICES,
];

/**
 * Add-on Services (all prices in KES)
 */
export const ADDON_SERVICES: AddonService[] = [
  {
    id: 'domain-registration',
    name: 'Domain Registration',
    description: 'Domain name registration for 1 year',
    basePrice: 2000,
    category: 'Domain & Hosting',
  },
  {
    id: 'web-hosting',
    name: 'Web Hosting (Annual)',
    description: 'Secure web hosting for 1 year',
    basePrice: 28000,
    category: 'Domain & Hosting',
  },
  {
    id: 'ssl-certificate',
    name: 'SSL Certificate',
    description: 'SSL/TLS certificate for secure connections',
    basePrice: 6000,
    category: 'Domain & Hosting',
  },
  {
    id: 'advanced-seo',
    name: 'Advanced SEO',
    description: 'Comprehensive SEO optimization and strategy',
    basePrice: 50000,
    category: 'Marketing & SEO',
  },
  {
    id: 'content-writing',
    name: 'Content Writing (Per Page)',
    description: 'Professional content writing and copywriting',
    basePrice: 1000,
    category: 'Content & Marketing',
  },
  {
    id: 'booking-system',
    name: 'Booking System Integration',
    description: 'Calendar and appointment booking system',
    basePrice: 120000,
    category: 'Integration & Features',
  },
  {
    id: 'crm-integration',
    name: 'CRM Integration (Zoho/Salesforce)',
    description: 'Customer relationship management system integration',
    basePrice: 80000,
    category: 'Integration & Features',
  },
  {
    id: 'custom-logo',
    name: 'Custom Logo Design',
    description: 'Professional logo design',
    basePrice: 10000,
    category: 'Design Services',
  },
  {
    id: 'business-email',
    name: 'Business Email Setup',
    description: 'Custom business email configuration',
    basePrice: 3000,
    category: 'Domain & Hosting',
  },
  {
    id: 'sms-notifications',
    name: 'SMS Notifications Setup',
    description: 'SMS order and notification system',
    basePrice: 10000,
    category: 'Integration & Features',
  },
  {
    id: 'product-photography',
    name: 'Product Photography',
    description: 'Professional product photography per item',
    basePrice: 1000,
    category: 'Content & Marketing',
  },
  {
    id: 'multi-vendor',
    name: 'Multi-Vendor Support',
    description: 'Enable multiple vendors/sellers on e-commerce',
    basePrice: 50000,
    category: 'E-Commerce Features',
  },
];

/**
 * Maintenance Plans (Monthly - all prices in KES)
 */
export const MAINTENANCE_PLANS = [
  {
    id: 'maintenance-basic',
    name: 'Basic Care',
    description: 'Updates, backups, minor fixes',
    basePrice: 6000,
    billingCycle: 'monthly',
  },
  {
    id: 'maintenance-business',
    name: 'Business Care',
    description: 'Faster support, SEO tweaks, performance monitoring',
    basePrice: 11500,
    billingCycle: 'monthly',
  },
  {
    id: 'maintenance-premium',
    name: 'Premium Care',
    description: 'Priority support, security monitoring, advanced optimization',
    basePrice: 22500,
    billingCycle: 'monthly',
  },
];

/**
 * Get service package by ID
 */
export function getServicePackage(packageId: string): ServicePackage | undefined {
  return SERVICE_PACKAGES.find((pkg) => pkg.id === packageId);
}

/**
 * Get addon service by ID
 */
export function getAddonService(addonId: string): AddonService | undefined {
  return ADDON_SERVICES.find((addon) => addon.id === addonId);
}

/**
 * Get all packages by tier
 */
export function getPackagesByTier(tier: string): ServicePackage[] {
  return SERVICE_PACKAGES.filter((pkg) => pkg.tier === tier);
}

/**
 * Get packages by category
 */
export function getPackagesByCategory(category: string): ServicePackage[] {
  return SERVICE_PACKAGES.filter((pkg) => pkg.category === category);
}

/**
 * Get all categories
 */
export function getAllCategories(): string[] {
  const categories = new Set<string>();
  SERVICE_PACKAGES.forEach((pkg) => categories.add(pkg.category));
  return Array.from(categories);
}

/**
 * Calculate total with addons
 */
export function calculateTotal(
  packageId: string,
  addonIds: string[] = []
): number {
  let total = 0;
  const pkg = getServicePackage(packageId);
  if (pkg) {
    total += pkg.basePrice;
  }
  addonIds.forEach((addonId) => {
    const addon = getAddonService(addonId);
    if (addon) {
      total += addon.basePrice;
    }
  });
  return total;
}

/**
 * Get service price with currency conversion
 */
export async function getServicePriceInCurrency(
  serviceId: string,
  currency: string = 'KES'
): Promise<number> {
  const addon = getAddonService(serviceId) || getServicePackage(serviceId);
  if (!addon) {
    throw new Error(`Service not found: ${serviceId}`);
  }
  return convertFromKES(addon.basePrice, currency);
}

/**
 * Get featured services
 */
export function getFeaturedServices(): ServicePackage[] {
  return SERVICE_PACKAGES.filter((pkg) => pkg.isPopular);
}

export default {
  SERVICE_PACKAGES,
  ADDON_SERVICES,
  MAINTENANCE_PLANS,
  ML_AI_SERVICES,
  SCRAPING_SERVICES,
  AUTOMATION_SERVICES,
  DATA_ANALYSIS_SERVICES,
  API_INTEGRATION_SERVICES,
  STUDENT_CODING_SERVICES,
  RETAINER_SERVICES,
  getServicePackage,
  getAddonService,
  getPackagesByTier,
  getPackagesByCategory,
  getAllCategories,
  calculateTotal,
  getServicePriceInCurrency,
  getFeaturedServices,
};
