import { Db } from 'mongodb';
import bcrypt from 'bcryptjs';
import { logger, seedLogger } from '../utils/logger';

export const seedAdminUser = async (db: Db): Promise<void> => {
  try {
    seedLogger.start('admin_user');

    // Check if admin already exists
    const existingAdmin = await db.collection('users').findOne({ email: 'admin@ayonton.com' });
    
    if (existingAdmin) {
      logger.info('Admin user already exists, skipping...');
      return;
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('Admin@123', 12);
    
    const adminUser = {
      name: 'System Administrator',
      email: 'admin@ayonton.com',
      password: hashedPassword,
      role: 'admin',
      profile: {
        phone: '+1234567890',
        company: 'Ayonton Systems',
        position: 'System Administrator'
      },
      preferences: {
        notifications: true,
        emailUpdates: true
      },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    await db.collection('users').insertOne(adminUser);
    
    logger.info('✅ Admin user seeded successfully');
    logger.info('📧 Email: admin@ayonton.com');
    logger.info('🔑 Password: Admin@123');
    logger.info('⚠️  Please change the password after first login!');

    seedLogger.success('admin_user');

  } catch (error) {
    seedLogger.error('admin_user', error);
    throw error;
  }
};

export const seedDeveloperUser = async (db: Db): Promise<void> => {
  try {
    seedLogger.start('developer_user');

    const developerUser = {
      name: 'Jane Developer',
      email: 'developer@ayonton.com',
      password: await bcrypt.hash('Developer@123', 12),
      role: 'developer',
      profile: {
        phone: '+1234567892',
        company: 'Ayonton Systems',
        position: 'Senior Developer'
      },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const existingDeveloper = await db.collection('users').findOne({ email: 'developer@ayonton.com' });
    
    if (!existingDeveloper) {
      await db.collection('users').insertOne(developerUser);
      logger.info('✅ Developer user created: developer@ayonton.com');
    } else {
      logger.info('ℹ️  Developer user already exists: developer@ayonton.com');
    }

    logger.info('✅ Developer user seeding completed');
    seedLogger.success('developer_user');

  } catch (error) {
    seedLogger.error('developer_user', error);
    throw error;
  }
};
    seedLogger.success('demo_users'); // FIXED: Using seedLogger

  } catch (error) {
    seedLogger.error('demo_users', error); // FIXED: Using seedLogger
    throw error;
  }
};