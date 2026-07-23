import { Schema, model } from 'mongoose';
import type { IExperience } from '../interfaces';

const experienceSchema = new Schema<IExperience>(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    highlights: { type: [String], default: [] },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    isCurrent: { type: Boolean, default: false },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

experienceSchema.index({ order: 1, startDate: -1 });

export const Experience = model<IExperience>('Experience', experienceSchema);
