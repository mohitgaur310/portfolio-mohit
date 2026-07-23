import { createApp } from './app';
import { loadEnv, env } from './config/env';
import { connectDatabase } from './config/database';
import { connectRedis } from './config/redis';
import { logger } from './config/logger';
import { authService } from './services/AuthService';
import { startAnalyticsAggregationJob } from './jobs/analyticsAggregation';

async function bootstrap() {
  loadEnv();

  await connectDatabase();
  await connectRedis();
  await authService.ensureAdminSeed();

  const app = createApp();
  startAnalyticsAggregationJob();

  app.listen(env.PORT, () => {
    logger.info(`Backend listening on http://localhost:${env.PORT}`);
    logger.info(`Swagger docs at http://localhost:${env.PORT}/api/docs`);
    logger.info(`API prefix ${env.API_PREFIX}`);
  });
}

bootstrap().catch((error) => {
  logger.error('Failed to start server', { error: (error as Error).message });
  process.exit(1);
});
