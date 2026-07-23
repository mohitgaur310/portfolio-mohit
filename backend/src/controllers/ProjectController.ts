import type { Request, Response } from 'express';
import { projectService } from '../services/ProjectService';
import { sendSuccess, sendMessage } from '../utils/apiResponse';
import { HTTP_STATUS } from '../constants';
import { toParam, toQueryString } from '../utils/params';

export class ProjectController {
  list = async (req: Request, res: Response) => {
    const published =
      req.query.published === undefined ? true : req.query.published === 'true';
    const data = await projectService.list({
      page: Number(req.query.page) || undefined,
      limit: Number(req.query.limit) || undefined,
      sort: toQueryString(req.query.sort),
      order: req.query.order === 'asc' ? 'asc' : req.query.order === 'desc' ? 'desc' : undefined,
      q: toQueryString(req.query.q),
      category: toQueryString(req.query.category),
      tech: toQueryString(req.query.tech),
      featured:
        req.query.featured === 'true' ? true : req.query.featured === 'false' ? false : undefined,
      published: req.path.includes('/admin')
        ? req.query.published === 'true'
          ? true
          : req.query.published === 'false'
            ? false
            : undefined
        : published,
    });
    return sendSuccess(res, data);
  };

  getById = async (req: Request, res: Response) => {
    const data = await projectService.getById(toParam(req.params.id));
    return sendSuccess(res, data);
  };

  getBySlug = async (req: Request, res: Response) => {
    const data = await projectService.getBySlug(toParam(req.params.slug));
    return sendSuccess(res, data);
  };

  create = async (req: Request, res: Response) => {
    const data = await projectService.create(req.body);
    return sendSuccess(res, data, HTTP_STATUS.CREATED);
  };

  update = async (req: Request, res: Response) => {
    const data = await projectService.update(toParam(req.params.id), req.body);
    return sendSuccess(res, data);
  };

  remove = async (req: Request, res: Response) => {
    await projectService.remove(toParam(req.params.id));
    return sendMessage(res, 'Project deleted');
  };
}

export const projectController = new ProjectController();
