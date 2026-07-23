import { projectRepository } from '../repositories/ProjectRepository';
import { cacheDelByPattern, cacheGet, cacheSet } from '../config/redis';
import { CACHE_KEYS, CACHE_TTL } from '../constants';
import { NotFoundError } from '../utils/AppError';
import { toSlug } from '../utils/slug';
import type { PaginationQuery } from '../utils/pagination';

export class ProjectService {
  async list(
    options: PaginationQuery & {
      category?: string;
      featured?: boolean;
      published?: boolean;
      tech?: string;
    },
  ) {
    const cacheKey = CACHE_KEYS.projects(JSON.stringify(options));
    const cached = await cacheGet<Awaited<ReturnType<typeof projectRepository.search>>>(cacheKey);
    if (cached) return cached;

    const result = await projectRepository.search(options);
    await cacheSet(cacheKey, result, CACHE_TTL.MEDIUM);
    return result;
  }

  async getById(id: string) {
    const project = await projectRepository.findById(id);
    if (!project) throw new NotFoundError('Project not found');
    return project;
  }

  async getBySlug(slug: string) {
    const cached = await cacheGet(CACHE_KEYS.project(slug));
    if (cached) return cached;

    const project = await projectRepository.findBySlug(slug);
    if (!project || !project.isPublished) throw new NotFoundError('Project not found');
    await cacheSet(CACHE_KEYS.project(slug), project, CACHE_TTL.MEDIUM);
    return project;
  }

  async create(data: Record<string, unknown>) {
    const slug = toSlug(String(data.title));
    const existing = await projectRepository.findBySlug(slug);
    const finalSlug = existing ? `${slug}-${Date.now()}` : slug;
    const project = await projectRepository.create({ ...data, slug: finalSlug } as never);
    await cacheDelByPattern('projects:*');
    return project;
  }

  async update(id: string, data: Record<string, unknown>) {
    if (data.title) data.slug = toSlug(String(data.title));
    const project = await projectRepository.updateById(id, data);
    if (!project) throw new NotFoundError('Project not found');
    await cacheDelByPattern('projects:*');
    await cacheDelByPattern('project:*');
    return project;
  }

  async remove(id: string) {
    const project = await projectRepository.deleteById(id);
    if (!project) throw new NotFoundError('Project not found');
    await cacheDelByPattern('projects:*');
    await cacheDelByPattern('project:*');
    return project;
  }
}

export const projectService = new ProjectService();
