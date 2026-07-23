import { Media } from '../models';
import type { IMedia } from '../interfaces';
import { BaseRepository } from './BaseRepository';

export class MediaRepository extends BaseRepository<IMedia> {
  constructor() {
    super(Media);
  }

  findByPublicId(publicId: string) {
    return this.model.findOne({ publicId });
  }
}

export const mediaRepository = new MediaRepository();
