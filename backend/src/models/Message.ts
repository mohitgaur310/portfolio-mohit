import { Schema, model } from 'mongoose';
import type { IMessage } from '../interfaces';
import { MESSAGE_STATUS } from '../constants';

const messageSchema = new Schema<IMessage>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: Object.values(MESSAGE_STATUS),
      default: MESSAGE_STATUS.NEW,
      index: true,
    },
    ip: { type: String },
    userAgent: { type: String },
    isSpam: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
);

messageSchema.index({ createdAt: -1 });

export const Message = model<IMessage>('Message', messageSchema);
