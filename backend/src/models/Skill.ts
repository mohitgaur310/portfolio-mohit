import { Schema, model } from 'mongoose';
import type { ISkill } from '../interfaces';

const skillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    icon: { type: String },
    percentage: { type: Number, required: true, min: 0, max: 100 },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

skillSchema.index({ category: 1, order: 1 });

export const Skill = model<ISkill>('Skill', skillSchema);
