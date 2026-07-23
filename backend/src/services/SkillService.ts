import { skillRepository } from '../repositories/SkillRepository';
import { cacheDel, cacheGet, cacheSet } from '../config/redis';
import { CACHE_KEYS, CACHE_TTL } from '../constants';
import { NotFoundError } from '../utils/AppError';

export class SkillService {
  async list() {
    const cached = await cacheGet(CACHE_KEYS.skills);
    if (cached) return cached;
    const items = await skillRepository.findAll({}, { category: 1, order: 1 });
    await cacheSet(CACHE_KEYS.skills, items, CACHE_TTL.LONG);
    return items;
  }

  async getById(id: string) {
    const item = await skillRepository.findById(id);
    if (!item) throw new NotFoundError('Skill not found');
    return item;
  }

  async create(data: Record<string, unknown>) {
    const item = await skillRepository.create(data as never);
    await cacheDel(CACHE_KEYS.skills);
    return item;
  }

  async update(id: string, data: Record<string, unknown>) {
    const item = await skillRepository.updateById(id, data);
    if (!item) throw new NotFoundError('Skill not found');
    await cacheDel(CACHE_KEYS.skills);
    return item;
  }

  async remove(id: string) {
    const item = await skillRepository.deleteById(id);
    if (!item) throw new NotFoundError('Skill not found');
    await cacheDel(CACHE_KEYS.skills);
    return item;
  }
}

export const skillService = new SkillService();
