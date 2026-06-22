
import mongoose, { Schema, Document, Types } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: 'client' | 'admin' | 'developer';
  profile: {
    avatar?: string;
    phone?: string;
    company?: string;
    position?: string;
    // 👇 ADD THESE FIELDS FOR DEVELOPERS
    skills?: string[];
    experience?: '0-1' | '1-3' | '3-5' | '5-10' | '10+';
    portfolio?: string;
    hourlyRate?: number;
    availability?: 'full-time' | 'part-time' | 'freelance';
    timezone?: string;
    workingHours?: {
      start: string;
      end: string;
    };
    preferredCommunication?: string[]; // 'email', 'chat', 'phone', 'video'
    // 👇 ADD THESE FIELDS FOR CLIENTS
    companySize?: string;
    industry?: string;
    website?: string;
  };
  preferences: {
    notifications: boolean;
    emailUpdates: boolean;
    // 👇 ADD THESE PREFERENCES
    darkMode?: boolean;
    language?: string;
    timezone?: string;
    currency?: string; // 👈 ADD THIS
    emailNotifications?: boolean;
    pushNotifications?: boolean;
    notifyOnTaskAssignment?: boolean;
    notifyOnProjectUpdate?: boolean;
    notifyOnPayment?: boolean;
    notifyOnMessage?: boolean;
  };
  // 👇 ADD THESE NEW FIELDS
  stats?: {
    totalProjects?: number;
    completedProjects?: number;
    activeProjects?: number;
    totalHours?: number;
    onTimeDelivery?: number;
    clientSatisfaction?: number;
  };
  isActive: boolean;
  // 👇 ADD THESE AUTHENTICATION FIELDS
  isVerified?: boolean;
  verificationToken?: string;
  verificationExpires?: Date;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  twoFactorEnabled?: boolean;
  twoFactorSecret?: string;
  loginAttempts?: number;
  lockUntil?: Date;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false,
  },
  role: {
    type: String,
    enum: ['client', 'admin', 'developer'],
    default: 'client',
  },
  profile: {
    avatar: String,
    phone: String,
    company: String,
    position: String,
    // 👇 ADD THESE
    skills: [String],
    experience: {
      type: String,
      enum: ['0-1', '1-3', '3-5', '5-10', '10+']
    },
    portfolio: String,
    hourlyRate: Number,
    availability: {
      type: String,
      enum: ['full-time', 'part-time', 'freelance']
    },
    timezone: { type: String, default: 'UTC' },
    workingHours: {
      start: String,
      end: String
    },
    preferredCommunication: [String],
    companySize: String,
    industry: String,
    website: String
  },
  preferences: {
    notifications: { type: Boolean, default: true },
    emailUpdates: { type: Boolean, default: true },
    // 👇 ADD THESE
    darkMode: { type: Boolean, default: false },
    language: { type: String, default: 'en' },
    timezone: { type: String, default: 'UTC' },
    currency: { type: String, default: 'KES' }, // 👈 ADD THIS - Default to KES
    emailNotifications: { type: Boolean, default: true },
    pushNotifications: { type: Boolean, default: true },
    notifyOnTaskAssignment: { type: Boolean, default: true },
    notifyOnProjectUpdate: { type: Boolean, default: true },
    notifyOnPayment: { type: Boolean, default: true },
    notifyOnMessage: { type: Boolean, default: true }
  },
  // 👇 ADD THESE NEW FIELDS
  stats: {
    totalProjects: { type: Number, default: 0 },
    completedProjects: { type: Number, default: 0 },
    activeProjects: { type: Number, default: 0 },
    totalHours: { type: Number, default: 0 },
    onTimeDelivery: { type: Number, default: 0 },
    clientSatisfaction: { type: Number, default: 0 }
  },
  isActive: { type: Boolean, default: true },
  isVerified: { type: Boolean, default: false },
  verificationToken: String,
  verificationExpires: Date,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  twoFactorEnabled: { type: Boolean, default: false },
  twoFactorSecret: String,
  loginAttempts: { type: Number, default: 0 },
  lockUntil: Date,
  lastLogin: Date,
}, {
  timestamps: true,
});

// ===== Keep existing password hashing =====
UserSchema.pre<IUser>('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password as string, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

// ===== Keep existing comparePassword method =====
UserSchema.methods.comparePassword = async function (
  this: IUser,
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

// ===== Keep existing toJSON method =====
UserSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};

// ===== Indexes =====
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1 });
UserSchema.index({ isActive: 1 });
UserSchema.index({ createdAt: -1 });
UserSchema.index({ 'profile.skills': 1 }); // 👈 ADD THIS

export default mongoose.model<IUser>('User', UserSchema);