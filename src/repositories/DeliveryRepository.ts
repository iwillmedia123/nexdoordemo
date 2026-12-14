import type { CommunicationMessage, DeliveryStatus } from '../types/communication.types';

export class DeliveryRepository {
  private static instance: DeliveryRepository;
  private queue: CommunicationMessage[] = [];

  private constructor() {}

  public static getInstance(): DeliveryRepository {
    if (!DeliveryRepository.instance) {
      DeliveryRepository.instance = new DeliveryRepository();
    }
    return DeliveryRepository.instance;
  }

  public async enqueue(message: CommunicationMessage): Promise<CommunicationMessage> {
    this.queue.push(JSON.parse(JSON.stringify(message)));
    return message;
  }

  public async getQueue(): Promise<CommunicationMessage[]> {
    return JSON.parse(JSON.stringify(this.queue));
  }

  public async updateQueueStatus(id: string, status: DeliveryStatus, error?: string): Promise<CommunicationMessage> {
    const msg = this.queue.find((m) => m.id === id);
    if (!msg) throw new Error(`Queued message '${id}' not found.`);
    msg.status = status;
    if (error) msg.error = error;
    if (status === 'SENT') msg.sentAt = new Date().toISOString();
    return JSON.parse(JSON.stringify(msg));
  }

  public async popNextToProcess(): Promise<CommunicationMessage | null> {
    const pendingIndex = this.queue.findIndex((m) => m.status === 'QUEUED' || m.status === 'RETRYING');
    if (pendingIndex === -1) return null;
    const msg = this.queue[pendingIndex];
    msg.status = 'SENDING';
    return JSON.parse(JSON.stringify(msg));
  }
}
