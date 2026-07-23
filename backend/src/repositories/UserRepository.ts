import { User } from '../models';
import type { IUser } from '../interfaces';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<IUser> {
  constructor() {
    super(User);
  }

  findByEmail(email: string, withPassword = false) {
    const q = this.model.findOne({ email: email.toLowerCase() });
    return withPassword
      ? q.select('+password +refreshTokens +passwordResetToken +passwordResetExpires')
      : q;
  }

  findByResetToken(hashedToken: string) {
    return this.model
      .findOne({
        passwordResetToken: hashedToken,
        passwordResetExpires: { $gt: new Date() },
      })
      .select('+password +passwordResetToken +passwordResetExpires');
  }
}

export const userRepository = new UserRepository();
