import { Blog } from '../models';
import type { IBlog } from '../interfaces';
import { BaseRepository } from './BaseRepository';
import { BLOG_STATUS } from '../constants';
import { buildPaginatedResult, normalizePagination, type PaginationQuery } from '../utils/pagination';

export class BlogRepository extends BaseRepository<IBlog> {
  constructor() {
    super(Blog);
  }

  findBySlug(slug: string) {
    return this.model.findOne({ slug }).populate('author', 'name email');
  }

  search(
    options: PaginationQuery & {
      category?: string;
      tag?: string;
      status?: string;
      featured?: boolean;
    } = {},
  ) {
    const filter: Record<string, unknown> = {};
    if (options.q) filter.$text = { $search: options.q };
    if (options.category) filter.category = options.category;
    if (options.tag) filter.tags = options.tag;
    if (options.status) filter.status = options.status;
    if (typeof options.featured === 'boolean') filter.isFeatured = options.featured;

    const { page, limit, sort, order, skip } = normalizePagination({
      ...options,
      sort: options.sort || 'publishedAt',
    });

    return Promise.all([
      this.model
        .find(filter as never)
        .populate('author', 'name email')
        .sort({ [sort]: order } as Record<string, 1 | -1>)
        .skip(skip)
        .limit(limit)
        .exec(),
      this.model.countDocuments(filter as never),
    ]).then(([items, total]) => buildPaginatedResult(items, total, page, limit));
  }

  publishedOnly(options: PaginationQuery = {}) {
    return this.search({ ...options, status: BLOG_STATUS.PUBLISHED });
  }
}

export const blogRepository = new BlogRepository();
