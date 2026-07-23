import type { Request, Response } from 'express';
import { authService } from '../services/AuthService';
import { sendSuccess, sendMessage } from '../utils/apiResponse';
import { HTTP_STATUS } from '../constants';
import { env } from '../config/env';

const refreshCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
};

export class AuthController {
  login = async (req: Request, res: Response) => {
    const result = await authService.login(req.body.email, req.body.password);
    res.cookie('refreshToken', result.refreshToken, refreshCookieOptions);
    return sendSuccess(res, result, HTTP_STATUS.OK);
  };

  refresh = async (req: Request, res: Response) => {
    const token = req.body.refreshToken || req.cookies?.refreshToken;
    const result = await authService.refresh(token);
    res.cookie('refreshToken', result.refreshToken, refreshCookieOptions);
    return sendSuccess(res, result);
  };

  logout = async (req: Request, res: Response) => {
    const token = req.body.refreshToken || req.cookies?.refreshToken;
    if (req.user?.id) await authService.logout(req.user.id, token);
    res.clearCookie('refreshToken', { path: '/' });
    return sendMessage(res, 'Logged out');
  };

  forgotPassword = async (req: Request, res: Response) => {
    const result = await authService.forgotPassword(req.body.email);
    return sendSuccess(res, result);
  };

  resetPassword = async (req: Request, res: Response) => {
    const result = await authService.resetPassword(req.body.token, req.body.password);
    return sendSuccess(res, result);
  };

  me = async (req: Request, res: Response) => {
    const user = await authService.me(req.user!.id);
    return sendSuccess(res, user);
  };
}

export const authController = new AuthController();
