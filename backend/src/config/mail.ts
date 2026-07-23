import nodemailer from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';
import { env } from './env';
import { logger } from './logger';

let transporter: nodemailer.Transporter | null = null;

export function getMailer(): nodemailer.Transporter | null {
  if (transporter) return transporter;
  if (!env.SMTP_HOST || !env.SMTP_USER) {
    logger.warn('SMTP not configured — emails will be logged only');
    return null;
  }

  const options: SMTPTransport.Options = {
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  };

  transporter = nodemailer.createTransport(options);
  return transporter;
}

export async function sendMail(params: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}): Promise<void> {
  const mailer = getMailer();
  if (!mailer) {
    logger.info('Email (dev log)', params);
    return;
  }

  await mailer.sendMail({
    from: env.MAIL_FROM,
    to: params.to,
    subject: params.subject,
    text: params.text,
    html: params.html,
    replyTo: params.replyTo,
  });
}
