// backend/models/ServiceRequest.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IServiceRequest extends Document {
  clientId: mongoose.Types.ObjectId;
  serviceId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  timeline: {
    startDate?: Date;
    endDate?: Date;
    isFlexible: boolean;
  };
  requirements: string[];
  attachments: {
    name: string;
    url: string;
    type: string;
  }[];
  status: 'draft' | 'submitted' | 'reviewing' | 'approved' | 'rejected' | 'converted';
  assignedTo?: mongoose.Types.ObjectId;
  projectId?: mongoose.Types.ObjectId;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceRequestSchema: Schema = new Schema({
  clientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  serviceId: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: {
    min: { type: Number, required: true },
    max: { type: Number, required: true },
    currency: { type: String, default: 'USD' }
  },
  timeline: {
    startDate: { type: Date },
    endDate: { type: Date },
    isFlexible: { type: Boolean, default: true }
  },
  requirements: [{ type: String }],
  attachments: [{
    name: String,
    url: String,
    type: String
  }],
  status: {
    type: String,
    enum: ['draft', 'submitted', 'reviewing', 'approved', 'rejected', 'converted'],
    default: 'draft'
  },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Indexes for service request queries
ServiceRequestSchema.index({ clientId: 1, status: 1, createdAt: -1 });
ServiceRequestSchema.index({ serviceId: 1, status: 1 });

export default mongoose.model<IServiceRequest>('ServiceRequest', ServiceRequestSchema);