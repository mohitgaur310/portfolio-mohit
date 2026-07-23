import dayjs from 'dayjs';
import { AnalyticsEvent } from '../models';
import { analyticsRepository } from '../repositories/AnalyticsRepository';
import { logger } from '../config/logger';
import { env } from '../config/env';

/**
 * Aggregates yesterday's analytics events into DailyStat documents.
 * Runs once an hour in production/development.
 */
export function startAnalyticsAggregationJob() {
  if (env.NODE_ENV === 'test') return;

  const run = async () => {
    try {
      const date = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
      const start = dayjs(date).startOf('day').toDate();
      const end = dayjs(date).endOf('day').toDate();

      const [summary] = await AnalyticsEvent.aggregate([
        { $match: { createdAt: { $gte: start, $lte: end } } },
        {
          $group: {
            _id: null,
            pageViews: { $sum: 1 },
            visitors: { $addToSet: '$ipHash' },
            sessions: { $addToSet: '$sessionId' },
          },
        },
      ]);

      if (!summary) return;

      const [devices, browsers, countries, topPages] = await Promise.all([
        AnalyticsEvent.aggregate([
          { $match: { createdAt: { $gte: start, $lte: end } } },
          { $group: { _id: '$deviceType', count: { $sum: 1 } } },
        ]),
        AnalyticsEvent.aggregate([
          { $match: { createdAt: { $gte: start, $lte: end } } },
          { $group: { _id: '$browser', count: { $sum: 1 } } },
        ]),
        AnalyticsEvent.aggregate([
          { $match: { createdAt: { $gte: start, $lte: end } } },
          { $group: { _id: '$country', count: { $sum: 1 } } },
        ]),
        AnalyticsEvent.aggregate([
          { $match: { createdAt: { $gte: start, $lte: end } } },
          { $group: { _id: '$path', views: { $sum: 1 } } },
          { $sort: { views: -1 } },
          { $limit: 10 },
        ]),
      ]);

      await analyticsRepository.upsertDailyStat({
        date,
        pageViews: summary.pageViews,
        visitors: summary.visitors?.length || 0,
        uniqueSessions: summary.sessions?.length || 0,
        devices: Object.fromEntries(devices.map((d) => [d._id || 'unknown', d.count])),
        browsers: Object.fromEntries(browsers.map((d) => [d._id || 'unknown', d.count])),
        countries: Object.fromEntries(countries.map((d) => [d._id || 'unknown', d.count])),
        topPages: topPages.map((p) => ({ path: p._id, views: p.views })),
      });

      logger.info('Analytics daily aggregation complete', { date });
    } catch (error) {
      logger.warn('Analytics aggregation failed', { error: (error as Error).message });
    }
  };

  // Initial delayed run + hourly interval
  setTimeout(run, 15_000);
  setInterval(run, 60 * 60 * 1000);
}
