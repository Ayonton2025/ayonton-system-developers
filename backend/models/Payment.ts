import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IPayment extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  project?: Types.ObjectId;
  invoice?: Types.ObjectId;
  amount: number;
  currency: string;
  paymentMethod: string;
  serviceType: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  provider: 'paystack' | 'stripe' | 'flutterwave' | 'paypal';
  providerReference: string;
  providerResponse: any;
  refundedAmount: number;
  refundReason?: string;
  completedAt?: Date;
  metadata: any;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSchema = new Schema<IPayment>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  project: {
    type: Schema.Types.ObjectId,
    ref: 'Project',
  },
  invoice: {
    type: Schema.Types.ObjectId,
    ref: 'Invoice',
  },
  amount: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'USD',
  },
  paymentMethod: {
    type: String,
    required: true,
  },
  serviceType: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending',
  },
  provider: {
    type: String,
    enum: ['paystack', 'stripe', 'flutterwave', 'paypal'],
    required: true,
  },
  providerReference: {
    type: String,
    required: true,
  },
  providerResponse: {
    type: Schema.Types.Mixed,
  },
  refundedAmount: { 
    type: Number, 
    default: 0 
  },
  refundReason: String,
  completedAt: Date,
  metadata: {
    type: Schema.Types.Mixed,
    default: {},
  },
}, {
  timestamps: true,
});

export default mongoose.model<IPayment>('Payment', PaymentSchema);