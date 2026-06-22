// backend/models/Review.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IReview extends Document {
  reviewerId: mongoose.Types.ObjectId;
  revieweeId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  type: 'client-to-developer' | 'developer-to-client' | 'project';
  rating: number;
  title?: string;
  content: string;
  strengths: string[];
  areasForImprovement: string[];
  wouldRecommend: boolean;
  anonymous: boolean;
  approved: boolean;
  helpful: number;
  notHelpful: number;
  reports: {
    userId: mongoose.Types.ObjectId;
    reason: string;
    reportedAt: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema: Schema = new Schema({
  reviewerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  revieweeId: { type: Schema.Types.ObjectId, ref: 'User' },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  type: {
    type: String,
    enum: ['client-to-developer', 'developer-to-client', 'project'],
    required: true
  },
  rating: { type: Number, min: 1, max: 5, required: true },
  title: { type: String },
  content: { type: String, required: true },
  strengths: [{ type: String }],
  areasForImprovement: [{ type: String }],
  wouldRecommend: { type: Boolean },
  anonymous: { type: Boolean, default: false },
  approved: { type: Boolean, default: false },
  helpful: { type: Number, default: 0 },
  notHelpful: { type: Number, default: 0 },
  reports: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    reason: String,
    reportedAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Indexes for review queries
ReviewSchema.index({ revieweeId: 1, type: 1, createdAt: -1 });
ReviewSchema.index({ projectId: 1, type: 1 });
ReviewSchema.index({ rating: 1 });

export default mongoose.model<IReview>('Review', ReviewSchema);