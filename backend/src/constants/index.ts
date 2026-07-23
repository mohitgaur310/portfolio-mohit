export const ROLES = {
  ADMIN: 'admin',
  EDITOR: 'editor',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const BLOG_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
} as const;

export type BlogStatus = (typeof BLOG_STATUS)[keyof typeof BLOG_STATUS];

export const MESSAGE_STATUS = {
  NEW: 'new',
  READ: 'read',
  ARCHIVED: 'archived',
  SPAM: 'spam',
} as const;

export type MessageStatus = (typeof MESSAGE_STATUS)[keyof typeof MESSAGE_STATUS];

export const CACHE_TTL = {
  SHORT: 60,
  MEDIUM: 300,
  LONG: 3600,
  DAY: 86400,
} as const;

export const CACHE_KEYS = {
  projects: (q: string) => `projects:${q}`,
  project: (id: string) => `project:${id}`,
  experiences: 'experiences:all',
  skills: 'skills:all',
  achievements: 'achievements:all',
  blogs: (q: string) => `blogs:${q}`,
  blog: (slug: string) => `blog:${slug}`,
  dashboard: 'dashboard:stats',
  resumeLatest: 'resume:latest',
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  TOO_MANY_REQUESTS: 429,
  INTERNAL: 500,
} as const;
