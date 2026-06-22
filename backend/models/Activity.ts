// backend/models/Activity.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IActivity extends Document {
  userId: mongoose.Types.ObjectId;
  action: string;
  entityType: 'project' | 'task' | 'user' | 'payment' | 'file';
  entityId: mongoose.Types.ObjectId;
  changes: any;
  ipAddress?: string;
  userAgent?: string;
  metadata: any;
  createdAt: Date;
}

const ActivitySchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, required: true },
  entityType: {
    type: String,
    enum: ['project', 'task', 'user', 'payment', 'file', 'invoice', 'service'],
    required: true
  },
  entityId: { type: Schema.Types.ObjectId, required: true },
  changes: { type: Schema.Types.Mixed },
  ipAddress: { type: String },
  userAgent: { type: String },
  metadata: { type: Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now }
});

// Indexes for activity queries
ActivitySchema.index({ userId: 1, createdAt: -1 });
ActivitySchema.index({ entityType: 1, entityId: 1, createdAt: -1 });
ActivitySchema.index({ createdAt: -1 });

export default mongoose.model<IActivity>('Activity', ActivitySchema);