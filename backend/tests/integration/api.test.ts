import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../../src/app';
import { loadEnv, resetEnvCache } from '../../src/config/env';
import { authService } from '../../src/services/AuthService';
import { User } from '../../src/models';

describe('Portfolio API', () => {
  let mongo: MongoMemoryServer;
  let app: ReturnType<typeof createApp>;
  let accessToken = '';

  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    resetEnvCache();
    loadEnv({ MONGODB_URI: mongo.getUri() });
    await mongoose.connect(process.env.MONGODB_URI as string);
    await User.deleteMany({});
    await authService.ensureAdminSeed();
    app = createApp();

    const login = await request(app).post('/api/v1/auth/login').send({
      email: 'admin@test.local',
      password: 'Admin@12345',
    });
    accessToken = login.body.data.accessToken;
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
  });

  it('health check works', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('rejects invalid login', async () => {
    const res = await request(app).post('/api/v1/auth/login').send({
      email: 'admin@test.local',
      password: 'wrong-password',
    });
    expect(res.status).toBe(401);
  });

  it('creates and lists a project', async () => {
    const create = await request(app)
      .post('/api/v1/admin/projects')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        title: 'Car Rental Platform',
        tagline: 'Peer-to-peer vehicle booking',
        overview: 'A marketplace for listing vehicles with booking and payments.',
        category: 'fullstack',
        techStack: ['Node.js', 'React', 'MongoDB'],
        features: ['Booking', 'Payments'],
        challenges: ['Double-booking prevention'],
        isFeatured: true,
        order: 1,
      });

    expect(create.status).toBe(201);
    expect(create.body.data.slug).toContain('car-rental-platform');

    const list = await request(app).get('/api/v1/projects');
    expect(list.status).toBe(200);
    expect(list.body.data.items.length).toBeGreaterThan(0);
  });

  it('stores contact messages', async () => {
    const res = await request(app).post('/api/v1/contact').send({
      name: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'Hello there',
      message: 'I would like to discuss a backend opportunity with you.',
    });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it('protects admin dashboard', async () => {
    const denied = await request(app).get('/api/v1/admin/dashboard');
    expect(denied.status).toBe(401);

    const ok = await request(app)
      .get('/api/v1/admin/dashboard')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(ok.status).toBe(200);
    expect(ok.body.data.counts).toBeDefined();
  });
});
