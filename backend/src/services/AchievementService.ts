import { achievementRepository } from '../repositories/AchievementRepository';
import { cacheDel, cacheGet, cacheSet } from '../config/redis';
import { CACHE_KEYS, CACHE_TTL } from '../constants';
import { NotFoundError } from '../utils/AppError';

export class AchievementService {
  async list() {
    const cached = await cacheGet(CACHE_KEYS.achievements);
    if (cached) return cached;
    const items = await achievementRepository.findAll({}, { order: 1 });
    await cacheSet(CACHE_KEYS.achievements, items, CACHE_TTL.LONG);
    return items;
  }

  async getById(id: string) {
    const item = await achievementRepository.findById(id);
    if (!item) throw new NotFoundError('Achievement not found');
    return item;
  }

  async create(data: Record<string, unknown>) {
    const item = await achievementRepository.create(data as never);
    await cacheDel(CACHE_KEYS.achievements, CACHE_KEYS.dashboard);
    return item;
  }

  async update(id: string, data: Record<string, unknown>) {
    const item = await achievementRepository.updateById(id, data);
    if (!item) throw new NotFoundError('Achievement not found');
    await cacheDel(CACHE_KEYS.achievements, CACHE_KEYS.dashboard);
    return item;
  }

  async remove(id: string) {
    const item = await achievementRepository.deleteById(id);
    if (!item) throw new NotFoundError('Achievement not found');
    await cacheDel(CACHE_KEYS.achievements, CACHE_KEYS.dashboard);
    return item;
  }
}

export const achievementService = new AchievementService();
