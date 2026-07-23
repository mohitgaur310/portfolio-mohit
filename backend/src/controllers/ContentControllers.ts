import type { Request, Response } from 'express';
import { experienceService } from '../services/ExperienceService';
import { skillService } from '../services/SkillService';
import { achievementService } from '../services/AchievementService';
import { sendSuccess, sendMessage } from '../utils/apiResponse';
import { HTTP_STATUS } from '../constants';
import { toParam } from '../utils/params';

export class ExperienceController {
  list = async (_req: Request, res: Response) => sendSuccess(res, await experienceService.list());
  getById = async (req: Request, res: Response) =>
    sendSuccess(res, await experienceService.getById(toParam(req.params.id)));
  create = async (req: Request, res: Response) =>
    sendSuccess(res, await experienceService.create(req.body), HTTP_STATUS.CREATED);
  update = async (req: Request, res: Response) =>
    sendSuccess(res, await experienceService.update(toParam(req.params.id), req.body));
  remove = async (req: Request, res: Response) => {
    await experienceService.remove(toParam(req.params.id));
    return sendMessage(res, 'Experience deleted');
  };
}

export class SkillController {
  list = async (_req: Request, res: Response) => sendSuccess(res, await skillService.list());
  getById = async (req: Request, res: Response) =>
    sendSuccess(res, await skillService.getById(toParam(req.params.id)));
  create = async (req: Request, res: Response) =>
    sendSuccess(res, await skillService.create(req.body), HTTP_STATUS.CREATED);
  update = async (req: Request, res: Response) =>
    sendSuccess(res, await skillService.update(toParam(req.params.id), req.body));
  remove = async (req: Request, res: Response) => {
    await skillService.remove(toParam(req.params.id));
    return sendMessage(res, 'Skill deleted');
  };
}

export class AchievementController {
  list = async (_req: Request, res: Response) => sendSuccess(res, await achievementService.list());
  getById = async (req: Request, res: Response) =>
    sendSuccess(res, await achievementService.getById(toParam(req.params.id)));
  create = async (req: Request, res: Response) =>
    sendSuccess(res, await achievementService.create(req.body), HTTP_STATUS.CREATED);
  update = async (req: Request, res: Response) =>
    sendSuccess(res, await achievementService.update(toParam(req.params.id), req.body));
  remove = async (req: Request, res: Response) => {
    await achievementService.remove(toParam(req.params.id));
    return sendMessage(res, 'Achievement deleted');
  };
}

export const experienceController = new ExperienceController();
export const skillController = new SkillController();
export const achievementController = new AchievementController();
