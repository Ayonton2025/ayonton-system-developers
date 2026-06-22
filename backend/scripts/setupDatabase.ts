// C:\Users\User\Documents\ayonton-system-developers\backend\scripts\setupDatabase.ts
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const setupDatabase = async () => {
  try {
    console.log('🚀 Starting database setup...');
    
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ayonton-systems';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    const db = mongoose.connection.db;

    // Create basic indexes
    console.log('📊 Creating database indexes...');
    
    // Create user indexes
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('users').createIndex({ role: 1, isActive: 1 });
    await db.collection('users').createIndex({ createdAt: -1 });
    
    // Create project indexes
    await db.collection('projects').createIndex({ 'client.userId': 1, createdAt: -1 });
    await db.collection('projects').createIndex({ status: 1, updatedAt: -1 });
    
    // Create payment indexes
    await db.collection('payments').createIndex({ user: 1, createdAt: -1 });
    await db.collection('payments').createIndex({ status: 1, completedAt: -1 });
    
    // Seed admin and developer users
    console.log('🌱 Seeding users...');
    
    const adminExists = await db.collection('users').findOne({ email: 'admin@ayonton.com' });
    const developerExists = await db.collection('users').findOne({ email: 'developer@ayonton.com' });
    
    if (!adminExists) {
      const hashedAdminPassword = await bcrypt.hash('Admin@123', 12);
      await db.collection('users').insertOne({
        name: 'System Administrator',
        email: 'admin@ayonton.com',
        password: hashedAdminPassword,
        role: 'admin',
        profile: {
          phone: '+1234567890',
          company: 'Ayonton Systems',
          position: 'System Administrator'
        },
        preferences: {
          notifications: true,
          emailUpdates: true,
          darkMode: false,
          language: 'en'
        },
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log('✅ Admin user seeded');
      console.log('   📧 Email: admin@ayonton.com');
      console.log('   🔑 Password: Admin@123');
    } else {
      console.log('ℹ️  Admin user already exists');
    }
    
    if (!developerExists) {
      const hashedDevPassword = await bcrypt.hash('Developer@123', 12);
      await db.collection('users').insertOne({
        name: 'Jane Developer',
        email: 'developer@ayonton.com',
        password: hashedDevPassword,
        role: 'developer',
        profile: {
          phone: '+1234567892',
          company: 'Ayonton Systems',
          position: 'Senior Developer',
          skills: ['React', 'Node.js', 'MongoDB'],
          experience: '5-10',
          availability: 'full-time'
        },
        preferences: {
          notifications: true,
          emailUpdates: true,
          darkMode: false,
          language: 'en'
        },
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log('✅ Developer user seeded');
      console.log('   📧 Email: developer@ayonton.com');
      console.log('   🔑 Password: Developer@123');
    } else {
      console.log('ℹ️  Developer user already exists');
    }
    
    console.log('✅ Database setup completed successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
};

setupDatabase();