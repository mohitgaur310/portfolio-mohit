import { z } from 'zod';

export const objectIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, 'Invalid ObjectId');

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  sort: z.string().optional(),
  order: z.enum(['asc', 'desc']).optional(),
  q: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(20),
  password: z.string().min(8).max(128),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(10).optional(),
});

export const projectSchema = z.object({
  title: z.string().min(2).max(150),
  tagline: z.string().min(2).max(250),
  overview: z.string().min(10),
  architecture: z.string().optional().default(''),
  category: z.string().min(2).max(80),
  techStack: z.array(z.string()).default([]),
  features: z.array(z.string()).default([]),
  challenges: z.array(z.string()).default([]),
  images: z.array(z.string().url()).default([]),
  githubUrl: z.string().url().optional().or(z.literal('')),
  demoUrl: z.string().url().optional().or(z.literal('')),
  isFeatured: z.boolean().optional().default(false),
  order: z.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

export const experienceSchema = z.object({
  company: z.string().min(2).max(120),
  role: z.string().min(2).max(120),
  description: z.string().min(10),
  highlights: z.array(z.string()).default([]),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().nullable().optional(),
  isCurrent: z.boolean().optional().default(false),
  order: z.number().int().optional().default(0),
});

export const skillSchema = z.object({
  name: z.string().min(1).max(80),
  category: z.string().min(1).max(80),
  icon: z.string().optional(),
  percentage: z.number().min(0).max(100),
  order: z.number().int().optional().default(0),
});

export const achievementSchema = z.object({
  label: z.string().min(2).max(120),
  value: z.number().min(0),
  suffix: z.string().max(10).optional().default('+'),
  icon: z.string().optional(),
  order: z.number().int().optional().default(0),
});

export const blogSchema = z.object({
  title: z.string().min(3).max(200),
  excerpt: z.string().min(10).max(500),
  content: z.string().min(20),
  coverImage: z.string().url().optional().or(z.literal('')),
  tags: z.array(z.string()).default([]),
  category: z.string().min(2).max(80),
  status: z.enum(['draft', 'published']).optional().default('draft'),
  isFeatured: z.boolean().optional().default(false),
  seo: z
    .object({
      title: z.string().optional(),
      description: z.string().optional(),
      keywords: z.array(z.string()).optional(),
    })
    .optional()
    .default({}),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
  website: z.string().optional(), // honeypot — must stay empty
});

export const analyticsTrackSchema = z.object({
  path: z.string().min(1).max(500),
  referrer: z.string().optional(),
  country: z.string().optional(),
  deviceType: z.string().optional(),
  browser: z.string().optional(),
  os: z.string().optional(),
  sessionId: z.string().optional(),
});

export const resumeMetaSchema = z.object({
  title: z.string().min(2).max(120).optional(),
  version: z.string().min(1).max(40).optional(),
  isActive: z.boolean().optional(),
});

export const idParamSchema = z.object({
  id: objectIdSchema,
});

export const slugParamSchema = z.object({
  slug: z.string().min(1),
});
