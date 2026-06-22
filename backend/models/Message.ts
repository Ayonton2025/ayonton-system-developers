// backend/models/Message.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
  senderId: mongoose.Types.ObjectId;
  receiverId?: mongoose.Types.ObjectId;
  projectId?: mongoose.Types.ObjectId;
  taskId?: mongoose.Types.ObjectId;
  content: string;
  type: 'text' | 'file' | 'system';
  attachments: {
    name: string;
    url: string;
    type: string;
    size: number;
  }[];
  read: boolean;
  readAt?: Date;
  deletedFor: mongoose.Types.ObjectId[];
  parentMessageId?: mongoose.Types.ObjectId;
  reactions: {
    userId: mongoose.Types.ObjectId;
    emoji: string;
    createdAt: Date;
  }[];
  createdAt: Date;
}

const MessageSchema: Schema = new Schema({
  senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  receiverId: { type: Schema.Types.ObjectId, ref: 'User' },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
  taskId: { type: Schema.Types.ObjectId, ref: 'Task' },
  content: { type: String, required: true },
  type: {
    type: String,
    enum: ['text', 'file', 'system'],
    default: 'text'
  },
  attachments: [{
    name: String,
    url: String,
    type: String,
    size: Number
  }],
  read: { type: Boolean, default: false },
  readAt: { type: Date },
  deletedFor: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  parentMessageId: { type: Schema.Types.ObjectId, ref: 'Message' },
  reactions: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    emoji: String,
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

// Indexes for message queries
MessageSchema.index({ senderId: 1, receiverId: 1, createdAt: -1 });
MessageSchema.index({ projectId: 1, createdAt: -1 });
MessageSchema.index({ read: 1 });

export default mongoose.model<IMessage>('Message', MessageSchema);