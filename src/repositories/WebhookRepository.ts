import type { WebhookRecord, WebhookDeliveryLog } from '../types/security.types';

export class WebhookRepository {
  private static instance: WebhookRepository;
  private webhooks: WebhookRecord[] = [];
  private deliveryLogs: WebhookDeliveryLog[] = [];

  private constructor() {
    this.webhooks = [
      {
        id: 'whk_1',
        name: 'ERP Order Sync Webhook',
        endpointUrl: 'https://erp.nexdoor.com/api/v1/webhook',
        secretKey: 'whsec_9938a1b2c3d4',
        subscribedEvents: ['order.created', 'order.completed', 'payment.collected'],
        retryPolicy: { maxRetries: 3, backoffMs: 1000 },
        status: 'ACTIVE',
        successCount: 450,
        failureCount: 2,
      },
    ];

    this.deliveryLogs = [
      {
        id: 'log_whk_1',
        webhookId: 'whk_1',
        event: 'order.created',
        timestamp: new Date().toISOString(),
        statusCode: 200,
        responseMs: 145,
        status: 'SUCCESS',
      },
    ];
  }

  public static getInstance(): WebhookRepository {
    if (!WebhookRepository.instance) {
      WebhookRepository.instance = new WebhookRepository();
    }
    return WebhookRepository.instance;
  }

  public async getWebhooks(): Promise<WebhookRecord[]> {
    return JSON.parse(JSON.stringify(this.webhooks));
  }

  public async addWebhook(webhook: WebhookRecord): Promise<WebhookRecord> {
    this.webhooks.unshift(JSON.parse(JSON.stringify(webhook)));
    return webhook;
  }

  public async getDeliveryLogs(webhookId?: string): Promise<WebhookDeliveryLog[]> {
    if (webhookId) {
      return JSON.parse(JSON.stringify(this.deliveryLogs.filter((l) => l.webhookId === webhookId)));
    }
    return JSON.parse(JSON.stringify(this.deliveryLogs));
  }

  public async recordDelivery(log: WebhookDeliveryLog): Promise<WebhookDeliveryLog> {
    this.deliveryLogs.unshift(JSON.parse(JSON.stringify(log)));
    const target = this.webhooks.find((w) => w.id === log.webhookId);
    if (target) {
      if (log.status === 'SUCCESS') target.successCount++;
      else target.failureCount++;
    }
    return log;
  }
}
