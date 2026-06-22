// backend/models/TimeEntry.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ITimeEntry extends Document {
  userId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  taskId?: mongoose.Types.ObjectId;
  description: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in minutes
  isBillable: boolean;
  billingRate?: number;
  status: 'running' | 'paused' | 'stopped';
  tags: string[];
  notes?: string;
  approved: boolean;
  approvedBy?: mongoose.Types.ObjectId;
  approvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TimeEntrySchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  taskId: { type: Schema.Types.ObjectId, ref: 'Task' },
  description: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date },
  duration: { type: Number, default: 0 }, // in minutes
  isBillable: { type: Boolean, default: true },
  billingRate: { type: Number },
  status: {
    type: String,
    enum: ['running', 'paused', 'stopped'],
    default: 'stopped'
  },
  tags: [{ type: String }],
  notes: { type: String },
  approved: { type: Boolean, default: false },
  approvedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  approvedAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Index for quick time entry lookups
TimeEntrySchema.index({ userId: 1, startTime: -1 });
TimeEntrySchema.index({ projectId: 1, status: 1 });
TimeEntrySchema.index({ startTime: 1 }); // For date range queries

export default mongoose.model<ITimeEntry>('TimeEntry', TimeEntrySchema);