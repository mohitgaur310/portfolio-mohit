import type { Document, Types } from 'mongoose';
import type { BlogStatus, MessageStatus, Role } from '../constants';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: Role;
  refreshTokens: Array<{ jti: string; expiresAt: Date }>;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidate: string): Promise<boolean>;
}

export interface IProject extends Document {
  title: string;
  slug: string;
  tagline: string;
  overview: string;
  architecture: string;
  category: string;
  techStack: string[];
  features: string[];
  challenges: string[];
  images: string[];
  githubUrl?: string;
  demoUrl?: string;
  isFeatured: boolean;
  order: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IExperience extends Document {
  company: string;
  role: string;
  description: string;
  highlights: string[];
  startDate: Date;
  endDate?: Date | null;
  isCurrent: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ISkill extends Document {
  name: string;
  category: string;
  icon?: string;
  percentage: number;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAchievement extends Document {
  label: string;
  value: number;
  suffix: string;
  icon?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBlog extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  category: string;
  status: BlogStatus;
  isFeatured: boolean;
  seo: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  readingTimeMinutes: number;
  publishedAt?: Date;
  author: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMessage extends Document {
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
  ip?: string;
  userAgent?: string;
  isSpam: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAnalyticsEvent extends Document {
  path: string;
  referrer?: string;
  country?: string;
  deviceType?: string;
  browser?: string;
  os?: string;
  ipHash?: string;
  sessionId?: string;
  createdAt: Date;
}

export interface IDailyStat extends Document {
  date: string;
  visitors: number;
  pageViews: number;
  uniqueSessions: number;
  devices: Record<string, number>;
  browsers: Record<string, number>;
  countries: Record<string, number>;
  topPages: Array<{ path: string; views: number }>;
}

export interface IResume extends Document {
  title: string;
  version: string;
  fileUrl: string;
  publicId?: string;
  mimeType: string;
  sizeBytes: number;
  downloadCount: number;
  isActive: boolean;
  uploadedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMedia extends Document {
  url: string;
  publicId: string;
  resourceType: string;
  format?: string;
  width?: number;
  height?: number;
  bytes: number;
  folder?: string;
  uploadedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
