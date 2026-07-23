import { Schema, model } from 'mongoose';
import type { IBlog } from '../interfaces';
import { BLOG_STATUS } from '../constants';

const blogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String },
    tags: { type: [String], default: [], index: true },
    category: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: Object.values(BLOG_STATUS),
      default: BLOG_STATUS.DRAFT,
      index: true,
    },
    isFeatured: { type: Boolean, default: false, index: true },
    seo: {
      title: String,
      description: String,
      keywords: [String],
    },
    readingTimeMinutes: { type: Number, default: 1 },
    publishedAt: { type: Date },
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

blogSchema.index({ title: 'text', excerpt: 'text', content: 'text', tags: 'text' });
blogSchema.index({ status: 1, publishedAt: -1 });

export const Blog = model<IBlog>('Blog', blogSchema);
