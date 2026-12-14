import { NotificationRepository } from '../../repositories/NotificationRepository';
import type { CommunicationHealthMetrics } from '../../types/communication.types';

export class DeliveryAnalyticsEngine {
  private notificationRepo: NotificationRepository;

  constructor() {
    this.notificationRepo = NotificationRepository.getInstance();
  }

  public async getAnalytics(): Promise<CommunicationHealthMetrics> {
    const messages = await this.notificationRepo.getMessages();
    const total = messages.length;
    const sent = messages.filter((m) => m.status === 'SENT').length;
    const failed = messages.filter((m) => m.status === 'FAILED').length;
    const successRate = total > 0 ? Number(((sent / total) * 100).toFixed(1)) : 100;

    const latencies = messages.filter((m) => m.latencyMs !== undefined).map((m) => m.latencyMs!);
    const avgLatencyMs = latencies.length > 0 ? Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length) : 150;

    return {
      todayMessagesCount: total,
      successRate,
      failedCount: failed,
      queueDepth: messages.filter((m) => m.status === 'QUEUED' || m.status === 'RETRYING').length,
      activeChannelsCount: 4,
      templatesCount: 12,
      avgLatencyMs,
    };
  }
}
