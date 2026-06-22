// backend/models/Comment.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IComment extends Document {
  content: string;
  authorId: mongoose.Types.ObjectId;
  projectId?: mongoose.Types.ObjectId;
  taskId?: mongoose.Types.ObjectId;
  fileId?: mongoose.Types.ObjectId;
  parentCommentId?: mongoose.Types.ObjectId;
  mentions: mongoose.Types.ObjectId[];
  attachments: {
    name: string;
    url: string;
    type: string;
  }[];
  reactions: {
    userId: mongoose.Types.ObjectId;
    emoji: string;
    createdAt: Date;
  }[];
  edited: boolean;
  editedAt?: Date;
  deleted: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CommentSchema: Schema = new Schema({
  content: { type: String, required: true },
  authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
  taskId: { type: Schema.Types.ObjectId, ref: 'Task' },
  fileId: { type: Schema.Types.ObjectId, ref: 'File' },
  parentCommentId: { type: Schema.Types.ObjectId, ref: 'Comment' },
  mentions: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  attachments: [{
    name: String,
    url: String,
    type: String
  }],
  reactions: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    emoji: String,
    createdAt: { type: Date, default: Date.now }
  }],
  edited: { type: Boolean, default: false },
  editedAt: { type: Date },
  deleted: { type: Boolean, default: false },
  deletedAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Indexes for comment queries
CommentSchema.index({ projectId: 1, createdAt: -1 });
CommentSchema.index({ taskId: 1, createdAt: -1 });
CommentSchema.index({ parentCommentId: 1 });

export default mongoose.model<IComment>('Comment', CommentSchema);