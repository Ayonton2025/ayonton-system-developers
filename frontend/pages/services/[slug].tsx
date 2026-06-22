// frontend/pages/services/[slug].tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Code2, 
  Database, 
  Bot, 
  Cloud, 
  Smartphone, 
  Shield, 
  Zap, 
  Globe, 
  CheckCircle, 
  Calendar, 
  Wallet, 
  Users,
  Clock,
  BarChart3,
  Layers,
  ShieldCheck,
  TrendingUp,
  FileText,
  MessageSquare,
  Server,
  Cpu,
  Code,
  DatabaseZap,
  CloudCog,
  ShieldAlert,
  GitBranch,
  Building2,
  ChevronRight,
  Star,
  Target,
  Rocket,
  Palette,
  Settings,
  Terminal,
  Wifi,
  Lock,
  SmartphoneNfc,
  Brain,
  Zap as ZapIcon,
  FileCode,
  DatabaseBackup,
  CloudLightning,
  ShieldPlus,
  GitMerge,
  Building,
  Download,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  X,
  ChevronLeft,
  ChevronDown,
  ExternalLink,
  BookOpen,
  Video,
  Headphones,
  Mail,
  Phone,
  MapPin,
  Globe2,
  Award,
  Users2,
  Briefcase,
  Heart,
  ThumbsUp,
  Share2,
  Bookmark,
  ShoppingBag,  // Added missing icon
  RefreshCw,    // Added missing icon
  Bell,         // Added missing icon
  AlertTriangle, // Added missing icon
  LayoutDashboard, // Added missing icon
  ShoppingCart, // Added missing icon
  Package,      // Added missing icon
  CreditCard,   // Added missing icon
  Tag,          // Added missing icon
  Truck,        // Added missing icon
  Users as UsersIcon, // Added for clarity
  ShoppingBag as ShoppingBagIcon // Added alias for consistency
} from 'lucide-react';
import Link from 'next/link';
import Head from 'next/head';

// Comprehensive services data
const SERVICES = [
  {
    slug: 'full-stack-development',
    icon: Code2,
    title: 'Full-Stack Development',
    tagline: 'Complete Digital Solutions Engineered for Excellence',
    description: 'End-to-end web applications using modern frameworks and architectures.',
    heroImage: '/images/services/fullstack-hero.jpg',
    featured: true,
    
    longDescription:
      'We architect and build scalable, maintainable, and high-performance web applications from concept to deployment. Our full-stack solutions combine responsive frontends with robust backends, real-time features, and seamless third-party integrations — all meticulously tailored to accelerate your business growth.',
    
    detailedOverview: `In today's digital-first economy, having a robust online presence is non-negotiable. Our Full-Stack Development service provides comprehensive digital solutions that are scalable, secure, and engineered for growth. We don't just write code; we build ecosystems that empower your business operations, engage your customers, and drive measurable ROI. From initial concept to post-launch optimization, we partner with you at every step.`,
    
    keyBenefits: [
      {
        title: 'Faster Time-to-Market',
        description: 'Agile development processes that deliver results 30% faster than industry average',
        icon: Clock
      },
      {
        title: 'Scalable Architecture',
        description: 'Future-proof systems that grow with your business without performance degradation',
        icon: TrendingUp
      },
      {
        title: 'Reduced Development Costs',
        description: 'Efficient processes and reusable components save up to 40% on development costs',
        icon: Wallet
      },
      {
        title: 'Enhanced Security',
        description: 'Enterprise-grade security built into every layer of your application',
        icon: ShieldCheck
      }
    ],
    
    features: [
      { name: 'React/Next.js', description: 'Modern, performant frontend frameworks with SSR capabilities', icon: Terminal },
      { name: 'Node.js/Express', description: 'Scalable backend architecture for real-time applications', icon: Server },
      { name: 'Python/Django', description: 'Rapid development with enterprise-grade security features', icon: Code },
      { name: 'Real-time APIs', description: 'WebSocket and SSE for live data updates and notifications', icon: Wifi },
      { name: 'REST & GraphQL', description: 'Flexible API architectures tailored to specific needs', icon: GitMerge },
      { name: 'Microservices', description: 'Modular architecture for independent scaling and maintenance', icon: Settings },
      { name: 'Containerization', description: 'Docker-based deployment ensuring consistency across environments', icon: Cloud },
      { name: 'CI/CD Pipelines', description: 'Automated testing and deployment workflows for rapid iterations', icon: GitBranch }
    ],
    
    developmentProcess: [
      {
        phase: 'Discovery & Strategy',
        duration: '1-2 Weeks',
        icon: Target,
        tasks: [
          'Comprehensive requirement analysis',
          'Technical specification documentation',
          'System architecture design',
          'Project roadmap creation'
        ],
        description: 'We dive deep into your business goals to create a strategic blueprint'
      },
      {
        phase: 'UI/UX Design',
        duration: '2-3 Weeks',
        icon: Palette,
        tasks: [
          'Interactive wireframing and prototyping',
          'User experience research and testing',
          'Design system creation',
          'Brand identity integration'
        ],
        description: 'Creating intuitive interfaces that users love to interact with'
      },
      {
        phase: 'Core Development',
        duration: '4-8 Weeks',
        icon: Code2,
        tasks: [
          'Frontend component development',
          'Backend API implementation',
          'Database design and optimization',
          'Third-party integrations'
        ],
        description: 'Building robust, scalable features with clean, maintainable code'
      },
      {
        phase: 'Quality Assurance',
        duration: '1-2 Weeks',
        icon: ShieldCheck,
        tasks: [
          'Automated unit and integration testing',
          'Security vulnerability assessment',
          'Performance benchmarking',
          'Cross-browser compatibility testing'
        ],
        description: 'Ensuring rock-solid reliability and optimal performance'
      },
      {
        phase: 'Deployment & Launch',
        duration: '1 Week',
        icon: Rocket,
        tasks: [
          'Production environment setup',
          'Continuous deployment pipeline',
          'Load testing and optimization',
          'Launch coordination and monitoring'
        ],
        description: 'Seamless transition from development to production'
      },
      {
        phase: 'Post-Launch Support',
        duration: 'Ongoing',
        icon: Headphones,
        tasks: [
          'Performance monitoring and optimization',
          'Regular security updates',
          'Feature enhancements',
          'Technical support and maintenance'
        ],
        description: 'Long-term partnership for sustained success'
      }
    ],
    
    deliverables: [
      {
        title: 'Production-Ready Web Application',
        description: 'Fully responsive, accessible, and optimized for all devices'
      },
      {
        title: 'Custom Admin Dashboard',
        description: 'Real-time analytics, user management, and business intelligence'
      },
      {
        title: 'Secure Authentication System',
        description: 'Multi-factor authentication with role-based access control'
      },
      {
        title: 'Optimized Database Architecture',
        description: 'High-performance database with backup and recovery systems'
      },
      {
        title: 'Complete API Documentation',
        description: 'Interactive API docs with testing capabilities'
      },
      {
        title: 'Automated CI/CD Pipeline',
        description: 'Continuous integration and deployment setup'
      },
      {
        title: 'Technical Documentation',
        description: 'Comprehensive system documentation and user guides'
      },
      {
        title: 'Performance Optimization Report',
        description: 'Detailed analysis with optimization recommendations'
      }
    ],
    
    useCases: [
      {
        title: 'SaaS Platforms',
        description: 'Subscription-based software with multi-tenant architecture',
        icon: Cloud,
        examples: ['CRM systems', 'Project management tools', 'Marketing automation']
      },
      {
        title: 'E-commerce Systems',
        description: 'Scalable online stores with advanced payment and inventory management',
        icon: ShoppingBag,
        examples: ['Online retail stores', 'Marketplace platforms', 'Subscription boxes']
      },
      {
        title: 'Enterprise Applications',
        description: 'Custom solutions for business process automation and optimization',
        icon: Building,
        examples: ['Internal portals', 'Workflow management', 'Data analytics dashboards']
      },
      {
        title: 'Customer Engagement Platforms',
        description: 'Secure portals for client interaction and self-service',
        icon: Users,
        examples: ['Client portals', 'Support systems', 'Community platforms']
      }
    ],
    
    technologies: {
      frontend: ['React 18', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Framer Motion'],
      backend: ['Node.js', 'Express', 'Python/Django', 'PostgreSQL', 'MongoDB', 'Redis'],
      devops: ['Docker', 'AWS/GCP/Azure', 'GitHub Actions', 'Kubernetes', 'Terraform'],
      tools: ['VS Code', 'Figma', 'Jira', 'Slack', 'Notion']
    },
    
    pricing: { 
      type: 'Fixed Project-Based',
      range: '$2,999 – $25,000+',
      packages: [
        {
          name: 'Startup Package',
          price: '$2,999 - $7,999',
          features: [
            'Up to 10 pages',
            'Basic CMS integration',
            'Contact form and email integration',
            'Mobile responsive design',
            '1 month post-launch support',
            'Basic SEO setup'
          ],
          timeline: '4-6 weeks',
          bestFor: 'Small businesses and startups'
        },
        {
          name: 'Professional Package',
          price: '$8,999 - $15,999',
          features: [
            'Custom UI/UX design',
            'Advanced admin dashboard',
            'API integrations',
            'E-commerce functionality',
            '3 months post-launch support',
            'Performance optimization'
          ],
          timeline: '8-12 weeks',
          bestFor: 'Growing businesses and SaaS products'
        },
        {
          name: 'Enterprise Package',
          price: '$16,000 - $25,000+',
          features: [
            'Full custom development',
            'Advanced security features',
            'Scalable microservices architecture',
            'Real-time features',
            '6+ months support',
            'Dedicated account manager'
          ],
          timeline: '12-16 weeks',
          bestFor: 'Large enterprises and complex systems'
        }
      ]
    },
    
    timeline: '6–16 weeks',
    
    successMetrics: [
      { metric: 'Page Load Time', target: '< 1.5 seconds', current: 'Industry avg: 3.5s' },
      { metric: 'API Response Time', target: '< 100ms', current: 'Industry avg: 300ms' },
      { metric: 'Uptime Guarantee', target: '99.99%', current: 'Industry avg: 99.5%' },
      { metric: 'Security Rating', target: 'A+ (Security Headers)', current: 'Industry avg: B' },
      { metric: 'Mobile Performance', target: '95+ (Lighthouse)', current: 'Industry avg: 75' }
    ],
    
    caseStudies: [
      {
        client: 'FinTech Startup',
        challenge: 'Needed a secure, scalable trading platform within 3 months',
        solution: 'Built with React/Node.js microservices architecture',
        results: 'Handled 10k+ concurrent users, processed $50M+ in trades first month',
        metrics: ['300% faster than competitors', '99.99% uptime', 'Zero security breaches']
      },
      {
        client: 'Healthcare Provider',
        challenge: 'Legacy system modernization with HIPAA compliance',
        solution: 'Full-stack rebuild with enhanced security and patient portal',
        results: 'Reduced patient wait times by 70%, improved data accuracy',
        metrics: ['40% cost reduction', '100% HIPAA compliance', '95% patient satisfaction']
      }
    ],
    
    testimonials: [
      {
        quote: 'Ayonton delivered our SaaS platform 2 weeks ahead of schedule with exceptional code quality. Their team\'s attention to detail and proactive communication made the entire development process seamless and stress-free.',
        author: 'Michael T.',
        role: 'CEO & Founder',
        company: 'TechScale Inc.',
        rating: 5,
        avatar: '/images/testimonials/michael.jpg',
        project: 'Enterprise SaaS Platform',
        duration: '12-week project'
      },
      {
        quote: 'The application they built for us handles 50,000+ daily users with zero downtime. Their scalable architecture design saved us from costly rewrites as we grew.',
        author: 'Sarah K.',
        role: 'CTO',
        company: 'GrowthLabs',
        rating: 5,
        avatar: '/images/testimonials/sarah.jpg',
        project: 'Customer Portal & Mobile App',
        duration: '8-month partnership'
      }
    ],
    
    team: {
      size: '3-5 developers',
      experience: '8+ years average',
      roles: ['Lead Developer', 'Frontend Specialist', 'Backend Engineer', 'DevOps Expert', 'QA Specialist']
    },
    
    faqs: [
      {
        question: 'How do you ensure code quality and maintainability?',
        answer: 'We follow strict coding standards, conduct regular code reviews, implement comprehensive testing (unit, integration, E2E), and use CI/CD pipelines. All code is documented and follows SOLID principles and design patterns for long-term maintainability.'
      },
      {
        question: 'What happens after the project launches?',
        answer: 'We provide comprehensive post-launch support including bug fixes, performance monitoring, security updates, and can transition to a maintenance contract. All projects include detailed documentation and training sessions for your team.'
      },
      {
        question: 'Can you work with our existing development team?',
        answer: 'Absolutely! We excel at collaborating with in-house teams. We can augment your existing resources, follow your preferred tools and processes, or lead the project while keeping your team involved and informed.'
      },
      {
        question: 'How do you handle project management and communication?',
        answer: 'We use agile methodologies with 2-week sprints, daily standups, and bi-weekly demos. You\'ll have direct access to our project management tools (Jira/Notion) and regular communication via Slack/email. We provide transparent progress tracking and milestone reporting.'
      },
      {
        question: 'What about intellectual property and ownership?',
        answer: 'You retain 100% ownership of all code, designs, and intellectual property created during the project. We sign comprehensive NDAs and IP agreements before starting any work.'
      }
    ],
    
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    accentColor: '#3B82F6',
    
    additionalServices: [
      'Performance optimization and scaling',
      'Security audits and penetration testing',
      'Third-party API integrations',
      'Mobile app development',
      'Cloud migration services',
      'Legacy system modernization'
    ]
  },
  {
    slug: 'ai-chatbots',
    icon: MessageSquare,
    title: 'AI & Chatbot Solutions',
    tagline: 'Intelligent Automation Revolutionizing Customer Engagement',
    description: 'Transform customer support, sales, and internal workflows with custom AI chatbots powered by advanced NLP and machine learning.',
    heroImage: '/images/services/ai-chatbot-hero.jpg',
    featured: true,
    
    longDescription:
      'Our AI & Chatbot solutions leverage cutting-edge natural language processing and machine learning to create intelligent conversational agents that understand context, learn from interactions, and provide personalized experiences across multiple channels. We build chatbots that don\'t just respond — they understand, adapt, and deliver value.',
    
    detailedOverview: `In an era where instant communication is expected, AI chatbots provide 24/7 customer service, lead qualification, and operational efficiency. Our solutions go beyond basic rule-based responses to create truly intelligent assistants that understand intent, context, and emotion — delivering human-like interactions at scale.`,
    
    keyBenefits: [
      {
        title: '24/7 Customer Service',
        description: 'Round-the-clock support reducing response times from hours to seconds',
        icon: Clock
      },
      {
        title: 'Cost Reduction',
        description: 'Automate up to 70% of routine inquiries, significantly lowering support costs',
        icon: Wallet
      },
      {
        title: 'Increased Conversion',
        description: 'Intelligent lead qualification and personalized recommendations boost sales',
        icon: TrendingUp
      },
      {
        title: 'Valuable Insights',
        description: 'Gain deep customer insights from conversation analytics and sentiment analysis',
        icon: BarChart3
      }
    ],
    
    features: [
      { name: 'Natural Language Processing', description: 'Advanced understanding of user intent, context, and sentiment', icon: Brain },
      { name: 'Machine Learning Models', description: 'Custom-trained models continuously improving from interactions', icon: Cpu },
      { name: 'Multi-platform Integration', description: 'Deploy on website, WhatsApp, Facebook Messenger, Slack, and more', icon: GitMerge },
      { name: 'Sentiment Analysis', description: 'Real-time emotion detection for appropriate, empathetic responses', icon: Heart },
      { name: 'Human Handoff', description: 'Seamless transition to live agents when complex issues arise', icon: Users2 },
      { name: 'Analytics Dashboard', description: 'Comprehensive insights into conversations, performance, and user satisfaction', icon: BarChart3 },
      { name: 'Multilingual Support', description: 'Native support for 50+ languages with automatic detection', icon: Globe2 },
      { name: 'Voice Integration', description: 'Voice-enabled chatbots for hands-free interaction', icon: Smartphone }
    ],
    
    developmentProcess: [
      {
        phase: 'Requirement Analysis',
        duration: '1-2 Weeks',
        icon: Target,
        tasks: [
          'Use case identification and prioritization',
          'User persona creation and journey mapping',
          'Conversation flow design and optimization',
          'Integration requirements analysis'
        ],
        description: 'Understanding your specific needs and defining success metrics'
      },
      {
        phase: 'Data Collection & Training',
        duration: '2-3 Weeks',
        icon: Brain,
        tasks: [
          'Historical chat data analysis',
          'Intent classification and entity recognition',
          'Custom model training and validation',
          'Knowledge base creation'
        ],
        description: 'Training intelligent models with your specific domain knowledge'
      },
      {
        phase: 'Development & Integration',
        duration: '3-4 Weeks',
        icon: Code2,
        tasks: [
          'Chatbot platform development',
          'API integrations with existing systems',
          'Multi-channel deployment setup',
          'Testing with sample conversations'
        ],
        description: 'Building and integrating your intelligent assistant'
      },
      {
        phase: 'Testing & Optimization',
        duration: '1-2 Weeks',
        icon: Settings,
        tasks: [
          'Natural language understanding testing',
          'Integration testing across platforms',
          'Performance and load testing',
          'Continuous learning setup'
        ],
        description: 'Ensuring flawless performance and intelligent responses'
      },
      {
        phase: 'Deployment & Monitoring',
        duration: 'Ongoing',
        icon: Rocket,
        tasks: [
          'Production deployment across channels',
          'Real-time monitoring and analytics',
          'Continuous learning from user interactions',
          'Regular model retraining and updates'
        ],
        description: 'Launching and maintaining your AI assistant'
      }
    ],
    
    deliverables: [
      {
        title: 'Custom-trained AI Model',
        description: 'Specialized model trained on your specific domain and use cases'
      },
      {
        title: 'Multi-platform Chatbot',
        description: 'Deployed on web, mobile apps, and popular messaging platforms'
      },
      {
        title: 'Real-time Analytics Dashboard',
        description: 'Comprehensive insights into chatbot performance and user interactions'
      },
      {
        title: 'CRM/Helpdesk Integration',
        description: 'Seamless integration with your existing customer management systems'
      },
      {
        title: 'Training Dataset',
        description: 'Curated dataset for continuous improvement and model retraining'
      },
      {
        title: 'API Documentation',
        description: 'Complete API documentation for custom extensions and integrations'
      },
      {
        title: 'Performance Optimization Guide',
        description: 'Best practices for maintaining and improving chatbot performance'
      },
      {
        title: 'Admin Training & Documentation',
        description: 'Training sessions and documentation for your team'
      }
    ],
    
    useCases: [
      {
        title: 'Customer Support Automation',
        description: 'Handle common inquiries, ticket creation, and FAQ responses',
        icon: Headphones,
        examples: ['Technical support', 'Order status inquiries', 'Account management']
      },
      {
        title: 'Sales & Lead Qualification',
        description: 'Intelligent conversation to identify and qualify potential customers',
        icon: TrendingUp,
        examples: ['Product recommendations', 'Pricing inquiries', 'Demo scheduling']
      },
      {
        title: 'E-commerce Assistant',
        description: 'Personalized shopping assistance and post-purchase support',
        icon: ShoppingBag,
        examples: ['Size recommendations', 'Order tracking', 'Return processing']
      },
      {
        title: 'HR & Employee Support',
        description: 'Automated employee onboarding and internal support',
        icon: Briefcase,
        examples: ['Policy inquiries', 'Leave requests', 'Onboarding assistance']
      }
    ],
    
    technologies: {
      nlp: ['OpenAI GPT-4', 'Google Dialogflow', 'Rasa', 'Microsoft LUIS', 'Wit.ai'],
      platforms: ['WhatsApp Business API', 'Facebook Messenger', 'Web Chat Widget', 'Slack', 'Telegram'],
      analytics: ['Custom Dashboards', 'Google Analytics', 'Mixpanel', 'Amplitude'],
      backend: ['Node.js', 'Python', 'FastAPI', 'Redis', 'PostgreSQL']
    },
    
    pricing: { 
      type: 'Tiered Subscription',
      range: '$1,499 – $7,000+',
      packages: [
        {
          name: 'Basic Bot',
          price: '$1,499 - $2,999',
          features: [
            'Single platform deployment',
            'Basic NLP capabilities',
            'Up to 50 conversation intents',
            'Basic analytics dashboard',
            '1 month training & support',
            'Email integration'
          ],
          timeline: '4-6 weeks',
          bestFor: 'Small businesses starting with automation'
        },
        {
          name: 'Professional Assistant',
          price: '$3,999 - $5,999',
          features: [
            'Multi-platform deployment',
            'Advanced AI with custom training',
            'Unlimited conversation intents',
            'Advanced analytics with sentiment analysis',
            '3 months training & support',
            'CRM integration'
          ],
          timeline: '6-8 weeks',
          bestFor: 'Growing businesses needing comprehensive automation'
        },
        {
          name: 'Enterprise AI Solution',
          price: '$6,000 - $7,000+',
          features: [
            'Omnichannel deployment',
            'Custom machine learning models',
            'Voice-enabled interactions',
            'Enterprise-grade analytics',
            '6+ months premium support',
            'Full system integration'
          ],
          timeline: '8-10 weeks',
          bestFor: 'Large enterprises requiring sophisticated AI solutions'
        }
      ]
    },
    
    timeline: '4–10 weeks',
    
    successMetrics: [
      { metric: 'Response Accuracy', target: '> 92%', current: 'Industry avg: 75%' },
      { metric: 'Resolution Rate', target: '> 75% without escalation', current: 'Industry avg: 45%' },
      { metric: 'Customer Satisfaction', target: '> 4.7/5 rating', current: 'Industry avg: 4.0' },
      { metric: 'Cost Reduction', target: '40-60% reduction in support costs', current: 'Industry avg: 25%' },
      { metric: 'Response Time', target: '< 2 seconds', current: 'Industry avg: 5+ minutes' }
    ],
    
    caseStudies: [
      {
        client: 'E-commerce Giant',
        challenge: 'Overwhelming customer support volume during peak seasons',
        solution: 'AI chatbot with order tracking and FAQ automation',
        results: 'Handled 85% of inquiries automatically, reduced support team workload by 70%',
        metrics: ['95% customer satisfaction', '40% cost reduction', '24/7 support coverage']
      },
      {
        client: 'Financial Services',
        challenge: 'Complex product inquiries requiring expert knowledge',
        solution: 'Specialized AI trained on financial products and regulations',
        results: 'Qualified 60% more leads with higher conversion rates',
        metrics: ['92% accuracy rate', '50% faster lead qualification', 'Full compliance']
      }
    ],
    
    testimonials: [
      {
        quote: 'Our support ticket volume dropped by 60% within a month of deploying Ayonton\'s chatbot solution. The AI accurately handles 85% of inquiries without human intervention, and customer satisfaction actually increased!',
        author: 'David L.',
        role: 'Operations Director',
        company: 'CustomerFirst Ltd.',
        rating: 5,
        avatar: '/images/testimonials/david.jpg',
        project: 'Customer Support Automation',
        duration: '6-week implementation'
      },
      {
        quote: 'The AI chatbot they built for our e-commerce store increased conversions by 35% through personalized product recommendations and instant query resolution.',
        author: 'Priya S.',
        role: 'E-commerce Manager',
        company: 'StyleTrendz',
        rating: 5,
        avatar: '/images/testimonials/priya.jpg',
        project: 'E-commerce Assistant',
        duration: '3-month partnership'
      }
    ],
    
    team: {
      size: '2-4 specialists',
      experience: '5+ years in AI/ML',
      roles: ['AI Engineer', 'NLP Specialist', 'Conversation Designer', 'Integration Expert']
    },
    
    faqs: [
      {
        question: 'How long does it take to train the AI initially?',
        answer: 'Initial training typically takes 2-3 weeks with your provided data. However, the system implements continuous learning, improving from every user interaction post-deployment. We also schedule regular model retraining sessions to maintain optimal performance.'
      },
      {
        question: 'Can the chatbot integrate with our existing CRM and helpdesk software?',
        answer: 'Absolutely! We have pre-built integrations for popular platforms like Salesforce, Zendesk, HubSpot, and Freshdesk. For custom systems, we build secure API integrations to ensure seamless data flow between all your business tools.'
      },
      {
        question: 'What languages do you support for multilingual chatbots?',
        answer: 'Our chatbots natively support 50+ languages including English, Spanish, French, German, Chinese, Arabic, and Hindi. We can train the AI on specific language nuances and cultural contexts relevant to your target markets.'
      },
      {
        question: 'How do you handle data privacy and security with AI chatbots?',
        answer: 'We implement enterprise-grade security including data encryption, secure API protocols, and compliance with GDPR, CCPA, and other regulations. You maintain full ownership of all data, and we can deploy on your preferred infrastructure (cloud or on-premise).'
      },
      {
        question: 'What happens if the chatbot encounters a question it can\'t answer?',
        answer: 'Our systems are designed with intelligent fallback mechanisms. The chatbot can either ask clarifying questions, search your knowledge base, or seamlessly transfer to a human agent with full context of the conversation.'
      }
    ],
    
    gradient: 'from-purple-600 via-pink-500 to-rose-400',
    accentColor: '#8B5CF6',
    
    additionalServices: [
      'Voice bot development',
      'Sentiment analysis integration',
      'Advanced analytics setup',
      'Custom machine learning models',
      'Omnichannel deployment',
      'Performance optimization'
    ]
  },
  {
    slug: 'database-systems',
    icon: DatabaseZap,
    title: 'Database Systems & Architecture',
    tagline: 'High-Performance Data Infrastructure Engineered for Scale',
    description: 'Scalable database design, optimization, and management solutions for data-intensive applications.',
    heroImage: '/images/services/database-hero.jpg',
    
    longDescription:
      'Your data is your most valuable asset. We design secure, high-performance database architectures that scale with your growth — whether you need relational (SQL), document-based (NoSQL), or hybrid systems. We transform data challenges into competitive advantages.',
    
    detailedOverview: `In the age of big data, having a robust database architecture is critical for business success. We specialize in designing, optimizing, and managing database systems that handle millions of transactions, provide real-time analytics, and ensure data integrity and security. From startup MVPs to enterprise data warehouses, we build foundations that support growth.`,
    
    keyBenefits: [
      {
        title: 'Blazing Fast Performance',
        description: 'Optimized queries and indexing delivering sub-millisecond response times',
        icon: ZapIcon
      },
      {
        title: 'Unmatched Reliability',
        description: '99.99% uptime with automated backup and disaster recovery systems',
        icon: ShieldCheck
      },
      {
        title: 'Cost Optimization',
        description: 'Efficient data storage and query optimization reducing infrastructure costs',
        icon: Wallet
      },
      {
        title: 'Future-Proof Architecture',
        description: 'Scalable designs that grow with your data needs without rewrites',
        icon: TrendingUp
      }
    ],
    
    features: [
      { name: 'SQL/NoSQL Design', description: 'Optimal database selection and schema design for your use case', icon: Database },
      { name: 'Performance Tuning', description: 'Query optimization, indexing strategies, and caching implementations', icon: Settings },
      { name: 'Data Migration', description: 'Seamless migration from legacy systems with zero downtime', icon: DatabaseBackup },
      { name: 'Backup Strategies', description: 'Automated backup, point-in-time recovery, and disaster recovery plans', icon: ShieldPlus },
      { name: 'Replication & Sharding', description: 'Horizontal and vertical scaling strategies for massive datasets', icon: GitMerge },
      { name: 'Real-time Analytics', description: 'Streaming data pipelines and real-time query capabilities', icon: BarChart3 },
      { name: 'Data Security', description: 'Encryption, access controls, and compliance with data regulations', icon: Lock },
      { name: 'Monitoring & Alerts', description: 'Proactive monitoring with automated alerting and performance dashboards', icon: Bell }
    ],
    
    developmentProcess: [
      {
        phase: 'Assessment & Analysis',
        duration: '1-2 Weeks',
        icon: Target,
        tasks: [
          'Current infrastructure analysis',
          'Performance bottleneck identification',
          'Data growth projections',
          'Compliance requirements assessment'
        ],
        description: 'Understanding your current data landscape and future needs'
      },
      {
        phase: 'Architecture Design',
        duration: '2-3 Weeks',
        icon: Layers,
        tasks: [
          'Database technology selection',
          'Schema design and normalization',
          'Scaling strategy planning',
          'Security architecture design'
        ],
        description: 'Designing optimal data architecture for your specific needs'
      },
      {
        phase: 'Implementation & Migration',
        duration: '3-4 Weeks',
        icon: DatabaseZap,
        tasks: [
          'Database setup and configuration',
          'Data migration with validation',
          'Indexing and optimization',
          'Backup system implementation'
        ],
        description: 'Building and migrating to your new database infrastructure'
      },
      {
        phase: 'Performance Tuning',
        duration: '1-2 Weeks',
        icon: Settings,
        tasks: [
          'Query optimization',
          'Load testing and benchmarking',
          'Caching strategy implementation',
          'Monitoring setup'
        ],
        description: 'Optimizing for maximum performance and reliability'
      },
      {
        phase: 'Deployment & Monitoring',
        duration: 'Ongoing',
        icon: Rocket,
        tasks: [
          'Production deployment',
          'Performance monitoring',
          'Regular optimization',
          'Security updates and maintenance'
        ],
        description: 'Launching and maintaining your high-performance database'
      }
    ],
    
    deliverables: [
      {
        title: 'Database Architecture Document',
        description: 'Comprehensive documentation of database design and architecture'
      },
      {
        title: 'Performance Optimization Report',
        description: 'Detailed analysis with optimization recommendations and benchmarks'
      },
      {
        title: 'Automated Backup System',
        description: 'Reliable backup and recovery system with monitoring'
      },
      {
        title: 'Monitoring Dashboard',
        description: 'Real-time monitoring of database performance and health'
      },
      {
        title: 'Migration Plan & Scripts',
        description: 'Complete migration plan with automated scripts'
      },
      {
        title: 'Security Implementation',
        description: 'Enterprise-grade security setup with access controls'
      },
      {
        title: 'Scalability Blueprint',
        description: 'Future scaling strategy and implementation guide'
      },
      {
        title: 'Training & Documentation',
        description: 'Team training sessions and operational documentation'
      }
    ],
    
    useCases: [
      {
        title: 'High-Traffic Applications',
        description: 'Database systems optimized for millions of concurrent users',
        icon: Users,
        examples: ['Social platforms', 'Gaming applications', 'Streaming services']
      },
      {
        title: 'Analytics Platforms',
        description: 'Data warehouses and real-time analytics databases',
        icon: BarChart3,
        examples: ['Business intelligence', 'Real-time dashboards', 'Predictive analytics']
      },
      {
        title: 'Legacy Modernization',
        description: 'Migration from outdated systems to modern databases',
        icon: RefreshCw,
        examples: ['ERP system upgrades', 'CRM migrations', 'Mainframe modernization']
      },
      {
        title: 'IoT Data Management',
        description: 'Databases optimized for time-series and sensor data',
        icon: Wifi,
        examples: ['Smart devices', 'Industrial IoT', 'Sensor networks']
      }
    ],
    
    technologies: {
      relational: ['PostgreSQL', 'MySQL', 'Amazon Aurora', 'Microsoft SQL Server'],
      nosql: ['MongoDB', 'Cassandra', 'Redis', 'DynamoDB'],
      datawarehouse: ['Snowflake', 'BigQuery', 'Redshift', 'ClickHouse'],
      tools: ['pgAdmin', 'MySQL Workbench', 'RedisInsight', 'MongoDB Compass']
    },
    
    pricing: { 
      type: 'Project-Based',
      range: '$799 – $3,500+',
      packages: [
        {
          name: 'Performance Audit',
          price: '$799 - $1,499',
          features: [
            'Comprehensive performance analysis',
            'Query optimization recommendations',
            'Indexing strategy review',
            'Security vulnerability assessment',
            'Detailed optimization report',
            '1 consultation session'
          ],
          timeline: '1-2 weeks',
          bestFor: 'Existing systems needing optimization'
        },
        {
          name: 'Database Design',
          price: '$1,999 - $2,999',
          features: [
            'Custom database architecture design',
            'Schema design and normalization',
            'Performance optimization',
            'Backup and recovery strategy',
            'Migration planning',
            '2 weeks support'
          ],
          timeline: '3-4 weeks',
          bestFor: 'New applications needing database design'
        },
        {
          name: 'Full Implementation',
          price: '$2,500 - $3,500+',
          features: [
            'Complete database implementation',
            'Data migration with zero downtime',
            'Performance tuning and optimization',
            'Monitoring and alerting setup',
            'Security implementation',
            '1 month support'
          ],
          timeline: '4-6 weeks',
          bestFor: 'End-to-end database solutions'
        }
      ]
    },
    
    timeline: '2–6 weeks',
    
    successMetrics: [
      { metric: 'Query Response Time', target: '< 50ms for 95% of queries', current: 'Industry avg: 200ms' },
      { metric: 'System Uptime', target: '99.99%', current: 'Industry avg: 99.5%' },
      { metric: 'Backup Recovery Time', target: '< 15 minutes', current: 'Industry avg: 2+ hours' },
      { metric: 'Data Consistency', target: '100%', current: 'Industry avg: 99.9%' },
      { metric: 'Cost per Query', target: 'Reduced by 60-80%', current: 'Industry avg: Baseline' }
    ],
    
    testimonials: [
      {
        quote: 'Our query performance improved by 300% after Ayonton\'s database optimization work. What used to take minutes now happens in milliseconds, and our infrastructure costs dropped by 40%.',
        author: 'Sarah K.',
        role: 'CTO',
        company: 'AnalyticsPro',
        rating: 5,
        avatar: '/images/testimonials/sarah-db.jpg',
        project: 'Real-time Analytics Platform',
        duration: '3-week optimization project'
      },
      {
        quote: 'They migrated our legacy database with zero downtime and 100% data integrity. The new system handles 10x more transactions with better performance.',
        author: 'Robert M.',
        role: 'Systems Architect',
        company: 'Financial Services Inc.',
        rating: 5,
        avatar: '/images/testimonials/robert.jpg',
        project: 'Legacy Database Migration',
        duration: '4-week migration project'
      }
    ],
    
    gradient: 'from-emerald-600 via-green-500 to-lime-400',
    accentColor: '#10B981',
    
    additionalServices: [
      'Database clustering and replication',
      'Real-time data streaming',
      'Data warehousing solutions',
      'Database as a Service setup',
      'Performance monitoring',
      'Compliance consulting'
    ]
  },
  {
    slug: 'cloud-solutions',
    icon: CloudCog,
    title: 'Cloud Infrastructure & DevOps',
    tagline: 'Enterprise-Grade Cloud Infrastructure Engineered for Performance',
    description: 'Comprehensive cloud migration, deployment, and management solutions on AWS, Azure, and Google Cloud.',
    heroImage: '/images/services/cloud-hero.jpg',
    
    longDescription:
      'We architect, deploy, and manage robust cloud infrastructure that scales with your business. From serverless applications to Kubernetes clusters, we build secure, cost-effective, and high-performance cloud environments that empower your digital transformation.',
    
    detailedOverview: `Cloud computing has revolutionized how businesses operate, but navigating the complexity of cloud platforms requires expertise. We provide end-to-end cloud solutions — from strategy and migration to optimization and management — ensuring your infrastructure is reliable, secure, and cost-optimized.`,
    
    keyBenefits: [
      {
        title: 'Cost Optimization',
        description: 'Reduce cloud spending by 30-50% through intelligent architecture and monitoring',
        icon: Wallet
      },
      {
        title: 'Enhanced Security',
        description: 'Enterprise-grade security with compliance built into every layer',
        icon: ShieldCheck
      },
      {
        title: 'Global Scalability',
        description: 'Infrastructure that scales instantly to handle any traffic volume',
        icon: Globe2
      },
      {
        title: 'High Availability',
        description: 'Multi-region deployments ensuring 99.99% uptime',
        icon: ZapIcon
      }
    ],
    
    features: [
      { name: 'AWS/Azure/GCP Expertise', description: 'Certified expertise across all major cloud platforms', icon: Cloud },
      { name: 'Serverless Architecture', description: 'Cost-effective, scalable serverless solutions', icon: Zap },
      { name: 'CI/CD Pipelines', description: 'Automated deployment pipelines for rapid iteration', icon: GitBranch },
      { name: 'Container Orchestration', description: 'Kubernetes and Docker management at scale', icon: Settings },
      { name: 'Infrastructure as Code', description: 'Terraform and CloudFormation for reproducible infrastructure', icon: FileCode },
      { name: 'Auto-scaling', description: 'Automatic scaling based on real-time demand', icon: TrendingUp },
      { name: 'Cost Management', description: 'Comprehensive cost monitoring and optimization', icon: BarChart3 },
      { name: 'Disaster Recovery', description: 'Robust backup and disaster recovery solutions', icon: ShieldPlus }
    ],
    
    pricing: { 
      type: 'Hourly & Project-Based',
      range: '$99/hr or $2,500+',
      packages: [
        {
          name: 'Cloud Assessment',
          price: '$99/hour',
          features: [
            'Infrastructure analysis',
            'Cost optimization review',
            'Security assessment',
            'Migration feasibility study',
            'Recommendation report',
            '2-hour consultation'
          ],
          timeline: '1-2 weeks',
          bestFor: 'Businesses planning cloud migration'
        },
        {
          name: 'Implementation Package',
          price: '$2,500 - $5,000',
          features: [
            'Cloud architecture design',
            'Infrastructure deployment',
            'CI/CD pipeline setup',
            'Monitoring and logging',
            'Security configuration',
            '1 month support'
          ],
          timeline: '3-4 weeks',
          bestFor: 'Companies needing cloud setup'
        },
        {
          name: 'Managed Services',
          price: '$1,500/month',
          features: [
            '24/7 monitoring',
            'Performance optimization',
            'Security updates',
            'Cost management',
            'Backup management',
            'Monthly reporting'
          ],
          timeline: 'Ongoing',
          bestFor: 'Businesses needing ongoing cloud management'
        }
      ]
    },
    
    gradient: 'from-orange-600 via-amber-500 to-yellow-400',
    accentColor: '#F59E0B'
  },
  {
    slug: 'mobile-development',
    icon: Smartphone,
    title: 'Mobile Application Development',
    tagline: 'Native-Quality Mobile Experiences Across All Platforms',
    description: 'Cross-platform mobile applications for iOS and Android built with React Native and Flutter.',
    heroImage: '/images/services/mobile-hero.jpg',
    
    longDescription:
      'We create beautiful, performant mobile applications that users love. Using React Native and Flutter, we deliver native-like experiences across both iOS and Android platforms, ensuring your app stands out in crowded marketplaces.',
    
    keyBenefits: [
      {
        title: 'Cross-Platform Efficiency',
        description: 'Single codebase for both iOS and Android reducing development time by 40%',
        icon: Smartphone
      },
      {
        title: 'Native Performance',
        description: 'Near-native performance with smooth animations and responsive interfaces',
        icon: ZapIcon
      },
      {
        title: 'App Store Success',
        description: 'Expert guidance through App Store and Play Store submission processes',
        icon: Award
      },
      {
        title: 'Offline Capabilities',
        description: 'Robust offline functionality ensuring usability without internet',
        icon: Wifi
      }
    ],
    
    features: [
      { name: 'React Native/Flutter', description: 'Cross-platform frameworks for efficient development', icon: Code2 },
      { name: 'Native Modules', description: 'Access to native device features and APIs', icon: Settings },
      { name: 'Push Notifications', description: 'Engage users with timely notifications and alerts', icon: Bell },
      { name: 'App Store Deployment', description: 'Expert guidance through submission and approval', icon: Download },
      { name: 'Offline-First Design', description: 'Applications that work seamlessly without internet', icon: Wifi },
      { name: 'Performance Optimization', description: 'Smooth 60fps animations and fast loading times', icon: ZapIcon },
      { name: 'Security Features', description: 'Secure data storage and transmission', icon: Lock },
      { name: 'Analytics Integration', description: 'User behavior tracking and analytics', icon: BarChart3 }
    ],
    
    pricing: { 
      type: 'Fixed Project',
      range: '$2,999 – $10,000+',
      packages: [
        {
          name: 'MVP Development',
          price: '$2,999 - $5,999',
          features: [
            'Basic mobile application',
            'Core features only',
            'Single platform (iOS or Android)',
            'Basic UI/UX design',
            'App Store submission assistance',
            '1 month support'
          ],
          timeline: '4-6 weeks',
          bestFor: 'Startups testing ideas'
        },
        {
          name: 'Production App',
          price: '$5,999 - $8,999',
          features: [
            'Full-featured mobile app',
            'Both iOS and Android',
            'Custom UI/UX design',
            'Push notifications',
            'Backend API integration',
            '3 months support'
          ],
          timeline: '8-12 weeks',
          bestFor: 'Businesses launching to market'
        },
        {
          name: 'Enterprise Solution',
          price: '$8,999 - $15,000+',
          features: [
            'Complex mobile application',
            'Advanced features',
            'Enterprise security',
            'Offline capabilities',
            'Analytics dashboard',
            '6+ months support'
          ],
          timeline: '12-16 weeks',
          bestFor: 'Large enterprises with complex needs'
        }
      ]
    },
    
    gradient: 'from-indigo-600 via-blue-500 to-cyan-400',
    accentColor: '#6366F1'
  },
  {
    slug: 'security-systems',
    icon: ShieldAlert,
    title: 'Cybersecurity & Compliance',
    tagline: 'Comprehensive Security Solutions for Digital Protection',
    description: 'End-to-end security solutions including penetration testing, encryption systems, and compliance frameworks.',
    heroImage: '/images/services/security-hero.jpg',
    
    longDescription:
      'Protect your digital assets with our comprehensive security services. From secure coding practices and infrastructure hardening to penetration testing and compliance (GDPR, HIPAA, SOC 2), we build security into every layer of your technology stack.',
    
    keyBenefits: [
      {
        title: 'Vulnerability Prevention',
        description: 'Proactive identification and mitigation of security vulnerabilities',
        icon: ShieldCheck
      },
      {
        title: 'Regulatory Compliance',
        description: 'Full compliance with industry regulations and standards',
        icon: FileText
      },
      {
        title: '24/7 Monitoring',
        description: 'Continuous security monitoring and threat detection',
        icon: Bell
      },
      {
        title: 'Incident Response',
        description: 'Rapid response plans and procedures for security incidents',
        icon: AlertTriangle
      }
    ],
    
    features: [
      { name: 'Security Audits', description: 'Comprehensive vulnerability assessments and penetration testing', icon: Shield },
      { name: 'Encryption Systems', description: 'End-to-end encryption for data at rest and in transit', icon: Lock },
      { name: 'Security Protocols', description: 'Implementation of industry-standard security protocols', icon: ShieldCheck },
      { name: 'Compliance Frameworks', description: 'GDPR, HIPAA, PCI DSS, SOC 2 compliance implementation', icon: FileText },
      { name: 'Incident Response', description: 'Emergency response plans and procedures', icon: AlertTriangle },
      { name: 'Security Training', description: 'Employee security awareness training programs', icon: Users },
      { name: 'Network Security', description: 'Firewall configuration and network protection', icon: Wifi },
      { name: 'Access Control', description: 'Role-based access control and authentication systems', icon: Lock }
    ],
    
    pricing: { 
      type: 'Audit + Implementation',
      range: '$1,200 – $6,000',
      packages: [
        {
          name: 'Security Assessment',
          price: '$1,200 - $2,500',
          features: [
            'Vulnerability assessment',
            'Penetration testing',
            'Security audit report',
            'Risk analysis',
            'Recommendations',
            '1 consultation session'
          ],
          timeline: '1-2 weeks',
          bestFor: 'Businesses needing security evaluation'
        },
        {
          name: 'Security Implementation',
          price: '$2,500 - $4,500',
          features: [
            'Security architecture design',
            'Encryption implementation',
            'Access control setup',
            'Monitoring systems',
            'Incident response plan',
            '1 month support'
          ],
          timeline: '3-4 weeks',
          bestFor: 'Companies implementing security measures'
        },
        {
          name: 'Compliance Package',
          price: '$4,000 - $6,000+',
          features: [
            'Full compliance implementation',
            'Documentation and policies',
            'Employee training',
            'Audit preparation',
            'Ongoing compliance',
            '3 months support'
          ],
          timeline: '4-6 weeks',
          bestFor: 'Regulated industries needing compliance'
        }
      ]
    },
    
    gradient: 'from-red-600 via-orange-500 to-amber-400',
    accentColor: '#EF4444'
  },
  {
    slug: 'system-integration',
    icon: GitMerge,
    title: 'System Integration Services',
    tagline: 'Seamless Connectivity Between Diverse Systems and Platforms',
    description: 'API development and integration solutions connecting your CRM, ERP, payment gateways, and legacy systems.',
    heroImage: '/images/services/integration-hero.jpg',
    
    longDescription:
      'Break down data silos by connecting your business systems through robust, well-documented APIs and middleware. We create seamless integrations that enable data flow between disparate systems, automate workflows, and provide a unified view of your operations.',
    
    keyBenefits: [
      {
        title: 'Data Synchronization',
        description: 'Real-time data sync between all your business applications',
        icon: RefreshCw
      },
      {
        title: 'Process Automation',
        description: 'Automated workflows reducing manual effort and errors',
        icon: Settings
      },
      {
        title: 'Unified Dashboard',
        description: 'Single view of data from multiple systems',
        icon: LayoutDashboard
      },
      {
        title: 'Legacy Modernization',
        description: 'Integration of legacy systems with modern platforms',
        icon: DatabaseZap
      }
    ],
    
    features: [
      { name: 'API Development', description: 'Custom REST and GraphQL APIs for system integration', icon: Code2 },
      { name: 'Legacy System Modernization', description: 'Integration of outdated systems with modern platforms', icon: RefreshCw },
      { name: 'Third-party Integrations', description: 'Connections to popular platforms and services', icon: GitMerge },
      { name: 'Webhooks', description: 'Real-time event-driven integrations', icon: Bell },
      { name: 'ETL Pipelines', description: 'Data extraction, transformation, and loading processes', icon: Database },
      { name: 'Middleware Development', description: 'Custom middleware for complex integrations', icon: Settings },
      { name: 'Data Mapping', description: 'Intelligent data transformation between different formats', icon: MapPin }, // Changed from Map to MapPin
      { name: 'Error Handling', description: 'Robust error handling and retry mechanisms', icon: AlertTriangle }
    ],
    
    pricing: { 
      type: 'Project-Based',
      range: '$1,500 – $5,500',
      packages: [
        {
          name: 'Basic Integration',
          price: '$1,500 - $2,500',
          features: [
            'Single integration',
            'Basic API development',
            'Data synchronization',
            'Testing and validation',
            'Documentation',
            '2 weeks support'
          ],
          timeline: '2-3 weeks',
          bestFor: 'Simple system connections'
        },
        {
          name: 'Advanced Integration',
          price: '$2,500 - $4,000',
          features: [
            'Multiple integrations',
            'Custom API development',
            'Real-time sync',
            'Error handling',
            'Monitoring setup',
            '1 month support'
          ],
          timeline: '4-5 weeks',
          bestFor: 'Complex integration needs'
        },
        {
          name: 'Enterprise Integration',
          price: '$4,000 - $5,500+',
          features: [
            'Complete system integration',
            'Legacy system modernization',
            'ETL pipelines',
            'Custom middleware',
            'Full documentation',
            '2 months support'
          ],
          timeline: '5-6 weeks',
          bestFor: 'Large-scale enterprise integrations'
        }
      ]
    },
    
    gradient: 'from-yellow-600 via-amber-500 to-orange-400',
    accentColor: '#FBBF24'
  },
  {
    slug: 'enterprise-solutions',
    icon: Building2,
    title: 'Enterprise Software Solutions',
    tagline: 'Custom Enterprise-Grade Software for Large Organizations',
    description: 'Scalable, compliant enterprise software solutions including ERPs, CRMs, and workflow automation systems.',
    heroImage: '/images/services/enterprise-hero.jpg',
    
    longDescription:
      'We build mission-critical systems for enterprises: scalable, compliant, and designed for thousands of concurrent users. From workflow automation to custom ERPs and CRMs, we align technology with your strategic business objectives.',
    
    keyBenefits: [
      {
        title: 'Enterprise Scalability',
        description: 'Systems designed to handle thousands of concurrent users',
        icon: Users2
      },
      {
        title: 'Compliance Ready',
        description: 'Built-in compliance with industry regulations',
        icon: ShieldCheck
      },
      {
        title: 'Process Optimization',
        description: 'Streamlined workflows increasing operational efficiency',
        icon: TrendingUp
      },
      {
        title: 'Dedicated Support',
        description: '24/7 enterprise support with SLA guarantees',
        icon: Headphones
      }
    ],
    
    features: [
      { name: 'ERP Systems', description: 'Custom enterprise resource planning solutions', icon: Settings },
      { name: 'CRM Development', description: 'Customer relationship management systems', icon: Users },
      { name: 'Workflow Automation', description: 'Automated business processes and approvals', icon: GitBranch },
      { name: 'Analytics & Reporting', description: 'Business intelligence and reporting dashboards', icon: BarChart3 },
      { name: 'Single Sign-On (SSO)', description: 'Enterprise authentication and authorization', icon: Lock },
      { name: 'Audit Trails', description: 'Comprehensive logging and audit capabilities', icon: FileText },
      { name: 'Role-Based Access', description: 'Granular permission systems for large teams', icon: Shield },
      { name: 'Multi-Tenant Architecture', description: 'Systems serving multiple organizations securely', icon: Building }
    ],
    
    pricing: { 
      type: 'Custom Enterprise',
      range: 'Contact for Quote ($10k+)',
      packages: [
        {
          name: 'Consultation & Planning',
          price: 'Starting at $5,000',
          features: [
            'Enterprise requirements analysis',
            'Solution architecture design',
            'Implementation roadmap',
            'Cost-benefit analysis',
            'Risk assessment',
            'Executive presentation'
          ],
          timeline: '2-4 weeks',
          bestFor: 'Enterprises planning digital transformation'
        },
        {
          name: 'Custom Development',
          price: '$15,000 - $50,000+',
          features: [
            'Custom enterprise software',
            'Scalable architecture',
            'Enterprise security',
            'Compliance implementation',
            'Training and documentation',
            '6+ months support'
          ],
          timeline: '12-24 weeks',
          bestFor: 'Large organizations needing custom solutions'
        },
        {
          name: 'Managed Services',
          price: 'Custom pricing',
          features: [
            '24/7 system monitoring',
            'Regular updates and maintenance',
            'Performance optimization',
            'Security management',
            'Dedicated support team',
            'SLA guarantees'
          ],
          timeline: 'Ongoing',
          bestFor: 'Enterprises needing ongoing management'
        }
      ]
    },
    
    gradient: 'from-teal-600 via-emerald-500 to-green-400',
    accentColor: '#0D9488'
  }
];

// Gallery Component for Service Images
const ServiceGallery = ({ service }: { service: any }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const images = [
    service.heroImage,
    `/images/services/${service.slug}-demo1.jpg`,
    `/images/services/${service.slug}-demo2.jpg`,
    `/images/services/${service.slug}-demo3.jpg`,
  ];

  const navigateImage = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      setSelectedImage((prev) => (prev + 1) % images.length);
    } else {
      setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (
    <div className="relative">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedImage(idx)}
            className={`relative h-24 md:h-32 rounded-lg overflow-hidden cursor-pointer transform transition-all ${
              selectedImage === idx 
                ? 'ring-2 ring-primary-500 scale-105' 
                : 'hover:scale-102'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              {idx === 0 && <Play className="w-8 h-8 text-white/80" />}
            </div>
            <div className="absolute bottom-2 right-2 text-xs bg-black/50 px-2 py-1 rounded">
              {idx + 1}/{images.length}
            </div>
          </button>
        ))}
      </div>
      
      {/* Main Image Display */}
      <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <service.icon className="w-16 h-16 mx-auto mb-4 text-white/30" />
            <p className="text-white/50">Service Preview Gallery</p>
            <p className="text-white/30 text-sm mt-2">Image {selectedImage + 1} of {images.length}</p>
          </div>
        </div>
        
        {/* Navigation Controls */}
        <div className="absolute bottom-4 right-4 flex space-x-2">
          <button
            onClick={() => navigateImage('prev')}
            className="p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsFullscreen(true)}
            className="p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-colors"
            aria-label="View fullscreen"
          >
            <Maximize2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigateImage('next')}
            className="p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* Fullscreen Modal */}
      {isFullscreen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 p-2 bg-black/50 rounded-lg hover:bg-black/70 z-10"
            aria-label="Close fullscreen"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => navigateImage('prev')}
                className="p-2 bg-black/50 rounded-lg hover:bg-black/70"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <span className="text-white">
                {service.title} - Image {selectedImage + 1} of {images.length}
              </span>
              <button
                onClick={() => navigateImage('next')}
                className="p-2 bg-black/50 rounded-lg hover:bg-black/70"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
            
            <div className="relative h-[70vh] bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <service.icon className="w-24 h-24 mx-auto mb-6 text-white/20" />
                <p className="text-white/50 text-lg">Service Visualization</p>
                <p className="text-white/30 text-sm mt-2">Image preview for {service.title}</p>
              </div>
            </div>
            
            <div className="flex justify-center mt-4 space-x-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    selectedImage === idx ? 'bg-primary-500' : 'bg-white/30'
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// Interactive Process Timeline Component
const ProcessTimeline = ({ process }: { process: any[] }) => {
  const [activePhase, setActivePhase] = useState(0);

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500/30 to-transparent" />
      
      <div className="space-y-8">
        {process.map((phase, index) => {
          const PhaseIcon = phase.icon;
          return (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setActivePhase(index)}
              className={`relative flex items-start cursor-pointer group ${
                activePhase === index ? 'active' : ''
              }`}
            >
              {/* Timeline Dot */}
              <div className={`
                absolute left-6 w-4 h-4 rounded-full border-4 z-10
                transition-all duration-300
                ${activePhase === index 
                  ? 'bg-primary-500 border-primary-500 scale-125' 
                  : 'bg-slate-800 border-slate-600 group-hover:border-primary-400'
                }
              `} />
              
              {/* Content Card */}
              <div className={`
                ml-16 flex-1 p-6 rounded-2xl border transition-all duration-300
                ${activePhase === index
                  ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-primary-500/30 shadow-2xl'
                  : 'bg-slate-800/50 border-slate-700 group-hover:border-slate-600 group-hover:bg-slate-800/70'
                }
              `}>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div className="flex items-center mb-4 md:mb-0">
                    <div className={`
                      p-3 rounded-xl mr-4 transition-all duration-300
                      ${activePhase === index
                        ? 'bg-primary-500/20'
                        : 'bg-slate-700/50 group-hover:bg-slate-700'
                      }
                    `}>
                      <PhaseIcon className={`
                        w-6 h-6 transition-colors duration-300
                        ${activePhase === index ? 'text-primary-400' : 'text-slate-400'}
                      `} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{phase.phase}</h3>
                      <div className="flex items-center text-sm text-slate-400 mt-1">
                        <Clock className="w-4 h-4 mr-2" />
                        {phase.duration}
                      </div>
                    </div>
                  </div>
                  
                  <div className={`
                    px-3 py-1 rounded-full text-sm font-medium transition-all duration-300
                    ${activePhase === index
                      ? 'bg-primary-500/20 text-primary-400'
                      : 'bg-slate-700/50 text-slate-400 group-hover:bg-slate-700'
                    }
                  `}>
                    Phase {index + 1}
                  </div>
                </div>
                
                <p className="text-slate-400 mb-4">{phase.description}</p>
                
                <div className="grid md:grid-cols-2 gap-2">
                  {phase.tasks.map((task: string, i: number) => (
                    <div key={i} className="flex items-center text-slate-300">
                      <CheckCircle className={`
                        w-4 h-4 mr-2 flex-shrink-0 transition-colors duration-300
                        ${activePhase === index ? 'text-green-400' : 'text-slate-500'}
                      `} />
                      <span className="text-sm">{task}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

// Pricing Comparison Table
const PricingTable = ({ pricing }: { pricing: any }) => {
  const [selectedPackage, setSelectedPackage] = useState(0);

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-3 gap-6">
        {pricing.packages.map((pkg: any, index: number) => (
          <motion.div
            key={pkg.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedPackage(index)}
            className={`
              relative p-8 rounded-2xl border-2 cursor-pointer transition-all duration-300
              ${selectedPackage === index
                ? 'border-primary-500 bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl'
                : 'border-slate-700 bg-slate-800/50 hover:border-slate-600 hover:bg-slate-800/70'
              }
            `}
          >
            {pkg.name === 'Professional Package' || pkg.name === 'Professional Assistant' ? (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
            ) : null}
            
            <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
            <div className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
              {pkg.price}
            </div>
            
            <div className="space-y-3 mb-6">
              {pkg.features.map((feature: string, i: number) => (
                <div key={i} className="flex items-center">
                  <CheckCircle className={`
                    w-5 h-5 mr-3 flex-shrink-0
                    ${selectedPackage === index ? 'text-green-400' : 'text-slate-500'}
                  `} />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="pt-6 border-t border-slate-700">
              <div className="text-sm text-slate-400 mb-2">Timeline</div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2 text-slate-400" />
                <span className="font-medium">{pkg.timeline}</span>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="text-sm text-slate-400 mb-2">Best For</div>
              <div className="text-sm">{pkg.bestFor}</div>
            </div>
            
            <button
              className={`
                w-full mt-6 py-3 rounded-xl font-semibold transition-all duration-300
                ${selectedPackage === index
                  ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white hover:shadow-xl'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }
              `}
            >
              Select This Plan
            </button>
          </motion.div>
        ))}
      </div>
      
      {/* Feature Comparison */}
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h4 className="text-lg font-semibold mb-4">Detailed Feature Comparison</h4>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4">Feature</th>
                {pricing.packages.map((pkg: any) => (
                  <th key={pkg.name} className="text-center py-3 px-4">{pkg.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pricing.packages[0].features.map((feature: string, i: number) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="py-3 px-4">{feature}</td>
                  {pricing.packages.map((pkg: any) => (
                    <td key={pkg.name} className="text-center py-3 px-4">
                      {pkg.features[i] ? (
                        <CheckCircle className="w-5 h-5 text-green-400 inline" />
                      ) : (
                        <X className="w-5 h-5 text-red-400 inline" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// FAQ Accordion Component
const FAQAccordion = ({ faqs }: { faqs: any[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className={`
            rounded-xl border transition-all duration-300 overflow-hidden
            ${openIndex === index
              ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-primary-500/30'
              : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
            }
          `}
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between p-6 text-left"
            aria-expanded={openIndex === index}
            aria-controls={`faq-answer-${index}`}
          >
            <div className="flex items-center">
              <div className={`
                w-8 h-8 rounded-lg flex items-center justify-center mr-4
                ${openIndex === index ? 'bg-primary-500/20' : 'bg-slate-700/50'}
              `}>
                <span className={`
                  font-bold
                  ${openIndex === index ? 'text-primary-400' : 'text-slate-400'}
                `}>
                  Q
                </span>
              </div>
              <h4 className="text-lg font-semibold">{faq.question}</h4>
            </div>
            <ChevronDown className={`
              w-5 h-5 transition-transform duration-300
              ${openIndex === index ? 'rotate-180 text-primary-400' : 'text-slate-400'}
            `} />
          </button>
          
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                id={`faq-answer-${index}`}
                role="region"
              >
                <div className="px-6 pb-6 ml-12">
                  <p className="text-slate-400">{faq.answer}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
};

// Main Component
const ServiceDetailPage = () => {
  const router = useRouter();
  const { slug } = router.query;
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    service: '',
    budget: '',
    timeline: ''
  });

  useEffect(() => {
    if (slug) {
      // Find the service by slug
      const found = SERVICES.find(s => s.slug === slug);
      setService(found || null);
      setLoading(false);
      
      if (found) {
        setContactData(prev => ({ ...prev, service: found.title }));
      }
      
      // Add smooth scroll for anchor links
      const handleAnchorClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
          e.preventDefault();
          const id = target.getAttribute('href')?.substring(1);
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      };
      
      document.addEventListener('click', handleAnchorClick);
      return () => document.removeEventListener('click', handleAnchorClick);
    }
  }, [slug]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    console.log('Contact data:', contactData);
    setShowContactModal(false);
    // Redirect to thank you page
    router.push('/thank-you');
    };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto px-6 py-24">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-white mb-2">Loading Service Details</h2>
            <p className="text-slate-400">Preparing comprehensive information about our service...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto px-6 py-24 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <X className="w-10 h-10 text-red-400" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-4">Service Not Found</h1>
            <p className="text-slate-400 mb-8">
              The service you're looking for doesn't exist or has been moved.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push('/services')}
                className="bg-gradient-to-r from-primary-600 to-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
              >
                Browse All Services
              </button>
              <button
                onClick={() => router.push('/')}
                className="border border-slate-700 text-slate-300 px-6 py-3 rounded-full font-semibold hover:bg-slate-800 transition-colors"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{service.title} | Ayonton Systems - World-Class System Developers</title>
        <meta name="description" content={service.description} />
        <meta property="og:title" content={`${service.title} | Ayonton Systems`} />
        <meta property="og:description" content={service.description} />
        <meta property="og:image" content={service.heroImage} />
        <meta property="og:type" content="website" />
      </Head>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowContactModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 rounded-2xl p-8 max-w-md w-full border border-slate-700 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Start Your Project</h3>
                <button
                  onClick={() => setShowContactModal(false)}
                  className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500 transition-colors"
                    placeholder="John Smith"
                    value={contactData.name}
                    onChange={(e) => setContactData({...contactData, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500 transition-colors"
                    placeholder="john@company.com"
                    value={contactData.email}
                    onChange={(e) => setContactData({...contactData, email: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500 transition-colors"
                    placeholder="Your Company"
                    value={contactData.company}
                    onChange={(e) => setContactData({...contactData, company: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Service Interested In
                  </label>
                  <input
                    type="text"
                    readOnly
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white cursor-not-allowed"
                    value={service.title}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                    placeholder="Tell us about your project, timeline, and budget..."
                    value={contactData.message}
                    onChange={(e) => setContactData({...contactData, message: e.target.value})}
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-600 to-accent-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-[1.02]"
                >
                  Send Inquiry
                </button>
              </form>
              
              <p className="text-sm text-slate-500 mt-4 text-center">
                We'll respond within 24 hours
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* Navigation */}
        <nav className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
                <button
                onClick={() => router.back()}
                className="flex items-center text-slate-300 hover:text-white transition-colors group"
                aria-label="Go back to previous page"
                >
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                <span className="hidden sm:inline">Back</span> {/* Changed from "All Services" */}
                </button>
                
                <div className="hidden md:flex items-center space-x-1">
                <span className="text-slate-400">Service:</span>
                <span className="font-medium">{service.title}</span>
                </div>
            </div>
            
            <div className="flex items-center space-x-4">
                <button
                onClick={() => router.push('/contact')}
                className="hidden md:inline-flex items-center text-slate-300 hover:text-white transition-colors"
                >
                <Headphones className="w-4 h-4 mr-2" />
                Contact Sales
                </button>
                <button
                onClick={() => setShowContactModal(true)}
                className="bg-gradient-to-r from-primary-600 to-accent-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all transform hover:scale-105"
                >
                Get Started
                </button>
            </div>
            </div>
        </div>
        </nav>

        {/* Hero Section */}
        <div className={`relative bg-gradient-to-br ${service.gradient} pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden`}>
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-64 bg-gradient-to-r from-white/5 to-transparent rotate-45"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              {/* Service Badge */}
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8">
                <span className="w-2 h-2 bg-accent-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-sm font-medium">Premium Service</span>
              </div>
              
              {/* Service Icon */}
              <div className={`
                inline-flex items-center justify-center w-24 h-24 rounded-3xl mb-8
                bg-white/20 backdrop-blur-sm border border-white/30
              `}>
                <service.icon className="w-12 h-12" />
              </div>
              
              {/* Title & Tagline */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                {service.title}
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
                {service.tagline}
              </p>
              
              <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto">
                {service.description}
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap justify-center gap-8 mb-12">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">{service.timeline}</div>
                  <div className="text-sm text-white/70">Average Timeline</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">{service.pricing.range}</div>
                  <div className="text-sm text-white/70">Starting From</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">24/7</div>
                  <div className="text-sm text-white/70">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">100%</div>
                  <div className="text-sm text-white/70">Satisfaction</div>
                </div>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setShowContactModal(true)}
                  className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Free Consultation
                </button>
                
                <button
                  onClick={() => {
                    const element = document.getElementById('pricing');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center"
                >
                  <Wallet className="w-5 h-5 mr-2" />
                  View Pricing
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Content Tabs Navigation */}
        <div className="sticky top-[73px] z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
          <div className="container mx-auto px-6">
            <div className="flex overflow-x-auto scrollbar-hide">
              {[
                { id: 'overview', label: 'Overview', icon: Layers },
                { id: 'benefits', label: 'Benefits', icon: TrendingUp },
                { id: 'process', label: 'Process', icon: GitBranch },
                { id: 'features', label: 'Features', icon: Cpu },
                { id: 'pricing', label: 'Pricing', icon: Wallet },
                { id: 'case-studies', label: 'Case Studies', icon: FileText },
                { id: 'faq', label: 'FAQ', icon: MessageSquare }
              ].map((tab) => {
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      const element = document.getElementById(tab.id);
                      if (element) {
                        const offset = 100;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;
                        
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                        });
                      }
                    }}
                    className={`flex items-center px-6 py-4 font-medium whitespace-nowrap transition-all ${
                      activeTab === tab.id
                        ? 'text-white border-b-2 border-primary-500'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    aria-current={activeTab === tab.id ? 'page' : undefined}
                  >
                    <TabIcon className="w-5 h-5 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-20">
              {/* Overview Section */}
              <section id="overview" className="scroll-mt-32">
                <div className="flex items-center mb-8">
                  <div className="p-3 rounded-xl bg-primary-500/20 mr-4">
                    <Layers className="w-6 h-6 text-primary-400" />
                  </div>
                  <h2 className="text-3xl font-bold">Service Overview</h2>
                </div>
                
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-8 border border-slate-700 mb-8">
                  <p className="text-lg text-slate-300 leading-relaxed mb-6">
                    {service.longDescription}
                  </p>
                  
                  <p className="text-slate-400 leading-relaxed">
                    {service.detailedOverview}
                  </p>
                </div>
                
                {/* Gallery */}
                <ServiceGallery service={service} />
              </section>

              {/* Key Benefits */}
              <section id="benefits" className="scroll-mt-32">
                <div className="flex items-center mb-8">
                  <div className="p-3 rounded-xl bg-green-500/20 mr-4">
                    <TrendingUp className="w-6 h-6 text-green-400" />
                  </div>
                  <h2 className="text-3xl font-bold">Key Benefits</h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {service.keyBenefits?.map((benefit: any, index: number) => {
                    const BenefitIcon = benefit.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-primary-500/30 transition-all"
                      >
                        <div className="flex items-start mb-4">
                          <div className="p-3 rounded-xl bg-primary-500/20 mr-4">
                            <BenefitIcon className="w-6 h-6 text-primary-400" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                            <p className="text-slate-400">{benefit.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              {/* Development Process */}
              <section id="process" className="scroll-mt-32">
                <div className="flex items-center mb-8">
                  <div className="p-3 rounded-xl bg-purple-500/20 mr-4">
                    <GitBranch className="w-6 h-6 text-purple-400" />
                  </div>
                  <h2 className="text-3xl font-bold">Our Development Process</h2>
                </div>
                
                {service.developmentProcess ? (
                  <ProcessTimeline process={service.developmentProcess} />
                ) : (
                  <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
                    <p className="text-slate-400 text-center">Process details coming soon...</p>
                  </div>
                )}
              </section>

              {/* Features & Capabilities */}
              <section id="features" className="scroll-mt-32">
                <div className="flex items-center mb-8">
                  <div className="p-3 rounded-xl bg-cyan-500/20 mr-4">
                    <Cpu className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h2 className="text-3xl font-bold">Features & Capabilities</h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {service.features?.map((feature: any, index: number) => {
                    const FeatureIcon = feature.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.02 }}
                        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-primary-500/30 transition-all group"
                      >
                        <div className="flex items-start mb-3">
                          <div className="p-3 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 mr-4 group-hover:scale-110 transition-transform">
                            <FeatureIcon className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="text-xl font-semibold mb-2">{feature.name}</h4>
                            <p className="text-slate-400">{feature.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              {/* Use Cases */}
              {service.useCases && (
                <section className="scroll-mt-32">
                  <div className="flex items-center mb-8">
                    <div className="p-3 rounded-xl bg-blue-500/20 mr-4">
                      <Briefcase className="w-6 h-6 text-blue-400" />
                    </div>
                    <h2 className="text-3xl font-bold">Perfect For</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {service.useCases.map((useCase: any, index: number) => {
                      const UseCaseIcon = useCase.icon;
                      return (
                        <div
                          key={index}
                          className="bg-slate-800/30 p-6 rounded-2xl border border-slate-700"
                        >
                          <div className="flex items-center mb-4">
                            <div className="p-2 rounded-lg bg-blue-500/20 mr-3">
                              <UseCaseIcon className="w-5 h-5 text-blue-400" />
                            </div>
                            <h4 className="text-lg font-semibold">{useCase.title}</h4>
                          </div>
                          <p className="text-slate-400 mb-3">{useCase.description}</p>
                          {useCase.examples && (
                            <div className="flex flex-wrap gap-2">
                              {useCase.examples.map((example: string, i: number) => (
                                <span
                                  key={i}
                                  className="px-3 py-1 bg-slate-900/50 rounded-full text-sm text-slate-300"
                                >
                                  {example}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Success Metrics */}
              {service.successMetrics && (
                <section className="scroll-mt-32">
                  <div className="flex items-center mb-8">
                    <div className="p-3 rounded-xl bg-emerald-500/20 mr-4">
                      <Target className="w-6 h-6 text-emerald-400" />
                    </div>
                    <h2 className="text-3xl font-bold">Success Metrics</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {service.successMetrics.map((metric: any, index: number) => (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 text-center"
                      >
                        <div className="text-2xl font-bold text-white mb-2">{metric.target}</div>
                        <div className="text-sm text-slate-300 mb-1">{metric.metric}</div>
                        <div className="text-xs text-slate-500">vs {metric.current}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Case Studies */}
              {service.caseStudies && (
                <section id="case-studies" className="scroll-mt-32">
                  <div className="flex items-center mb-8">
                    <div className="p-3 rounded-xl bg-amber-500/20 mr-4">
                      <FileText className="w-6 h-6 text-amber-400" />
                    </div>
                    <h2 className="text-3xl font-bold">Case Studies</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {service.caseStudies.map((study: any, index: number) => (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-lg font-semibold">{study.client}</h4>
                          <div className="px-3 py-1 bg-primary-500/20 rounded-full text-sm text-primary-400">
                            Case Study
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <div className="text-sm text-slate-400 mb-1">Challenge</div>
                            <p className="text-slate-300">{study.challenge}</p>
                          </div>
                          
                          <div>
                            <div className="text-sm text-slate-400 mb-1">Our Solution</div>
                            <p className="text-slate-300">{study.solution}</p>
                          </div>
                          
                          <div>
                            <div className="text-sm text-slate-400 mb-1">Results</div>
                            <p className="text-slate-300">{study.results}</p>
                          </div>
                          
                          <div>
                            <div className="text-sm text-slate-400 mb-2">Key Metrics</div>
                            <div className="flex flex-wrap gap-2">
                              {study.metrics.map((metric: string, i: number) => (
                                <span
                                  key={i}
                                  className="px-3 py-1 bg-green-500/10 rounded-full text-sm text-green-400"
                                >
                                  {metric}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Testimonials */}
              {service.testimonials && (
                <section className="scroll-mt-32">
                  <div className="flex items-center mb-8">
                    <div className="p-3 rounded-xl bg-pink-500/20 mr-4">
                      <MessageSquare className="w-6 h-6 text-pink-400" />
                    </div>
                    <h2 className="text-3xl font-bold">Client Testimonials</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {service.testimonials.map((testimonial: any, index: number) => (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700"
                      >
                        <div className="flex items-start mb-6">
                          <div className="text-4xl text-yellow-400 mr-4">"</div>
                          <p className="text-lg italic text-slate-300 leading-relaxed">
                            {testimonial.quote}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-full flex items-center justify-center mr-4">
                              <span className="font-bold text-lg">
                                {testimonial.author.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <p className="font-semibold">{testimonial.author}</p>
                              <p className="text-sm text-slate-400">
                                {testimonial.role}, {testimonial.company}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                            ))}
                          </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-slate-700">
                          <div className="flex items-center justify-between text-sm text-slate-500">
                            <span>{testimonial.project}</span>
                            <span>{testimonial.duration}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* FAQ Section */}
              <section id="faq" className="scroll-mt-32">
                <div className="flex items-center mb-8">
                  <div className="p-3 rounded-xl bg-indigo-500/20 mr-4">
                    <MessageSquare className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
                </div>
                
                {service.faqs ? (
                  <FAQAccordion faqs={service.faqs} />
                ) : (
                  <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
                    <p className="text-slate-400 text-center">FAQs coming soon...</p>
                  </div>
                )}
              </section>

              {/* CTA Section */}
              <section className="scroll-mt-32">
                <div className="bg-gradient-to-br from-primary-600/20 via-primary-600/10 to-accent-600/20 rounded-2xl p-8 border border-primary-500/30 text-center">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    Ready to Transform Your Business?
                  </h3>
                  <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                    Join hundreds of satisfied clients who have accelerated their growth with our expert services.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={() => setShowContactModal(true)}
                      className="bg-gradient-to-r from-primary-600 to-accent-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                    >
                      Start Your Project Today
                    </button>
                    <button
                      onClick={() => router.push('/contact')}
                      className="border-2 border-primary-500/30 text-primary-400 px-8 py-3 rounded-full font-semibold hover:bg-primary-500/10 transition-all"
                    >
                      Schedule a Call
                    </button>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-8">
              {/* Pricing Card */}
              <div
                id="pricing"
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 sticky top-40"
              >
                <div className="flex items-center mb-6">
                  <div className="p-2 rounded-lg bg-primary-500/20 mr-3">
                    <Wallet className="w-5 h-5 text-primary-400" />
                  </div>
                  <h3 className="text-2xl font-bold">Pricing & Timeline</h3>
                </div>
                
                <div className="space-y-6 mb-8">
                  <div>
                    <div className="text-sm text-slate-400 mb-2">Starting From</div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
                      {service.pricing.range}
                    </div>
                    <div className="text-sm text-slate-400 mt-1">{service.pricing.type}</div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Project Timeline</div>
                        <div className="text-sm text-slate-400">{service.timeline}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Support Included</div>
                        <div className="text-sm text-slate-400">1-6 months post-launch</div>
                      </div>
                    </div>
                    
                    {service.team && (
                      <div className="flex items-center">
                        <Users className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                        <div>
                          <div className="font-medium">Team Size</div>
                          <div className="text-sm text-slate-400">{service.team.size}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={() => setShowContactModal(true)}
                    className="w-full bg-gradient-to-r from-primary-600 to-accent-500 text-white py-4 rounded-xl font-semibold hover:shadow-xl transition-all transform hover:scale-[1.02]"
                  >
                    Get Custom Quote
                  </button>
                  
                  <button
                    onClick={() => {
                      const element = document.getElementById('faq');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full bg-slate-800 text-white py-4 rounded-xl font-semibold hover:bg-slate-700 transition-colors border border-slate-700"
                  >
                    View FAQ First
                  </button>
                </div>
                
                <div className="mt-8 pt-8 border-t border-slate-700">
                  <div className="text-sm text-slate-400 mb-2">Need help deciding?</div>
                  <div className="space-y-3">
                    <button
                      onClick={() => router.push('/contact')}
                      className="w-full flex items-center justify-between p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
                    >
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-3 text-slate-400" />
                        <span>Schedule a Call</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                    
                    <button
                      onClick={() => router.push('/contact')}
                      className="w-full flex items-center justify-between p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
                    >
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-3 text-slate-400" />
                        <span>Email Inquiry</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Technologies Used */}
              {service.technologies && (
                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                  <div className="flex items-center mb-4">
                    <div className="p-2 rounded-lg bg-blue-500/20 mr-3">
                      <Code className="w-5 h-5 text-blue-400" />
                    </div>
                    <h4 className="font-semibold">Technologies We Use</h4>
                  </div>
                  
                  <div className="space-y-4">
                    {Object.entries(service.technologies).map(([category, techs]) => (
                      <div key={category}>
                        <div className="text-sm text-slate-400 mb-2 capitalize">{category}</div>
                        <div className="flex flex-wrap gap-2">
                          {(techs as string[]).map((tech: string) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-slate-900 rounded-full text-sm border border-slate-700 hover:border-primary-500/50 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Services */}
              {service.additionalServices && (
                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                  <div className="flex items-center mb-4">
                    <div className="p-2 rounded-lg bg-green-500/20 mr-3">
                      <Settings className="w-5 h-5 text-green-400" />
                    </div>
                    <h4 className="font-semibold">Additional Services</h4>
                  </div>
                  
                  <div className="space-y-2">
                    {service.additionalServices.map((additionalService: string, index: number) => (
                      <div key={index} className="flex items-center text-slate-300">
                        <ChevronRight className="w-4 h-4 text-slate-500 mr-2" />
                        <span className="text-sm">{additionalService}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Services */}
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <div className="flex items-center mb-4">
                  <div className="p-2 rounded-lg bg-purple-500/20 mr-3">
                    <GitMerge className="w-5 h-5 text-purple-400" />
                  </div>
                  <h4 className="font-semibold">Often Combined With</h4>
                </div>
                
                <div className="space-y-3">
                  {SERVICES.filter(s => s.slug !== service.slug)
                    .slice(0, 3)
                    .map((related) => (
                      <Link
                        key={related.slug}
                        href={`/services/${related.slug}`}
                        className="flex items-center p-3 rounded-lg hover:bg-slate-700/50 transition-colors group"
                      >
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${related.gradient} mr-3`}>
                          <related.icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium group-hover:text-primary-400 transition-colors">
                            {related.title}
                          </div>
                          <div className="text-xs text-slate-400">{related.description}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                      </Link>
                    ))}
                </div>
                
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center text-primary-400 hover:text-primary-300 text-sm"
                >
                  View All Services
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>

              {/* Quick Contact */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700">
                <h4 className="font-semibold mb-4">Quick Contact</h4>
                <div className="space-y-3">
                  <div className="flex items-center text-slate-300">
                    <Phone className="w-4 h-4 mr-3 text-slate-400" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center text-slate-300">
                    <Mail className="w-4 h-4 mr-3 text-slate-400" />
                    <span>contact@ayonton.com</span>
                  </div>
                  <div className="flex items-center text-slate-300">
                    <Clock className="w-4 h-4 mr-3 text-slate-400" />
                    <span>Mon-Fri, 9AM-6PM EST</span>
                  </div>
                </div>
                
                <button
                  onClick={() => setShowContactModal(true)}
                  className="w-full mt-6 border border-primary-500/30 text-primary-400 py-3 rounded-lg font-medium hover:bg-primary-500/10 transition-colors"
                >
                  Send Quick Message
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="bg-gradient-to-r from-primary-600/20 to-accent-500/20 border-t border-slate-800">
          <div className="container mx-auto px-6 py-12">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-slate-300 mb-8">
                Take the first step towards transforming your business with our expert services.
                Schedule a free consultation today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setShowContactModal(true)}
                  className="bg-gradient-to-r from-primary-600 to-accent-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                >
                  Start Your Project Now
                </button>
                <button
                  onClick={() => router.push('/contact')}
                  className="border-2 border-slate-700 text-slate-300 px-8 py-4 rounded-full font-semibold hover:bg-slate-800 transition-colors"
                >
                  View All Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceDetailPage;