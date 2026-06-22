import mongoose, { Schema, Document } from 'mongoose';

export interface IService extends Document {
  name: string;
  description: string;
  category: string;
  features: string[];
  pricing: {
    type: 'fixed' | 'hourly' | 'custom';
    amount?: number;
    currency?: string;
    customPricing?: boolean;
  };
  deliveryTime: string;
  technologies: string[];
  image: string;
  isActive: boolean;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  features: [String],
  pricing: {
    type: {
      type: String,
      enum: ['fixed', 'hourly', 'custom'],
      required: true,
    },
    amount: Number,
    currency: {
      type: String,
      default: 'USD',
    },
    customPricing: {
      type: Boolean,
      default: false,
    },
  },
  deliveryTime: {
    type: String,
    required: true,
  },
  technologies: [String],
  image: {
    type: String,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

export default mongoose.model<IService>('Service', ServiceSchema);