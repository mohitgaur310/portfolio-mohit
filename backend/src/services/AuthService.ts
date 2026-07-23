import { randomUUID } from 'crypto';
import dayjs from 'dayjs';
import { userRepository } from '../repositories/UserRepository';
import {
  BadRequestError,
  ConflictError,
  NotFoundError,
  UnauthorizedError,
} from '../utils/AppError';
import { generateToken, hashToken } from '../utils/password';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { sendMail } from '../config/mail';
import { env } from '../config/env';
import type { Role } from '../constants';
import { ROLES } from '../constants';

export class AuthService {
  async login(email: string, password: string) {
    const user = await userRepository.findByEmail(email, true);
    if (!user || !user.isActive) throw new UnauthorizedError('Invalid credentials');

    const valid = await user.comparePassword(password);
    if (!valid) throw new UnauthorizedError('Invalid credentials');

    const tokens = await this.issueTokens(user.id, user.email, user.role);
    user.lastLoginAt = new Date();
    await user.save();

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      ...tokens,
    };
  }

  async refresh(refreshToken: string) {
    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw new UnauthorizedError('Invalid refresh token');
    }

    if (payload.type !== 'refresh') throw new UnauthorizedError('Invalid token type');

    const user = await userRepository.findById(payload.sub).select('+refreshTokens');
    if (!user || !user.isActive) throw new UnauthorizedError('User not found');

    const stored = user.refreshTokens.find((t) => t.jti === payload.jti);
    if (!stored || stored.expiresAt < new Date()) {
      throw new UnauthorizedError('Refresh token revoked or expired');
    }

    user.refreshTokens = user.refreshTokens.filter((t) => t.jti !== payload.jti);
    await user.save();

    return this.issueTokens(user.id, user.email, user.role);
  }

  async logout(userId: string, refreshToken?: string) {
    const user = await userRepository.findById(userId).select('+refreshTokens');
    if (!user) return;

    if (refreshToken) {
      try {
        const payload = verifyRefreshToken(refreshToken);
        user.refreshTokens = user.refreshTokens.filter((t) => t.jti !== payload.jti);
      } catch {
        /* ignore invalid token on logout */
      }
    } else {
      user.refreshTokens = [];
    }
    await user.save();
  }

  async forgotPassword(email: string) {
    const user = await userRepository.findByEmail(email, true);
    // Always return success to avoid account enumeration
    if (!user) return { message: 'If the account exists, a reset email was sent' };

    const raw = generateToken(32);
    user.passwordResetToken = hashToken(raw);
    user.passwordResetExpires = dayjs().add(1, 'hour').toDate();
    await user.save();

    const resetUrl = `${env.FRONTEND_ORIGIN}/reset-password?token=${raw}`;
    await sendMail({
      to: user.email,
      subject: 'Reset your portfolio admin password',
      text: `Reset your password using this link (expires in 1 hour): ${resetUrl}`,
      html: `<p>Reset your password using this link (expires in 1 hour):</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
    });

    return { message: 'If the account exists, a reset email was sent' };
  }

  async resetPassword(token: string, password: string) {
    const hashed = hashToken(token);
    const user = await userRepository.findByResetToken(hashed);
    if (!user) throw new BadRequestError('Invalid or expired reset token');

    user.password = password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.refreshTokens = [];
    await user.save();

    return { message: 'Password reset successful' };
  }

  async me(userId: string) {
    const user = await userRepository.findById(userId);
    if (!user) throw new NotFoundError('User not found');
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      lastLoginAt: user.lastLoginAt,
    };
  }

  async ensureAdminSeed() {
    const existing = await userRepository.findByEmail(env.ADMIN_EMAIL);
    if (existing) return existing;

    const created = await userRepository.create({
      name: env.ADMIN_NAME,
      email: env.ADMIN_EMAIL,
      password: env.ADMIN_PASSWORD,
      role: ROLES.ADMIN,
      isActive: true,
    } as never);

    return created;
  }

  private async issueTokens(userId: string, email: string, role: Role) {
    const jti = randomUUID();
    const accessToken = signAccessToken({ sub: userId, email, role });
    const refreshToken = signRefreshToken({ sub: userId, jti });

    const user = await userRepository.findById(userId).select('+refreshTokens');
    if (!user) throw new ConflictError('Unable to issue tokens');

    const expiresAt = dayjs().add(7, 'day').toDate();
    user.refreshTokens.push({ jti, expiresAt });
    // Keep last 5 refresh sessions
    user.refreshTokens = user.refreshTokens.slice(-5);
    await user.save();

    return { accessToken, refreshToken };
  }
}

export const authService = new AuthService();
