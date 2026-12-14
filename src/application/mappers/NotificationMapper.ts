/**
 * @file NotificationMapper.ts
 * @description Dedicated Mapper for Notification entities and DTOs.
 * @module application/mappers
 */

import type { NotificationEntity } from '../../domain/entities/Notification';
import type { NotificationDTO } from '../dto/notification';

export class NotificationMapper {
  public static toDTO(entity: NotificationEntity): NotificationDTO {
    return {
      id: entity.id,
      type: entity.type,
      title: entity.title,
      message: entity.message,
      isRead: entity.isRead,
      sentAt: entity.sentAt
    };
  }
}
