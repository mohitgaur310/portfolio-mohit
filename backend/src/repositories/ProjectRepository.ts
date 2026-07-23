import { Project } from '../models';
import type { IProject } from '../interfaces';
import { BaseRepository } from './BaseRepository';
import { buildPaginatedResult, normalizePagination, type PaginationQuery } from '../utils/pagination';

export class ProjectRepository extends BaseRepository<IProject> {
  constructor() {
    super(Project);
  }

  search(
    options: PaginationQuery & {
      category?: string;
      featured?: boolean;
      published?: boolean;
      tech?: string;
    } = {},
  ) {
    const filter: Record<string, unknown> = {};
    if (options.q) filter.$text = { $search: options.q };
    if (options.category) filter.category = options.category;
    if (typeof options.featured === 'boolean') filter.isFeatured = options.featured;
    if (typeof options.published === 'boolean') filter.isPublished = options.published;
    if (options.tech) filter.techStack = options.tech;

    const { page, limit, sort, order, skip } = normalizePagination({
      ...options,
      sort: options.sort || 'order',
      order: options.order || 'asc',
    });

    return Promise.all([
      this.model
        .find(filter as never)
        .sort({ [sort]: order } as Record<string, 1 | -1>)
        .skip(skip)
        .limit(limit)
        .exec(),
      this.model.countDocuments(filter as never),
    ]).then(([items, total]) => buildPaginatedResult(items, total, page, limit));
  }

  findBySlug(slug: string) {
    return this.model.findOne({ slug });
  }
}

export const projectRepository = new ProjectRepository();
