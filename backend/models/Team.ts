// backend/models/Team.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ITeam extends Document {
  name: string;
  description?: string;
  leaderId: mongoose.Types.ObjectId;
  members: {
    userId: mongoose.Types.ObjectId;
    role: string;
    joinedAt: Date;
    permissions: string[];
  }[];
  projects: mongoose.Types.ObjectId[];
  skills: string[];
  availability: {
    userId: mongoose.Types.ObjectId;
    hoursPerWeek: number;
    timezone: string;
    workingHours: {
      start: string;
      end: string;
      days: number[];
    };
  }[];
  performance: {
    userId: mongoose.Types.ObjectId;
    completedTasks: number;
    avgCompletionTime: number;
    rating: number;
    lastUpdated: Date;
  }[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TeamSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  leaderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    role: { type: String, required: true },
    joinedAt: { type: Date, default: Date.now },
    permissions: [{ type: String }]
  }],
  projects: [{ type: Schema.Types.ObjectId, ref: 'Project' }],
  skills: [{ type: String }],
  availability: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    hoursPerWeek: { type: Number },
    timezone: { type: String },
    workingHours: {
      start: String,
      end: String,
      days: [Number]
    }
  }],
  performance: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    completedTasks: { type: Number, default: 0 },
    avgCompletionTime: { type: Number, default: 0 },
    rating: { type: Number, min: 0, max: 5 },
    lastUpdated: { type: Date, default: Date.now }
  }],
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Indexes for team queries
TeamSchema.index({ leaderId: 1 });
TeamSchema.index({ 'members.userId': 1 });
TeamSchema.index({ skills: 1 });

export default mongoose.model<ITeam>('Team', TeamSchema);