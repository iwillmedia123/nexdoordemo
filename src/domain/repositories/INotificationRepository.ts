/**
 * @file INotificationRepository.ts
 * @description Abstract repository interface for Notification entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { NotificationEntity } from '../entities/Notification';

export interface INotificationRepository extends IRepository<NotificationEntity> {
  findByRecipientId(recipientId: string): Promise<NotificationEntity[]>;
  markAsRead(id: string): Promise<boolean>;
}
