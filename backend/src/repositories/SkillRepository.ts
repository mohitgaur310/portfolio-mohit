import { Skill } from '../models';
import type { ISkill } from '../interfaces';
import { BaseRepository } from './BaseRepository';

export class SkillRepository extends BaseRepository<ISkill> {
  constructor() {
    super(Skill);
  }
}

export const skillRepository = new SkillRepository();
