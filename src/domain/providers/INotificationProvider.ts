/**
 * @file INotificationProvider.ts
 * @description Vendor-agnostic notification provider supporting Email, WhatsApp, SMS, Push, In-App.
 * @module domain/providers
 */

import type { NotificationType } from '../../shared/enums';

export interface NotificationPayload {
  type: NotificationType;
  channel: 'email' | 'whatsapp' | 'sms' | 'push' | 'in_app';
  recipient: string; // Email address, Phone number, or Device Token
  subject?: string;
  body: string;
  templateId?: string;
  templateData?: Record<string, unknown>;
}

export interface INotificationProvider {
  send(payload: NotificationPayload): Promise<boolean>;
  schedule(payload: NotificationPayload, executeAt: Date): Promise<string>;
  cancel(scheduledId: string): Promise<boolean>;
  track(notificationId: string): Promise<string>;
}
