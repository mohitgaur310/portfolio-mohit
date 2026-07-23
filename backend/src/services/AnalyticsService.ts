import { createHash } from 'crypto';
import { analyticsRepository } from '../repositories/AnalyticsRepository';
import { cacheGet, cacheSet } from '../config/redis';
import { CACHE_TTL } from '../constants';

export class AnalyticsService {
  async track(input: {
    path: string;
    referrer?: string;
    country?: string;
    deviceType?: string;
    browser?: string;
    os?: string;
    sessionId?: string;
    ip?: string;
  }) {
    const ipHash = input.ip
      ? createHash('sha256').update(input.ip).digest('hex').slice(0, 24)
      : undefined;

    return analyticsRepository.track({
      path: input.path,
      referrer: input.referrer,
      country: input.country,
      deviceType: input.deviceType,
      browser: input.browser,
      os: input.os,
      sessionId: input.sessionId,
      ipHash,
    });
  }

  async overview(days = 30) {
    const key = `analytics:overview:${days}`;
    const cached = await cacheGet(key);
    if (cached) return cached;
    const data = await analyticsRepository.overview(days);
    await cacheSet(key, data, CACHE_TTL.SHORT);
    return data;
  }
}

export const analyticsService = new AnalyticsService();
