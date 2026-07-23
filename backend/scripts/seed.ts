import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase, disconnectDatabase } from '../src/config/database';
import { authService } from '../src/services/AuthService';
import { Project, Experience, Skill, Achievement, Blog } from '../src/models';
import { logger } from '../src/config/logger';
import { loadEnv, env } from '../src/config/env';

async function seed() {
  loadEnv();
  await connectDatabase();
  const admin = await authService.ensureAdminSeed();

  await Promise.all([
    Project.deleteMany({}),
    Experience.deleteMany({}),
    Skill.deleteMany({}),
    Achievement.deleteMany({}),
    Blog.deleteMany({}),
  ]);

  await Project.insertMany([
    {
      title: 'Warehouse Management System',
      slug: 'warehouse-management-system',
      tagline: 'Enterprise inventory orchestration',
      overview: 'Inventory, orders, stock, and notifications.',
      architecture: 'REST APIs + RabbitMQ + AWS',
      category: 'backend',
      techStack: ['Node.js', 'RabbitMQ', 'AWS', 'MongoDB'],
      features: ['Inventory', 'Orders', 'Notifications'],
      challenges: ['Eventual consistency'],
      isFeatured: true,
      order: 1,
      isPublished: true,
    },
  ]);

  await Experience.insertMany([
    {
      company: 'Warehouse Management System',
      role: 'Backend Developer',
      description: 'Built enterprise warehouse infrastructure.',
      highlights: ['REST APIs', 'RabbitMQ', 'WebSockets', 'AWS S3'],
      startDate: new Date('2023-01-01'),
      isCurrent: true,
      order: 1,
    },
    {
      company: 'Product Engineering',
      role: 'Backend Developer',
      description: 'Delivered Node APIs and React features.',
      highlights: ['Node APIs', 'MongoDB', 'React', 'Deployment'],
      startDate: new Date('2022-01-01'),
      endDate: new Date('2022-12-31'),
      isCurrent: false,
      order: 2,
    },
  ]);

  await Skill.insertMany([
    { name: 'Node.js', category: 'Backend', percentage: 92, order: 1 },
    { name: 'TypeScript', category: 'Backend', percentage: 90, order: 2 },
    { name: 'MongoDB', category: 'Databases', percentage: 88, order: 1 },
    { name: 'Redis', category: 'Databases', percentage: 85, order: 2 },
    { name: 'RabbitMQ', category: 'Message Queues', percentage: 84, order: 1 },
  ]);

  await Achievement.insertMany([
    { label: 'Production APIs Developed', value: 10, suffix: '+', order: 1 },
    { label: 'Years Experience', value: 3, suffix: '+', order: 2 },
    { label: 'Projects Built', value: 10, suffix: '+', order: 3 },
  ]);

  await Blog.create({
    title: 'Designing Idempotent Node.js APIs',
    slug: 'designing-idempotent-nodejs-apis',
    excerpt: 'Patterns for safe retries and exactly-once side effects.',
    content: '# Idempotent APIs\n\nUse idempotency keys for write endpoints...',
    tags: ['Node.js', 'Architecture'],
    category: 'Backend',
    status: 'published',
    isFeatured: true,
    readingTimeMinutes: 8,
    publishedAt: new Date(),
    author: admin._id,
    seo: {
      title: 'Idempotent Node.js APIs',
      description: 'Production patterns for safe retries',
      keywords: ['nodejs', 'idempotency'],
    },
  });

  logger.info('Seed complete', { admin: env.ADMIN_EMAIL });
  await disconnectDatabase();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
