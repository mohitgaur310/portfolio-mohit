import { Achievement } from '../models';
import type { IAchievement } from '../interfaces';
import { BaseRepository } from './BaseRepository';

export class AchievementRepository extends BaseRepository<IAchievement> {
  constructor() {
    super(Achievement);
  }
}

export const achievementRepository = new AchievementRepository();
