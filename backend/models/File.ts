// backend/models/File.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IFile extends Document {
  name: string;
  originalName: string;
  path: string;
  url: string;
  type: string;
  mimeType: string;
  size: number;
  uploadedBy: mongoose.Types.ObjectId;
  projectId?: mongoose.Types.ObjectId;
  taskId?: mongoose.Types.ObjectId;
  folderId?: mongoose.Types.ObjectId;
  isPublic: boolean;
  tags: string[];
  metadata: any;
  version: number;
  previousVersion?: mongoose.Types.ObjectId;
  downloads: number;
  accessLog: {
    userId: mongoose.Types.ObjectId;
    accessedAt: Date;
    action: 'view' | 'download' | 'edit';
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const FileSchema: Schema = new Schema({
  name: { type: String, required: true },
  originalName: { type: String, required: true },
  path: { type: String, required: true },
  url: { type: String, required: true },
  type: {
    type: String,
    enum: ['document', 'image', 'video', 'audio', 'code', 'archive', 'other'],
    required: true
  },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
  taskId: { type: Schema.Types.ObjectId, ref: 'Task' },
  folderId: { type: Schema.Types.ObjectId, ref: 'Folder' },
  isPublic: { type: Boolean, default: false },
  tags: [{ type: String }],
  metadata: { type: Schema.Types.Mixed },
  version: { type: Number, default: 1 },
  previousVersion: { type: Schema.Types.ObjectId, ref: 'File' },
  downloads: { type: Number, default: 0 },
  accessLog: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    accessedAt: { type: Date, default: Date.now },
    action: { type: String, enum: ['view', 'download', 'edit'] }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Indexes for file queries
FileSchema.index({ projectId: 1, type: 1 });
FileSchema.index({ uploadedBy: 1, createdAt: -1 });
FileSchema.index({ tags: 1 });
FileSchema.index({ name: 'text', originalName: 'text', tags: 'text' });

export default mongoose.model<IFile>('File', FileSchema);