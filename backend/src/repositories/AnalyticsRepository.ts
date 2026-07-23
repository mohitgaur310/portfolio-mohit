import dayjs from 'dayjs';
import { AnalyticsEvent, DailyStat } from '../models';
import type { IAnalyticsEvent, IDailyStat } from '../interfaces';
import { BaseRepository } from './BaseRepository';

export class AnalyticsRepository extends BaseRepository<IAnalyticsEvent> {
  constructor() {
    super(AnalyticsEvent);
  }

  async track(event: Partial<IAnalyticsEvent>) {
    return this.create(event);
  }

  async overview(days = 30) {
    const since = dayjs().subtract(days, 'day').toDate();

    const [totals, topPages, devices, browsers, countries, daily] = await Promise.all([
      AnalyticsEvent.aggregate([
        { $match: { createdAt: { $gte: since } } },
        {
          $group: {
            _id: null,
            pageViews: { $sum: 1 },
            visitors: { $addToSet: '$ipHash' },
            sessions: { $addToSet: '$sessionId' },
          },
        },
        {
          $project: {
            _id: 0,
            pageViews: 1,
            visitors: { $size: '$visitors' },
            uniqueSessions: { $size: '$sessions' },
          },
        },
      ]),
      AnalyticsEvent.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: '$path', views: { $sum: 1 } } },
        { $sort: { views: -1 } },
        { $limit: 10 },
        { $project: { _id: 0, path: '$_id', views: 1 } },
      ]),
      AnalyticsEvent.aggregate([
        { $match: { createdAt: { $gte: since }, deviceType: { $exists: true, $ne: '' } } },
        { $group: { _id: '$deviceType', count: { $sum: 1 } } },
        { $project: { _id: 0, deviceType: '$_id', count: 1 } },
      ]),
      AnalyticsEvent.aggregate([
        { $match: { createdAt: { $gte: since }, browser: { $exists: true, $ne: '' } } },
        { $group: { _id: '$browser', count: { $sum: 1 } } },
        { $project: { _id: 0, browser: '$_id', count: 1 } },
      ]),
      AnalyticsEvent.aggregate([
        { $match: { createdAt: { $gte: since }, country: { $exists: true, $ne: '' } } },
        { $group: { _id: '$country', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 15 },
        { $project: { _id: 0, country: '$_id', count: 1 } },
      ]),
      DailyStat.find({ date: { $gte: dayjs().subtract(days, 'day').format('YYYY-MM-DD') } })
        .sort({ date: 1 })
        .lean(),
    ]);

    return {
      summary: totals[0] || { pageViews: 0, visitors: 0, uniqueSessions: 0 },
      topPages,
      devices,
      browsers,
      countries,
      daily,
    };
  }

  async upsertDailyStat(stat: Partial<IDailyStat> & { date: string }) {
    return DailyStat.findOneAndUpdate({ date: stat.date }, { $set: stat }, { upsert: true, new: true });
  }
}

export const analyticsRepository = new AnalyticsRepository();
