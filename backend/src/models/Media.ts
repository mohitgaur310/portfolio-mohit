import { Schema, model } from 'mongoose';
import type { IMedia } from '../interfaces';

const mediaSchema = new Schema<IMedia>(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true, unique: true, index: true },
    resourceType: { type: String, default: 'image' },
    format: { type: String },
    width: { type: Number },
    height: { type: Number },
    bytes: { type: Number, required: true },
    folder: { type: String, index: true },
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
);

export const Media = model<IMedia>('Media', mediaSchema);
