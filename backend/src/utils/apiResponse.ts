import type { Response } from 'express';
import { HTTP_STATUS } from '../constants';

export function sendSuccess<T>(
  res: Response,
  data: T,
  statusCode: number = HTTP_STATUS.OK,
  meta?: Record<string, unknown>,
): Response {
  return res.status(statusCode).json({
    success: true,
    data,
    ...(meta ? { meta } : {}),
  });
}

export function sendMessage(
  res: Response,
  message: string,
  statusCode: number = HTTP_STATUS.OK,
): Response {
  return res.status(statusCode).json({
    success: true,
    message,
  });
}
