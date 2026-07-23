import { experienceRepository } from '../repositories/ExperienceRepository';
import { cacheDel, cacheGet, cacheSet } from '../config/redis';
import { CACHE_KEYS, CACHE_TTL } from '../constants';
import { NotFoundError } from '../utils/AppError';

export class ExperienceService {
  async list() {
    const cached = await cacheGet(CACHE_KEYS.experiences);
    if (cached) return cached;
    const items = await experienceRepository.findAll({}, { order: 1, startDate: -1 });
    await cacheSet(CACHE_KEYS.experiences, items, CACHE_TTL.LONG);
    return items;
  }

  async getById(id: string) {
    const item = await experienceRepository.findById(id);
    if (!item) throw new NotFoundError('Experience not found');
    return item;
  }

  async create(data: Record<string, unknown>) {
    const item = await experienceRepository.create(data as never);
    await cacheDel(CACHE_KEYS.experiences);
    return item;
  }

  async update(id: string, data: Record<string, unknown>) {
    const item = await experienceRepository.updateById(id, data);
    if (!item) throw new NotFoundError('Experience not found');
    await cacheDel(CACHE_KEYS.experiences);
    return item;
  }

  async remove(id: string) {
    const item = await experienceRepository.deleteById(id);
    if (!item) throw new NotFoundError('Experience not found');
    await cacheDel(CACHE_KEYS.experiences);
    return item;
  }
}

export const experienceService = new ExperienceService();
