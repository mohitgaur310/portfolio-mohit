import { Readable } from 'stream';
import { resumeRepository } from '../repositories/ResumeRepository';
import { getCloudinary, isCloudinaryConfigured } from '../config/cloudinary';
import { cacheDel, cacheGet, cacheSet } from '../config/redis';
import { CACHE_KEYS, CACHE_TTL } from '../constants';
import { BadRequestError, NotFoundError } from '../utils/AppError';

export class ResumeService {
  async getLatest() {
    const cached = await cacheGet(CACHE_KEYS.resumeLatest);
    if (cached) return cached;
    const resume = await resumeRepository.findActive();
    if (!resume) throw new NotFoundError('No active resume');
    await cacheSet(CACHE_KEYS.resumeLatest, resume, CACHE_TTL.MEDIUM);
    return resume;
  }

  async list() {
    return resumeRepository.findAll({}, { createdAt: -1 });
  }

  async upload(
    file: Express.Multer.File,
    meta: { title?: string; version?: string; userId?: string },
  ) {
    if (file.mimetype !== 'application/pdf') {
      throw new BadRequestError('Resume must be a PDF');
    }

    let fileUrl = '';
    let publicId = '';

    if (isCloudinaryConfigured()) {
      const cloudinary = getCloudinary();
      const uploaded = await new Promise<{ secure_url: string; public_id: string; bytes: number }>(
        (resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: 'portfolio/resumes',
              resource_type: 'raw',
              format: 'pdf',
            },
            (error, result) => {
              if (error || !result) return reject(error || new Error('Upload failed'));
              resolve(result as never);
            },
          );
          Readable.from(file.buffer).pipe(stream);
        },
      );
      fileUrl = uploaded.secure_url;
      publicId = uploaded.public_id;
    } else {
      // Dev fallback — store as data URL marker (not for production)
      fileUrl = `local://resume/${Date.now()}-${file.originalname}`;
      publicId = `local-${Date.now()}`;
    }

    await resumeRepository.deactivateOthers();

    const resume = await resumeRepository.create({
      title: meta.title || file.originalname,
      version: meta.version || `v${Date.now()}`,
      fileUrl,
      publicId,
      mimeType: file.mimetype,
      sizeBytes: file.size,
      isActive: true,
      uploadedBy: meta.userId,
      downloadCount: 0,
    } as never);

    await cacheDel(CACHE_KEYS.resumeLatest, CACHE_KEYS.dashboard);
    return resume;
  }

  async download(id?: string) {
    const resume = id
      ? await resumeRepository.findById(id)
      : await resumeRepository.findActive();
    if (!resume) throw new NotFoundError('Resume not found');

    await resumeRepository.incrementDownloads(resume.id);
    await cacheDel(CACHE_KEYS.resumeLatest, CACHE_KEYS.dashboard);
    return resume;
  }

  async remove(id: string) {
    const resume = await resumeRepository.deleteById(id);
    if (!resume) throw new NotFoundError('Resume not found');
    await cacheDel(CACHE_KEYS.resumeLatest, CACHE_KEYS.dashboard);
    return resume;
  }
}

export const resumeService = new ResumeService();
