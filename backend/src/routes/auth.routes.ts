import { Router } from 'express';
import { authController } from '../controllers/AuthController';
import { asyncHandler } from '../utils/asyncHandler';
import { validate } from '../middlewares/validate.middleware';
import { authenticate } from '../middlewares/auth.middleware';
import { authRateLimiter } from '../middlewares/rateLimit.middleware';
import {
  forgotPasswordSchema,
  loginSchema,
  refreshTokenSchema,
  resetPasswordSchema,
} from '../validators';

const router = Router();

router.post('/login', authRateLimiter, validate(loginSchema), asyncHandler(authController.login));
router.post(
  '/refresh',
  authRateLimiter,
  validate(refreshTokenSchema),
  asyncHandler(authController.refresh),
);
router.post('/logout', authenticate, asyncHandler(authController.logout));
router.post(
  '/forgot-password',
  authRateLimiter,
  validate(forgotPasswordSchema),
  asyncHandler(authController.forgotPassword),
);
router.post(
  '/reset-password',
  authRateLimiter,
  validate(resetPasswordSchema),
  asyncHandler(authController.resetPassword),
);
router.get('/me', authenticate, asyncHandler(authController.me));

export default router;
