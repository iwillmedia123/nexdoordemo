import { DeliveryRepository } from '../../repositories/DeliveryRepository';
import { NotificationRepository } from '../../repositories/NotificationRepository';
import { ProviderRegistry } from './ProviderRegistry';
import { RetryPolicyEngine } from './RetryPolicyEngine';
import type { CommunicationMessage } from '../../types/communication.types';

export class CommunicationQueue {
  private deliveryRepo: DeliveryRepository;
  private notificationRepo: NotificationRepository;
  private providerRegistry: ProviderRegistry;
  private retryPolicyEngine: RetryPolicyEngine;

  constructor() {
    this.deliveryRepo = DeliveryRepository.getInstance();
    this.notificationRepo = NotificationRepository.getInstance();
    this.providerRegistry = ProviderRegistry.getInstance();
    this.retryPolicyEngine = new RetryPolicyEngine();
  }

  public async enqueue(message: CommunicationMessage): Promise<CommunicationMessage> {
    await this.deliveryRepo.enqueue(message);
    // Process immediately in simulation worker
    await this.processNextMessage();
    return message;
  }

  public async processNextMessage(): Promise<boolean> {
    const msg = await this.deliveryRepo.popNextToProcess();
    if (!msg) return false;

    const provider = this.providerRegistry.getProvider(msg.channel);
    if (!provider) {
      await this.handleFailure(msg, `No provider driver registered for channel ${msg.channel}`);
      return false;
    }

    try {
      const result = await provider.send(msg);
      if (result.success) {
        msg.status = 'SENT';
        msg.sentAt = new Date().toISOString();
        msg.latencyMs = result.latencyMs;
        await this.deliveryRepo.updateQueueStatus(msg.id, 'SENT');
        await this.notificationRepo.addMessage(msg);
        return true;
      } else {
        await this.handleFailure(msg, result.error || 'Provider delivery failed');
        return false;
      }
    } catch (err: any) {
      await this.handleFailure(msg, err.message || 'Transmission error');
      return false;
    }
  }

  private async handleFailure(msg: CommunicationMessage, errorReason: string): Promise<void> {
    msg.retryCount++;
    msg.error = errorReason;

    if (this.retryPolicyEngine.shouldRetry(msg.retryCount)) {
      msg.status = 'RETRYING';
      msg.nextRetryAt = this.retryPolicyEngine.calculateNextRetryTimestamp(msg.retryCount);
      await this.deliveryRepo.updateQueueStatus(msg.id, 'RETRYING', errorReason);
    } else {
      msg.status = 'FAILED';
      await this.deliveryRepo.updateQueueStatus(msg.id, 'FAILED', errorReason);
      await this.notificationRepo.addMessage(msg);
    }
  }
}
