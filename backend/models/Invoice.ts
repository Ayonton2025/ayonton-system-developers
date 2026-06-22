import mongoose, { Schema, Document, Types } from 'mongoose';


export interface IInvoice extends Document {
  _id: Types.ObjectId;

  invoiceNumber: string;
  project: Types.ObjectId;
  client: Types.ObjectId;
  payment?: Types.ObjectId;
  items: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>;
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  discount: number;
  discountAmount: number;
  total: number;
  dueDate: Date;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  notes?: string;
  paidAt?: Date;
  lastReminderSent?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const InvoiceSchema = new Schema<IInvoice>({
  invoiceNumber: {
    type: String,
    required: true,
    unique: true,
  },
  project: {
    type: Schema.Types.ObjectId,
    ref: 'Project',
  },
  client: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  payment: {
    type: Schema.Types.ObjectId,
    ref: 'Payment',
  },
  items: [{
    description: String,
    quantity: Number,
    unitPrice: Number,
    total: Number,
  }],
  subtotal: {
    type: Number,
    required: true,
  },
  taxRate: {
    type: Number,
    default: 0,
  },
  taxAmount: {
    type: Number,
    default: 0,
  },
  discount: {
    type: Number,
    default: 0,
  },
  discountAmount: {
    type: Number,
    default: 0,
  },
  total: {
    type: Number,
    required: true,
  },
  dueDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'paid', 'overdue', 'cancelled'],
    default: 'pending',
  },
  notes: String,
  paidAt: Date,
  lastReminderSent: Date,
}, {
  timestamps: true,
});

export default mongoose.model<IInvoice>('Invoice', InvoiceSchema);