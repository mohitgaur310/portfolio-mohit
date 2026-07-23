import type { ErrorRequestHandler, RequestHandler } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/AppError';
import { logger } from '../config/logger';
import { HTTP_STATUS } from '../constants';
import { env } from '../config/env';

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, HTTP_STATUS.NOT_FOUND));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: 'Validation failed',
      details: err.flatten(),
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details ? { details: err.details } : {}),
    });
  }

  if ((err as { name?: string }).name === 'CastError') {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: 'Invalid resource id',
    });
  }

  if ((err as { code?: number }).code === 11000) {
    return res.status(HTTP_STATUS.CONFLICT).json({
      success: false,
      message: 'Duplicate key error',
    });
  }

  logger.error('Unhandled error', {
    message: (err as Error).message,
    stack: (err as Error).stack,
  });

  return res.status(HTTP_STATUS.INTERNAL).json({
    success: false,
    message: env.NODE_ENV === 'production' ? 'Internal server error' : (err as Error).message,
  });
};
