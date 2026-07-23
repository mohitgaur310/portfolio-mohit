import { Resume } from '../models';
import type { IResume } from '../interfaces';
import { BaseRepository } from './BaseRepository';

export class ResumeRepository extends BaseRepository<IResume> {
  constructor() {
    super(Resume);
  }

  findActive() {
    return this.model.findOne({ isActive: true }).sort({ createdAt: -1 });
  }

  async deactivateOthers(exceptId?: string) {
    const filter = exceptId ? { _id: { $ne: exceptId } } : {};
    await this.model.updateMany(filter, { $set: { isActive: false } });
  }

  incrementDownloads(id: string) {
    return this.model.findByIdAndUpdate(id, { $inc: { downloadCount: 1 } }, { new: true });
  }

  totalDownloads() {
    return this.model.aggregate([
      { $group: { _id: null, total: { $sum: '$downloadCount' } } },
    ]);
  }
}

export const resumeRepository = new ResumeRepository();
