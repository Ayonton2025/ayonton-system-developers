// backend/models/Task.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description?: string;
  projectId: mongoose.Types.ObjectId;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assigneeId: mongoose.Types.ObjectId;
  reporterId: mongoose.Types.ObjectId;
  dueDate?: Date;
  estimatedHours?: number;
  loggedHours: number;
  labels: string[];
  attachments: {
    name: string;
    url: string;
    type: string;
    size: number;
    uploadedBy: mongoose.Types.ObjectId;
    uploadedAt: Date;
  }[];
  comments: mongoose.Types.ObjectId[];
  dependencies: mongoose.Types.ObjectId[];
  checklist: {
    title: string;
    completed: boolean;
    completedAt?: Date;
  }[];
  timeSpent: number; // in minutes
  isBillable: boolean;
  billingRate?: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

const TaskSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  status: { 
    type: String, 
    enum: ['todo', 'in-progress', 'review', 'completed'],
    default: 'todo'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  assigneeId: { type: Schema.Types.ObjectId, ref: 'User' },
  reporterId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  dueDate: { type: Date },
  estimatedHours: { type: Number, min: 0 },
  loggedHours: { type: Number, default: 0 },
  labels: [{ type: String }],
  attachments: [{
    name: String,
    url: String,
    type: String,
    size: Number,
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    uploadedAt: { type: Date, default: Date.now }
  }],
  comments: [{ type: Schema.Types.ObjectId, ref: 'Comment' }],
  dependencies: [{ type: Schema.Types.ObjectId, ref: 'Task' }],
  checklist: [{
    title: String,
    completed: { type: Boolean, default: false },
    completedAt: Date
  }],
  timeSpent: { type: Number, default: 0 }, // in minutes
  isBillable: { type: Boolean, default: true },
  billingRate: { type: Number },
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  completedAt: { type: Date }
});

export default mongoose.model<ITask>('Task', TaskSchema);