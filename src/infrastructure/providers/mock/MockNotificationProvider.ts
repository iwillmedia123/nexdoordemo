/**
 * @file MockNotificationProvider.ts
 * @description Mock Notification Provider simulating SMS, WhatsApp, and Email alerts.
 * @module infrastructure/providers/mock
 */

import type { INotificationProvider, NotificationPayload } from '../../../domain/providers/INotificationProvider';

export class MockNotificationProvider implements INotificationProvider {
  public async send(payload: NotificationPayload): Promise<boolean> {
    console.log(`[MOCK NOTIFICATION SENT] Channel: ${payload.channel} | Recipient: ${payload.recipient}`);
    return true;
  }

  public async schedule(payload: NotificationPayload, executeAt: Date): Promise<string> {
    const scheduledId = `sched_${Date.now()}`;
    console.log(`[MOCK NOTIFICATION SCHEDULED] Channel: ${payload.channel} | ExecuteAt: ${executeAt.toISOString()}`);
    return scheduledId;
  }

  public async cancel(_scheduledId: string): Promise<boolean> {
    return true;
  }

  public async track(_notificationId: string): Promise<string> {
    return 'delivered';
  }
}
