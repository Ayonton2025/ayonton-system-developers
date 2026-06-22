import { Db } from 'mongodb';
import { logger, seedLogger } from '../utils/logger';

export const seedServices = async (db: Db): Promise<void> => {
  try {
    seedLogger.start('services_data');
    
    logger.info('ℹ️  Services seeding disabled - using real data from actual applications');
    logger.info('✅ To add services: Create them through the application UI');
    
    seedLogger.success('services_data');

  } catch (error) {
    seedLogger.error('services_data', error);
    throw error;
  }
};
        features: [
          'React/Next.js Frontend',
          'Node.js/Express Backend',
          'Database Design & Integration',
          'RESTful API Development',
          'Responsive Design',
          'Deployment & Hosting',
          '3 Months Technical Support'
        ],
        pricing: {
          type: 'fixed',
          amount: 2999,
          currency: 'USD',
          customPricing: true
        },
        deliveryTime: '4-6 weeks',
        technologies: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
        image: '/images/services/fullstack.jpg',
        isActive: true,
        isFeatured: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'E-Commerce Platform',
        description: 'Feature-rich e-commerce solution with product management, shopping cart, payment integration, and order processing.',
        category: 'E-Commerce',
        features: [
          'Product Catalog Management',
          'Shopping Cart & Checkout',
          'Payment Gateway Integration',
          'Order Management System',
          'Inventory Tracking',
          'Admin Dashboard',
          'SEO Optimization'
        ],
        pricing: {
          type: 'fixed',
          amount: 4999,
          currency: 'USD',
          customPricing: true
        },
        deliveryTime: '6-8 weeks',
        technologies: ['React', 'Node.js', 'Stripe', 'MongoDB', 'Redux', 'Material-UI'],
        image: '/images/services/ecommerce.jpg',
        isActive: true,
        isFeatured: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Mobile App Development',
        description: 'Cross-platform mobile application development for iOS and Android using React Native or Flutter.',
        category: 'Mobile Development',
        features: [
          'Cross-Platform Development',
          'Native Performance',
          'App Store Deployment',
          'Push Notifications',
          'Offline Capability',
          'API Integration',
          'App Maintenance'
        ],
        pricing: {
          type: 'fixed',
          amount: 3999,
          currency: 'USD',
          customPricing: true
        },
        deliveryTime: '5-7 weeks',
        technologies: ['React Native', 'Flutter', 'Firebase', 'Redux', 'TypeScript'],
        image: '/images/services/mobile.jpg',
        isActive: true,
        isFeatured: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'API Development & Integration',
        description: 'Custom API development and third-party API integration services for seamless data exchange between systems.',
        category: 'API Services',
        features: [
          'RESTful API Design',
          'GraphQL API Development',
          'Third-party API Integration',
          'API Documentation',
          'Authentication & Authorization',
          'Rate Limiting',
          'API Testing'
        ],
        pricing: {
          type: 'hourly',
          amount: 75,
          currency: 'USD',
          customPricing: false
        },
        deliveryTime: '2-3 weeks',
        technologies: ['Node.js', 'Express', 'GraphQL', 'JWT', 'Swagger', 'Jest'],
        image: '/images/services/api.jpg',
        isActive: true,
        isFeatured: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Database Design & Optimization',
        description: 'Professional database design, optimization, and migration services for improved performance and scalability.',
        category: 'Database',
        features: [
          'Database Schema Design',
          'Performance Optimization',
          'Data Migration',
          'Backup Strategies',
          'Security Implementation',
          'Query Optimization',
          'Monitoring & Maintenance'
        ],
        pricing: {
          type: 'hourly',
          amount: 65,
          currency: 'USD',
          customPricing: false
        },
        deliveryTime: '1-2 weeks',
        technologies: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Mongoose', 'Sequelize'],
        image: '/images/services/database.jpg',
        isActive: true,
        isFeatured: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Cloud Deployment & DevOps',
        description: 'Complete cloud deployment and DevOps setup with CI/CD pipelines, containerization, and monitoring.',
        category: 'DevOps',
        features: [
          'Cloud Platform Setup (AWS/Azure/GCP)',
          'Docker Containerization',
          'CI/CD Pipeline',
          'Auto-scaling Configuration',
          'Monitoring & Logging',
          'SSL Certificate Setup',
          'Disaster Recovery'
        ],
        pricing: {
          type: 'fixed',
          amount: 1999,
          currency: 'USD',
          customPricing: true
        },
        deliveryTime: '2-3 weeks',
        technologies: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'Nginx', 'PM2'],
        image: '/images/services/devops.jpg',
        isActive: true,
        isFeatured: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    for (const service of services) {
      const existingService = await db.collection('services').findOne({ name: service.name });
      
      if (!existingService) {
        await db.collection('services').insertOne(service);
        logger.info(`✅ Service created: ${service.name}`);
      } else {
        logger.info(`ℹ️  Service already exists: ${service.name}`);
      }
    }

    logger.info('✅ Services data seeding completed');
    seedLogger.success('services_data'); // FIXED: Using seedLogger

  } catch (error) {
    seedLogger.error('services_data', error); // FIXED: Using seedLogger
    throw error;
  }
};