import { Db } from 'mongodb';
import { logger, seedLogger } from '../utils/logger';

export const seedSampleProjects = async (db: Db): Promise<void> => {
  try {
    seedLogger.start('sample_projects');
    
    logger.info('ℹ️  Sample projects seeding disabled - using real data from actual applications');
    logger.info('✅ To add projects: Create them through the application UI');
    
    seedLogger.success('sample_projects');

  } catch (error) {
    seedLogger.error('sample_projects', error);
    throw error;
  }
};
        title: 'Corporate Website Redesign',
        description: 'Complete redesign of corporate website with modern design, improved user experience, and content management system.',
        client: {
          userId: client._id,
          name: client.name,
          email: client.email,
          phone: client.profile?.phone || '+1234567890',
          company: client.profile?.company || 'Client Corp'
        },
        budget: {
          amount: 4500,
          currency: 'USD',
          paymentPlan: 'milestone'
        },
        timeline: {
          startDate: new Date('2024-01-15'),
          endDate: new Date('2024-03-15'),
          milestones: [
            {
              title: 'Design Phase Completion',
              description: 'Complete website design mockups and get client approval',
              dueDate: new Date('2024-01-30'),
              amount: 1500,
              status: 'completed'
            },
            {
              title: 'Development Phase Completion',
              description: 'Complete frontend and backend development',
              dueDate: new Date('2024-02-28'),
              amount: 2000,
              status: 'in-progress'
            },
            {
              title: 'Testing & Deployment',
              description: 'Final testing, bug fixes, and production deployment',
              dueDate: new Date('2024-03-15'),
              amount: 1000,
              status: 'pending'
            }
          ]
        },
        technologies: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
        requirements: [
          'Responsive design for all devices',
          'Content management system',
          'Contact form with email notifications',
          'SEO optimization',
          'Google Analytics integration'
        ],
        status: 'active',
        paymentStatus: 'partial',
        team: [
          {
            userId: developer._id,
            role: 'Lead Developer'
          }
        ],
        files: [],
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date()
      },
      {
        title: 'E-Commerce Mobile App',
        description: 'Development of a cross-platform mobile application for online shopping with payment integration and push notifications.',
        client: {
          userId: client._id,
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          phone: '+1234567893',
          company: 'Fashion Store Inc.'
        },
        budget: {
          amount: 8500,
          currency: 'USD',
          paymentPlan: 'one-time'
        },
        timeline: {
          startDate: new Date('2024-02-01'),
          endDate: new Date('2024-04-15'),
          milestones: [
            {
              title: 'UI/UX Design Approval',
              description: 'Complete app design and get client sign-off',
              dueDate: new Date('2024-02-15'),
              amount: 2000,
              status: 'completed'
            },
            {
              title: 'Core Features Development',
              description: 'Implement product catalog, cart, and user authentication',
              dueDate: new Date('2024-03-15'),
              amount: 4000,
              status: 'completed'
            },
            {
              title: 'Payment & Checkout Integration',
              description: 'Integrate payment gateway and complete checkout flow',
              dueDate: new Date('2024-03-31'),
              amount: 1500,
              status: 'in-progress'
            },
            {
              title: 'Testing & App Store Submission',
              description: 'Final testing and submission to app stores',
              dueDate: new Date('2024-04-15'),
              amount: 1000,
              status: 'pending'
            }
          ]
        },
        technologies: ['React Native', 'Node.js', 'MongoDB', 'Stripe', 'Firebase'],
        requirements: [
          'iOS and Android compatibility',
          'Payment gateway integration',
          'Push notifications',
          'User reviews and ratings',
          'Order tracking system'
        ],
        status: 'active',
        paymentStatus: 'partial',
        team: [
          {
            userId: developer._id,
            role: 'Mobile Developer'
          }
        ],
        files: [],
        createdAt: new Date('2024-01-25'),
        updatedAt: new Date()
      },
      {
        title: 'Inventory Management System',
        description: 'Custom inventory management system with real-time tracking, reporting, and supplier management features.',
        client: {
          userId: client._id,
          name: 'Mike Wilson',
          email: 'mike@warehouse.com',
          phone: '+1234567894',
          company: 'Wilson Distributors'
        },
        budget: {
          amount: 12000,
          currency: 'USD',
          paymentPlan: 'milestone'
        },
        timeline: {
          startDate: new Date('2024-03-01'),
          endDate: new Date('2024-06-01'),
          milestones: [
            {
              title: 'Requirements Analysis & Planning',
              description: 'Gather requirements and create project plan',
              dueDate: new Date('2024-03-15'),
              amount: 2000,
              status: 'completed'
            },
            {
              title: 'Database Design & Development',
              description: 'Design and implement database structure',
              dueDate: new Date('2024-04-01'),
              amount: 3000,
              status: 'in-progress'
            }
          ]
        },
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Express', 'Material-UI'],
        requirements: [
          'Real-time inventory tracking',
          'Barcode scanning support',
          'Supplier management',
          'Reporting and analytics',
          'Multi-user access control'
        ],
        status: 'active',
        paymentStatus: 'partial',
        team: [
          {
            userId: developer._id,
            role: 'Full-Stack Developer'
          }
        ],
        files: [],
        createdAt: new Date('2024-02-20'),
        updatedAt: new Date()
      }
    ];

    for (const project of sampleProjects) {
      const existingProject = await db.collection('projects').findOne({ title: project.title });
      
      if (!existingProject) {
        await db.collection('projects').insertOne(project);
        logger.info(`✅ Sample project created: ${project.title}`);
      } else {
        logger.info(`ℹ️  Sample project already exists: ${project.title}`);
      }
    }

    logger.info('✅ Sample projects seeding completed');
    seedLogger.success('sample_projects'); // FIXED: Using seedLogger

  } catch (error) {
    seedLogger.error('sample_projects', error); // FIXED: Using seedLogger
    throw error;
  }
};