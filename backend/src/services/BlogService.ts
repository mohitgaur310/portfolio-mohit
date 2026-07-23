import { blogRepository } from '../repositories/BlogRepository';
import { cacheDelByPattern, cacheGet, cacheSet } from '../config/redis';
import { BLOG_STATUS, CACHE_KEYS, CACHE_TTL } from '../constants';
import { NotFoundError } from '../utils/AppError';
import { toSlug } from '../utils/slug';
import type { PaginationQuery } from '../utils/pagination';

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export class BlogService {
  async listPublic(
    options: PaginationQuery & { category?: string; tag?: string; featured?: boolean },
  ) {
    const key = CACHE_KEYS.blogs(JSON.stringify({ ...options, status: 'published' }));
    const cached = await cacheGet(key);
    if (cached) return cached;
    const result = await blogRepository.publishedOnly(options);
    await cacheSet(key, result, CACHE_TTL.MEDIUM);
    return result;
  }

  async listAdmin(
    options: PaginationQuery & {
      category?: string;
      tag?: string;
      status?: string;
      featured?: boolean;
    },
  ) {
    return blogRepository.search(options);
  }

  async getBySlug(slug: string) {
    const cached = await cacheGet(CACHE_KEYS.blog(slug));
    if (cached) return cached;
    const blog = await blogRepository.findBySlug(slug);
    if (!blog || blog.status !== BLOG_STATUS.PUBLISHED) {
      throw new NotFoundError('Blog not found');
    }
    await cacheSet(CACHE_KEYS.blog(slug), blog, CACHE_TTL.MEDIUM);
    return blog;
  }

  async getById(id: string) {
    const blog = await blogRepository.findById(id);
    if (!blog) throw new NotFoundError('Blog not found');
    return blog;
  }

  async create(authorId: string, data: Record<string, unknown>) {
    const slugBase = toSlug(String(data.title));
    const existing = await blogRepository.findBySlug(slugBase);
    const slug = existing ? `${slugBase}-${Date.now()}` : slugBase;
    const status = (data.status as string) || BLOG_STATUS.DRAFT;

    const blog = await blogRepository.create({
      ...data,
      slug,
      author: authorId,
      readingTimeMinutes: estimateReadingTime(String(data.content)),
      publishedAt: status === BLOG_STATUS.PUBLISHED ? new Date() : undefined,
    } as never);

    await cacheDelByPattern('blogs:*');
    return blog;
  }

  async update(id: string, data: Record<string, unknown>) {
    const existing = await blogRepository.findById(id);
    if (!existing) throw new NotFoundError('Blog not found');

    if (data.title) data.slug = toSlug(String(data.title));
    if (data.content) data.readingTimeMinutes = estimateReadingTime(String(data.content));

    if (data.status === BLOG_STATUS.PUBLISHED && existing.status !== BLOG_STATUS.PUBLISHED) {
      data.publishedAt = new Date();
    }

    const blog = await blogRepository.updateById(id, data);
    await cacheDelByPattern('blogs:*');
    await cacheDelByPattern('blog:*');
    return blog;
  }

  async remove(id: string) {
    const blog = await blogRepository.deleteById(id);
    if (!blog) throw new NotFoundError('Blog not found');
    await cacheDelByPattern('blogs:*');
    await cacheDelByPattern('blog:*');
    return blog;
  }
}

export const blogService = new BlogService();
