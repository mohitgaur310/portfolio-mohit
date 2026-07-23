import { Router } from 'express';
import { projectController } from '../controllers/ProjectController';
import {
  experienceController,
  skillController,
  achievementController,
} from '../controllers/ContentControllers';
import {
  blogController,
  contactController,
  analyticsController,
  resumeController,
  mediaController,
  dashboardController,
} from '../controllers/ModuleControllers';
import { asyncHandler } from '../utils/asyncHandler';
import { validate } from '../middlewares/validate.middleware';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { contactRateLimiter } from '../middlewares/rateLimit.middleware';
import { upload } from '../middlewares/upload.middleware';
import { ROLES } from '../constants';
import {
  achievementSchema,
  analyticsTrackSchema,
  blogSchema,
  contactSchema,
  experienceSchema,
  idParamSchema,
  paginationSchema,
  projectSchema,
  skillSchema,
  slugParamSchema,
} from '../validators';
import { z } from 'zod';

const admin = [authenticate, authorize(ROLES.ADMIN, ROLES.EDITOR)];

export const publicRouter = Router();
export const adminRouter = Router();

// ——— Public ———
publicRouter.get('/health', (_req, res) => {
  res.json({ success: true, data: { status: 'ok', service: 'portfolio-backend' } });
});

publicRouter.get(
  '/projects',
  validate(paginationSchema, 'query'),
  asyncHandler(projectController.list),
);
publicRouter.get(
  '/projects/slug/:slug',
  validate(slugParamSchema, 'params'),
  asyncHandler(projectController.getBySlug),
);
publicRouter.get(
  '/projects/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(projectController.getById),
);

publicRouter.get('/experiences', asyncHandler(experienceController.list));
publicRouter.get('/skills', asyncHandler(skillController.list));
publicRouter.get('/achievements', asyncHandler(achievementController.list));

publicRouter.get(
  '/blogs',
  validate(paginationSchema, 'query'),
  asyncHandler(blogController.listPublic),
);
publicRouter.get(
  '/blogs/slug/:slug',
  validate(slugParamSchema, 'params'),
  asyncHandler(blogController.getBySlug),
);

publicRouter.post(
  '/contact',
  contactRateLimiter,
  validate(contactSchema),
  asyncHandler(contactController.submit),
);

publicRouter.post(
  '/analytics/track',
  validate(analyticsTrackSchema),
  asyncHandler(analyticsController.track),
);

publicRouter.get('/resume', asyncHandler(resumeController.latest));
publicRouter.post('/resume/download', asyncHandler(resumeController.download));
publicRouter.post(
  '/resume/:id/download',
  validate(idParamSchema, 'params'),
  asyncHandler(resumeController.download),
);

// ——— Admin ———
adminRouter.use(...admin);

adminRouter.get('/dashboard', asyncHandler(dashboardController.stats));
adminRouter.get('/analytics', asyncHandler(analyticsController.overview));

adminRouter.get('/projects', asyncHandler(projectController.list));
adminRouter.post('/projects', validate(projectSchema), asyncHandler(projectController.create));
adminRouter.put(
  '/projects/:id',
  validate(idParamSchema, 'params'),
  validate(projectSchema.partial()),
  asyncHandler(projectController.update),
);
adminRouter.delete(
  '/projects/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(projectController.remove),
);

adminRouter.post(
  '/experiences',
  validate(experienceSchema),
  asyncHandler(experienceController.create),
);
adminRouter.put(
  '/experiences/:id',
  validate(idParamSchema, 'params'),
  validate(experienceSchema.partial()),
  asyncHandler(experienceController.update),
);
adminRouter.delete(
  '/experiences/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(experienceController.remove),
);

adminRouter.post('/skills', validate(skillSchema), asyncHandler(skillController.create));
adminRouter.put(
  '/skills/:id',
  validate(idParamSchema, 'params'),
  validate(skillSchema.partial()),
  asyncHandler(skillController.update),
);
adminRouter.delete(
  '/skills/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(skillController.remove),
);

adminRouter.post(
  '/achievements',
  validate(achievementSchema),
  asyncHandler(achievementController.create),
);
adminRouter.put(
  '/achievements/:id',
  validate(idParamSchema, 'params'),
  validate(achievementSchema.partial()),
  asyncHandler(achievementController.update),
);
adminRouter.delete(
  '/achievements/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(achievementController.remove),
);

adminRouter.get('/blogs', asyncHandler(blogController.listAdmin));
adminRouter.get(
  '/blogs/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(blogController.getById),
);
adminRouter.post('/blogs', validate(blogSchema), asyncHandler(blogController.create));
adminRouter.put(
  '/blogs/:id',
  validate(idParamSchema, 'params'),
  validate(blogSchema.partial()),
  asyncHandler(blogController.update),
);
adminRouter.delete(
  '/blogs/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(blogController.remove),
);

adminRouter.get('/messages', asyncHandler(contactController.list));
adminRouter.get(
  '/messages/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(contactController.getById),
);
adminRouter.patch(
  '/messages/:id/status',
  validate(idParamSchema, 'params'),
  validate(z.object({ status: z.enum(['new', 'read', 'archived', 'spam']) })),
  asyncHandler(contactController.updateStatus),
);
adminRouter.delete(
  '/messages/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(contactController.remove),
);

adminRouter.get('/resumes', asyncHandler(resumeController.list));
adminRouter.post(
  '/resumes',
  upload.single('file'),
  asyncHandler(resumeController.upload),
);
adminRouter.delete(
  '/resumes/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(resumeController.remove),
);

adminRouter.get('/media', asyncHandler(mediaController.list));
adminRouter.post('/media', upload.single('file'), asyncHandler(mediaController.upload));
adminRouter.delete(
  '/media/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(mediaController.remove),
);
