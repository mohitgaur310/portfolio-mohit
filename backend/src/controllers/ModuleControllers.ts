import type { Request, Response } from 'express';
import { blogService } from '../services/BlogService';
import { contactService } from '../services/ContactService';
import { analyticsService } from '../services/AnalyticsService';
import { resumeService } from '../services/ResumeService';
import { mediaService } from '../services/MediaService';
import { dashboardService } from '../services/DashboardService';
import { sendSuccess, sendMessage } from '../utils/apiResponse';
import { HTTP_STATUS } from '../constants';
import { BadRequestError } from '../utils/AppError';
import { toParam, toQueryString } from '../utils/params';

export class BlogController {
  listPublic = async (req: Request, res: Response) => {
    const data = await blogService.listPublic({
      page: Number(req.query.page) || undefined,
      limit: Number(req.query.limit) || undefined,
      q: toQueryString(req.query.q),
      category: toQueryString(req.query.category),
      tag: toQueryString(req.query.tag),
      featured: req.query.featured === 'true' ? true : undefined,
    });
    return sendSuccess(res, data);
  };

  listAdmin = async (req: Request, res: Response) => {
    const data = await blogService.listAdmin({
      page: Number(req.query.page) || undefined,
      limit: Number(req.query.limit) || undefined,
      q: toQueryString(req.query.q),
      category: toQueryString(req.query.category),
      tag: toQueryString(req.query.tag),
      status: toQueryString(req.query.status),
      featured: req.query.featured === 'true' ? true : undefined,
    });
    return sendSuccess(res, data);
  };

  getBySlug = async (req: Request, res: Response) =>
    sendSuccess(res, await blogService.getBySlug(toParam(req.params.slug)));

  getById = async (req: Request, res: Response) =>
    sendSuccess(res, await blogService.getById(toParam(req.params.id)));

  create = async (req: Request, res: Response) =>
    sendSuccess(res, await blogService.create(req.user!.id, req.body), HTTP_STATUS.CREATED);

  update = async (req: Request, res: Response) =>
    sendSuccess(res, await blogService.update(toParam(req.params.id), req.body));

  remove = async (req: Request, res: Response) => {
    await blogService.remove(toParam(req.params.id));
    return sendMessage(res, 'Blog deleted');
  };
}

export class ContactController {
  submit = async (req: Request, res: Response) => {
    const data = await contactService.submit({
      ...req.body,
      ip: req.ip,
      userAgent: req.get('user-agent') || undefined,
    });
    return sendSuccess(res, data, HTTP_STATUS.CREATED);
  };

  list = async (req: Request, res: Response) =>
    sendSuccess(
      res,
      await contactService.list({
        page: Number(req.query.page) || undefined,
        limit: Number(req.query.limit) || undefined,
        status: toQueryString(req.query.status),
      }),
    );

  getById = async (req: Request, res: Response) =>
    sendSuccess(res, await contactService.getById(toParam(req.params.id)));

  updateStatus = async (req: Request, res: Response) =>
    sendSuccess(res, await contactService.updateStatus(toParam(req.params.id), req.body.status));

  remove = async (req: Request, res: Response) => {
    await contactService.remove(toParam(req.params.id));
    return sendMessage(res, 'Message deleted');
  };
}

export class AnalyticsController {
  track = async (req: Request, res: Response) => {
    await analyticsService.track({ ...req.body, ip: req.ip });
    return sendMessage(res, 'Tracked', HTTP_STATUS.CREATED);
  };

  overview = async (req: Request, res: Response) => {
    const days = Number(req.query.days) || 30;
    return sendSuccess(res, await analyticsService.overview(days));
  };
}

export class ResumeController {
  latest = async (_req: Request, res: Response) =>
    sendSuccess(res, await resumeService.getLatest());

  list = async (_req: Request, res: Response) => sendSuccess(res, await resumeService.list());

  upload = async (req: Request, res: Response) => {
    if (!req.file) throw new BadRequestError('Resume file is required');
    const data = await resumeService.upload(req.file, {
      title: req.body.title,
      version: req.body.version,
      userId: req.user?.id,
    });
    return sendSuccess(res, data, HTTP_STATUS.CREATED);
  };

  download = async (req: Request, res: Response) => {
    const id = req.params.id ? toParam(req.params.id) : undefined;
    const resume = await resumeService.download(id);
    return sendSuccess(res, resume);
  };

  remove = async (req: Request, res: Response) => {
    await resumeService.remove(toParam(req.params.id));
    return sendMessage(res, 'Resume deleted');
  };
}

export class MediaController {
  upload = async (req: Request, res: Response) => {
    if (!req.file) throw new BadRequestError('File is required');
    const data = await mediaService.upload(req.file, {
      folder: req.body.folder,
      userId: req.user?.id,
    });
    return sendSuccess(res, data, HTTP_STATUS.CREATED);
  };

  list = async (req: Request, res: Response) =>
    sendSuccess(
      res,
      await mediaService.list({
        page: Number(req.query.page) || undefined,
        limit: Number(req.query.limit) || undefined,
      }),
    );

  remove = async (req: Request, res: Response) => {
    await mediaService.remove(toParam(req.params.id));
    return sendMessage(res, 'Media deleted');
  };
}

export class DashboardController {
  stats = async (_req: Request, res: Response) =>
    sendSuccess(res, await dashboardService.stats());
}

export const blogController = new BlogController();
export const contactController = new ContactController();
export const analyticsController = new AnalyticsController();
export const resumeController = new ResumeController();
export const mediaController = new MediaController();
export const dashboardController = new DashboardController();
