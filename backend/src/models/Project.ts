import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  client: {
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
    startDate: Date;
    endDate: Date;
    milestones: Array<{
      title: string;
      description: string;
      dueDate: Date;
      amount: number;
      status: 'pending' | 'in-progress' | 'completed' | 'paid';
    }>;
  };
  technologies: string[];
  status: 'draft' | 'active' | 'completed' | 'on-hold';
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  team: Array<{
    userId: Schema.Types.ObjectId;
    role: string;
  }>;
  files: Array<{
    name: string;
    url: string;
    uploadDate: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  client: {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: String,
    company: String
  },
  budget: {
    amount: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'USD'
    },
    paymentPlan: {
      type: String,
      enum: ['one-time', 'milestone', 'subscription'],
      default: 'one-time'
    }
  },
  timeline: {
    startDate: Date,
    endDate: Date,
    milestones: [{
      title: String,
      description: String,
      dueDate: Date,
      amount: Number,
      status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed', 'paid'],
        default: 'pending'
      }
    }]
  },
  technologies: [String],
  status: {
    type: String,
    enum: ['draft', 'active', 'completed', 'on-hold'],
    default: 'draft'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'partial', 'paid', 'refunded'],
    default: 'pending'
  },
  team: [{
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    role: String
  }],
  files: [{
    name: String,
    url: String,
    uploadDate: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
ProjectSchema.index({ 'client.email': 1 });
ProjectSchema.index({ status: 1 });
ProjectSchema.index({ createdAt: 1 });

export default mongoose.model<IProject>('Project', ProjectSchema);