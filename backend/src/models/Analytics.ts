import { Schema, model } from 'mongoose';
import type { IAnalyticsEvent, IDailyStat } from '../interfaces';

const analyticsEventSchema = new Schema<IAnalyticsEvent>(
  {
    path: { type: String, required: true, index: true },
    referrer: { type: String },
    country: { type: String, index: true },
    deviceType: { type: String, index: true },
    browser: { type: String, index: true },
    os: { type: String },
    ipHash: { type: String, index: true },
    sessionId: { type: String, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

analyticsEventSchema.index({ createdAt: -1 });
analyticsEventSchema.index({ path: 1, createdAt: -1 });

const dailyStatSchema = new Schema<IDailyStat>(
  {
    date: { type: String, required: true, unique: true, index: true },
    visitors: { type: Number, default: 0 },
    pageViews: { type: Number, default: 0 },
    uniqueSessions: { type: Number, default: 0 },
    devices: { type: Map, of: Number, default: {} },
    browsers: { type: Map, of: Number, default: {} },
    countries: { type: Map, of: Number, default: {} },
    topPages: {
      type: [
        {
          path: String,
          views: Number,
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
);

export const AnalyticsEvent = model<IAnalyticsEvent>('AnalyticsEvent', analyticsEventSchema);
export const DailyStat = model<IDailyStat>('DailyStat', dailyStatSchema);
