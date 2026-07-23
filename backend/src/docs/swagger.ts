import swaggerJsdoc from 'swagger-jsdoc';
import { env } from '../config/env';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Portfolio Backend API',
      version: '1.0.0',
      description:
        'Production-ready portfolio CMS API — auth, projects, blogs, analytics, media, and more.',
      contact: { name: 'Mohit Gaur' },
    },
    servers: [
      { url: `http://localhost:${env.PORT}${env.API_PREFIX}`, description: 'Local' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Success: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: { type: 'object' },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 8 },
          },
        },
        ContactRequest: {
          type: 'object',
          required: ['name', 'email', 'subject', 'message'],
          properties: {
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            subject: { type: 'string' },
            message: { type: 'string' },
            website: { type: 'string', description: 'Honeypot — leave empty' },
          },
        },
      },
    },
    paths: {
      '/health': {
        get: {
          tags: ['System'],
          summary: 'Health check',
          responses: { 200: { description: 'OK' } },
        },
      },
      '/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Admin login',
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } },
            },
          },
          responses: { 200: { description: 'Tokens issued' }, 401: { description: 'Unauthorized' } },
        },
      },
      '/auth/me': {
        get: {
          tags: ['Auth'],
          summary: 'Current admin profile',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Profile' } },
        },
      },
      '/projects': {
        get: {
          tags: ['Projects'],
          summary: 'List published projects',
          parameters: [
            { name: 'page', in: 'query', schema: { type: 'integer' } },
            { name: 'limit', in: 'query', schema: { type: 'integer' } },
            { name: 'q', in: 'query', schema: { type: 'string' } },
            { name: 'category', in: 'query', schema: { type: 'string' } },
            { name: 'featured', in: 'query', schema: { type: 'boolean' } },
          ],
          responses: { 200: { description: 'Paginated projects' } },
        },
      },
      '/contact': {
        post: {
          tags: ['Contact'],
          summary: 'Submit contact form',
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/ContactRequest' } },
            },
          },
          responses: { 201: { description: 'Message stored' }, 429: { description: 'Rate limited' } },
        },
      },
      '/admin/dashboard': {
        get: {
          tags: ['Admin'],
          summary: 'Dashboard stats',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Dashboard payload' } },
        },
      },
      '/blogs': {
        get: {
          tags: ['Blogs'],
          summary: 'List published blogs',
          responses: { 200: { description: 'Paginated blogs' } },
        },
      },
      '/analytics/track': {
        post: {
          tags: ['Analytics'],
          summary: 'Track a page view',
          responses: { 201: { description: 'Tracked' } },
        },
      },
      '/resume': {
        get: {
          tags: ['Resume'],
          summary: 'Get active resume metadata',
          responses: { 200: { description: 'Resume' } },
        },
      },
    },
  },
  apis: [],
});
