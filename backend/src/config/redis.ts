import Redis from 'ioredis';
import { env } from './env';
import { logger } from './logger';

let redis: Redis | null = null;
let redisEnabled = true;

export function getRedis(): Redis | null {
  if (!redisEnabled) return null;
  if (redis) return redis;

  try {
    redis = new Redis(env.REDIS_URL, {
      maxRetriesPerRequest: 1,
      enableReadyCheck: true,
      lazyConnect: true,
      retryStrategy: () => null,
    });

    redis.on('connect', () => logger.info('Redis connected'));
    redis.on('error', (err) => {
      if (redisEnabled) {
        logger.warn('Redis error — falling back to no-cache mode', { error: err.message });
      }
      redisEnabled = false;
    });

    return redis;
  } catch (error) {
    redisEnabled = false;
    logger.warn('Redis unavailable', { error: (error as Error).message });
    return null;
  }
}

export async function connectRedis(): Promise<void> {
  const client = getRedis();
  if (!client) return;
  try {
    if (client.status === 'wait') await client.connect();
    await client.ping();
  } catch (error) {
    redisEnabled = false;
    logger.warn('Redis ping failed — continuing without cache', {
      error: (error as Error).message,
    });
  }
}

export async function cacheGet<T>(key: string): Promise<T | null> {
  const client = getRedis();
  if (!client || !redisEnabled) return null;
  try {
    const raw = await client.get(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function cacheSet(key: string, value: unknown, ttlSeconds: number): Promise<void> {
  const client = getRedis();
  if (!client || !redisEnabled) return;
  try {
    await client.set(key, JSON.stringify(value), 'EX', ttlSeconds);
  } catch {
    /* ignore cache write failures */
  }
}

export async function cacheDel(...keys: string[]): Promise<void> {
  const client = getRedis();
  if (!client || !redisEnabled || keys.length === 0) return;
  try {
    await client.del(...keys);
  } catch {
    /* ignore */
  }
}

export async function cacheDelByPattern(pattern: string): Promise<void> {
  const client = getRedis();
  if (!client || !redisEnabled) return;
  try {
    const stream = client.scanStream({ match: pattern, count: 100 });
    const pipeline = client.pipeline();
    stream.on('data', (keys: string[]) => {
      keys.forEach((k) => pipeline.del(k));
    });
    await new Promise<void>((resolve, reject) => {
      stream.on('end', () => resolve());
      stream.on('error', reject);
    });
    await pipeline.exec();
  } catch {
    /* ignore */
  }
}
