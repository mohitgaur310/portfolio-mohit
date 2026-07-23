import { Experience } from '../models';
import type { IExperience } from '../interfaces';
import { BaseRepository } from './BaseRepository';

export class ExperienceRepository extends BaseRepository<IExperience> {
  constructor() {
    super(Experience);
  }
}

export const experienceRepository = new ExperienceRepository();
