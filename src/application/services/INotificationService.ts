/**
 * @file INotificationService.ts
 * @description Domain Service Contract for multi-channel customer and internal notifications.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { NotificationDTO } from '../dto/notification';

export interface INotificationService {
  sendBookingConfirmation(bookingId: string): Promise<Result<boolean>>;
  sendServiceReminder(bookingId: string): Promise<Result<boolean>>;
  sendPaymentReceipt(bookingId: string, paymentId: string): Promise<Result<boolean>>;
  getCustomerNotifications(customerId: string): Promise<Result<NotificationDTO[]>>;
}
