import { Message } from '../models';
import type { IMessage } from '../interfaces';
import { BaseRepository } from './BaseRepository';
import { MESSAGE_STATUS } from '../constants';

export class MessageRepository extends BaseRepository<IMessage> {
  constructor() {
    super(Message);
  }

  latest(limit = 5) {
    return this.model.find({ isSpam: false }).sort({ createdAt: -1 }).limit(limit).exec();
  }

  markRead(id: string) {
    return this.updateById(id, { status: MESSAGE_STATUS.READ });
  }
}

export const messageRepository = new MessageRepository();
