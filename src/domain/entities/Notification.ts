/**
 * @file Notification.ts
 * @description Notification Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { NotificationType } from '../../shared/enums';

export interface NotificationEntity extends BaseEntity {
  recipientId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  actionUrl?: string;
  sentAt: string;
}
