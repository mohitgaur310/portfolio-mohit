import { createHash } from 'crypto';
import { messageRepository } from '../repositories/MessageRepository';
import { sendMail } from '../config/mail';
import { env } from '../config/env';
import { BadRequestError, NotFoundError } from '../utils/AppError';
import { MESSAGE_STATUS } from '../constants';
import { cacheDel } from '../config/redis';
import { CACHE_KEYS } from '../constants';
import type { PaginationQuery } from '../utils/pagination';

const SPAM_KEYWORDS = ['crypto', 'casino', 'viagra', 'forex bot', 'seo ranking'];

export class ContactService {
  async submit(input: {
    name: string;
    email: string;
    subject: string;
    message: string;
    website?: string;
    ip?: string;
    userAgent?: string;
  }) {
    // Honeypot field — bots fill this
    if (input.website) {
      throw new BadRequestError('Spam detected');
    }

    const lowered = `${input.subject} ${input.message}`.toLowerCase();
    const isSpam = SPAM_KEYWORDS.some((k) => lowered.includes(k));

    const saved = await messageRepository.create({
      name: input.name,
      email: input.email,
      subject: input.subject,
      message: input.message,
      ip: input.ip ? createHash('sha256').update(input.ip).digest('hex').slice(0, 16) : undefined,
      userAgent: input.userAgent,
      isSpam,
      status: isSpam ? MESSAGE_STATUS.SPAM : MESSAGE_STATUS.NEW,
    } as never);

    if (!isSpam && env.CONTACT_NOTIFY_TO) {
      await sendMail({
        to: env.CONTACT_NOTIFY_TO,
        subject: `[Portfolio] ${input.subject}`,
        replyTo: input.email,
        text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
        html: `<p><strong>From:</strong> ${input.name} &lt;${input.email}&gt;</p><p>${input.message.replace(/\n/g, '<br/>')}</p>`,
      });
    }

    await cacheDel(CACHE_KEYS.dashboard);
    return {
      id: saved.id,
      message: isSpam ? 'Message received' : 'Message sent successfully',
    };
  }

  async list(options: PaginationQuery & { status?: string } = {}) {
    const filter: Record<string, unknown> = {};
    if (options.status) filter.status = options.status;
    return messageRepository.find(filter, options);
  }

  async getById(id: string) {
    const msg = await messageRepository.findById(id);
    if (!msg) throw new NotFoundError('Message not found');
    return msg;
  }

  async updateStatus(id: string, status: string) {
    const msg = await messageRepository.updateById(id, { status });
    if (!msg) throw new NotFoundError('Message not found');
    await cacheDel(CACHE_KEYS.dashboard);
    return msg;
  }

  async remove(id: string) {
    const msg = await messageRepository.deleteById(id);
    if (!msg) throw new NotFoundError('Message not found');
    await cacheDel(CACHE_KEYS.dashboard);
    return msg;
  }
}

export const contactService = new ContactService();
