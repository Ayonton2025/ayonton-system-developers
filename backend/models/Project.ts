import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  client: {
    userId: Schema.Types.ObjectId;
    name: string;
    email: string;
    phone?: string;
    company?: string;
  };
  budget: {
    amount: number;
    currency: string;
    paymentPlan: 'one-time' | 'milestone' | 'subscription';
  };
  timeline: {
    startDate?: Date;
    endDate?: Date;
    milestones: Array<{
      _id: Schema.Types.ObjectId;
      title: string;
      description: string;
      dueDate: Date;
      amount: number;
      status: 'pending' | 'in-progress' | 'completed' | 'paid';
      completedDate?: Date;
      notes?: string;
    }>;
  };
  technologies: string[];
  requirements?: string[];
  progress: number;
  status: 'draft' | 'active' | 'completed' | 'on-hold';
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  team: Array<{
    userId: Schema.Types.ObjectId;
    name: string;
    role: string;
    avatar: string;
    joinedAt: Date;
  }>;
  files: Array<{
    name: string;
    url: string;
    uploadDate: Date;
    uploadedBy: Schema.Types.ObjectId;
  }>;
  communication: {
    chatEnabled: boolean;
    videoCallsEnabled: boolean;
    meetingLinks: string[];
  };
  settings: {
    clientAccess: boolean;
    timeTracking: boolean;
    fileSharing: boolean;
    notifications: boolean;
  };
  metadata: {
    lastActivity?: Date;
    totalMessages: number;
    totalFiles: number;
    totalTimeSpent: number;
  };
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
  
  // Virtual fields
  isOverdue: boolean;
  milestoneProgress: number;
}

const ProjectSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  description: {
    type: String,
    required: true,
    maxlength: 2000,
  },
  client: {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    company: String,
  },
  budget: {
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    paymentPlan: {
      type: String,
      enum: ['one-time', 'milestone', 'subscription'],
      default: 'one-time',
    },
  },
  timeline: {
    startDate: Date,
    endDate: Date,
    milestones: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        dueDate: { type: Date, required: true },
        amount: { type: Number, required: true, min: 0 },
        status: {
          type: String,
          enum: ['pending', 'in-progress', 'completed', 'paid'],
          default: 'pending',
        },
        completedDate: Date,
        notes: String,
      },
    ],
  },
  technologies: [String],
  requirements: [String],
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'completed', 'on-hold'],
    default: 'draft',
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'partial', 'paid', 'refunded'],
    default: 'pending',
  },
  team: [
    {
      userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
      name: String,
      role: String,
      avatar: String,
      joinedAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  files: [
    {
      name: String,
      url: String,
      uploadDate: {
        type: Date,
        default: Date.now,
      },
      uploadedBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    },
  ],
  communication: {
    chatEnabled: { type: Boolean, default: true },
    videoCallsEnabled: { type: Boolean, default: true },
    meetingLinks: [String]
  },
  settings: {
    clientAccess: { type: Boolean, default: true },
    timeTracking: { type: Boolean, default: true },
    fileSharing: { type: Boolean, default: true },
    notifications: { type: Boolean, default: true }
  },
  metadata: {
    lastActivity: Date,
    totalMessages: { type: Number, default: 0 },
    totalFiles: { type: Number, default: 0 },
    totalTimeSpent: { type: Number, default: 0 }
  },
  adminNotes: String,
}, {
  timestamps: true,
});

// Type for timeline milestone in virtual getters
interface IMilestoneVirtual {
  status: 'pending' | 'in-progress' | 'completed' | 'paid';
}

// Type for virtual field access
type ProjectVirtualThis = {
  timeline?: {
    endDate?: Date;
    milestones?: IMilestoneVirtual[];
  };
  status: 'draft' | 'active' | 'completed' | 'on-hold';
} & IProject;

// Virtual fields with proper type casting
ProjectSchema.virtual('isOverdue').get(function(this: ProjectVirtualThis): boolean {
  if (!this.timeline?.endDate || this.status === 'completed') return false;
  return this.timeline.endDate < new Date();
});

ProjectSchema.virtual('milestoneProgress').get(function(this: ProjectVirtualThis): number {
  if (!this.timeline?.milestones || this.timeline.milestones.length === 0) return 0;
  
  const completed = this.timeline.milestones.filter(
    (milestone: IMilestoneVirtual) => milestone.status === 'completed' || milestone.status === 'paid'
  ).length;
  
  return Math.round((completed / this.timeline.milestones.length) * 100);
});

// Indexes for Performance
ProjectSchema.index({ 'client.userId': 1 });
ProjectSchema.index({ status: 1 });
ProjectSchema.index({ 'timeline.endDate': 1 });
ProjectSchema.index({ createdAt: -1 });
ProjectSchema.index({ 'team.userId': 1 });
ProjectSchema.index({ paymentStatus: 1 });
ProjectSchema.index({ 'team.userId': 1, status: 1 });
ProjectSchema.index({ technologies: 1 });
ProjectSchema.index({ progress: 1 });

export default mongoose.model<IProject>('Project', ProjectSchema);