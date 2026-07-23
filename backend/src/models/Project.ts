import { Schema, model } from 'mongoose';
import type { IProject } from '../interfaces';

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    tagline: { type: String, required: true, trim: true },
    overview: { type: String, required: true },
    architecture: { type: String, default: '' },
    category: { type: String, required: true, index: true },
    techStack: { type: [String], default: [], index: true },
    features: { type: [String], default: [] },
    challenges: { type: [String], default: [] },
    images: { type: [String], default: [] },
    githubUrl: { type: String },
    demoUrl: { type: String },
    isFeatured: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0, index: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

projectSchema.index({ title: 'text', tagline: 'text', overview: 'text' });
projectSchema.index({ isPublished: 1, order: 1 });

export const Project = model<IProject>('Project', projectSchema);
