import { Readable } from 'stream';
import { getCloudinary, isCloudinaryConfigured } from '../config/cloudinary';
import { mediaRepository } from '../repositories/MediaRepository';
import { BadRequestError, NotFoundError } from '../utils/AppError';
import type { PaginationQuery } from '../utils/pagination';

export class MediaService {
  async upload(
    file: Express.Multer.File,
    options: { folder?: string; userId?: string } = {},
  ) {
    if (!isCloudinaryConfigured()) {
      throw new BadRequestError('Cloudinary is not configured');
    }

    const cloudinary = getCloudinary();
    const folder = options.folder || 'portfolio';

    const result = await new Promise<{
      secure_url: string;
      public_id: string;
      resource_type: string;
      format?: string;
      width?: number;
      height?: number;
      bytes: number;
    }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'auto',
          transformation:
            file.mimetype.startsWith('image/')
              ? [{ quality: 'auto', fetch_format: 'auto' }]
              : undefined,
        },
        (error, uploaded) => {
          if (error || !uploaded) return reject(error || new Error('Upload failed'));
          resolve(uploaded as never);
        },
      );

      Readable.from(file.buffer).pipe(stream);
    });

    return mediaRepository.create({
      url: result.secure_url,
      publicId: result.public_id,
      resourceType: result.resource_type,
      format: result.format,
      width: result.width,
      height: result.height,
      bytes: result.bytes,
      folder,
      uploadedBy: options.userId,
    } as never);
  }

  async list(options: PaginationQuery = {}) {
    return mediaRepository.find({}, options);
  }

  async remove(id: string) {
    const media = await mediaRepository.findById(id);
    if (!media) throw new NotFoundError('Media not found');

    if (isCloudinaryConfigured()) {
      const cloudinary = getCloudinary();
      await cloudinary.uploader.destroy(media.publicId, {
        resource_type: media.resourceType === 'raw' ? 'raw' : 'image',
      });
    }

    await mediaRepository.deleteById(id);
    return { deleted: true };
  }
}

export const mediaService = new MediaService();
