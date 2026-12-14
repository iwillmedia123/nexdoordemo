/**
 * @file NotificationDTO.ts
 * @description Notification DTO.
 * @module application/dto/notification
 */

export interface NotificationDTO {
  readonly id: string;
  readonly type: string;
  readonly title: string;
  readonly message: string;
  readonly isRead: boolean;
  readonly sentAt: string;
}
