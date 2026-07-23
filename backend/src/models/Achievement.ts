import { Schema, model } from 'mongoose';
import type { IAchievement } from '../interfaces';

const achievementSchema = new Schema<IAchievement>(
  {
    label: { type: String, required: true, trim: true },
    value: { type: Number, required: true, min: 0 },
    suffix: { type: String, default: '+' },
    icon: { type: String },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

export const Achievement = model<IAchievement>('Achievement', achievementSchema);
