import { Schema, model } from 'mongoose';
import type { IResume } from '../interfaces';

const resumeSchema = new Schema<IResume>(
  {
    title: { type: String, required: true },
    version: { type: String, required: true },
    fileUrl: { type: String, required: true },
    publicId: { type: String },
    mimeType: { type: String, required: true },
    sizeBytes: { type: Number, required: true },
    downloadCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
);

resumeSchema.index({ isActive: 1, createdAt: -1 });

export const Resume = model<IResume>('Resume', resumeSchema);
