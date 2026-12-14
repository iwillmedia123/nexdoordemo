import type { CommunicationMessage } from '../types/communication.types';

export class NotificationRepository {
  private static instance: NotificationRepository;
  private messages: CommunicationMessage[] = [];

  private constructor() {
    this.messages = [
      {
        id: 'msg_101',
        eventCode: 'BOOKING_CONFIRMED',
        channel: 'EMAIL',
        recipient: 'guest.rahul@nexdoor.in',
        subject: 'Booking Confirmed - NXD-2026-8801',
        body: 'Dear Rahul, your booking NXD-2026-8801 for Deep House Cleaning is confirmed for 2026-08-10 at 09:00 AM.',
        metadata: { bookingRef: 'NXD-2026-8801' },
        priority: 'HIGH',
        status: 'SENT',
        retryCount: 0,
        maxRetries: 3,
        queuedAt: new Date(Date.now() - 3600000).toISOString(),
        sentAt: new Date(Date.now() - 3598000).toISOString(),
        latencyMs: 145,
      },
      {
        id: 'msg_102',
        eventCode: 'TEAM_ASSIGNED',
        channel: 'WHATSAPP',
        recipient: '+91 9876543210',
        body: 'Hi Rahul, Cleaning Team Alpha has been assigned to your booking NXD-2026-8801.',
        metadata: { teamName: 'Team Alpha' },
        priority: 'NORMAL',
        status: 'SENT',
        retryCount: 0,
        maxRetries: 3,
        queuedAt: new Date(Date.now() - 1800000).toISOString(),
        sentAt: new Date(Date.now() - 1797000).toISOString(),
        latencyMs: 320,
      },
    ];
  }

  public static getInstance(): NotificationRepository {
    if (!NotificationRepository.instance) {
      NotificationRepository.instance = new NotificationRepository();
    }
    return NotificationRepository.instance;
  }

  public async getMessages(): Promise<CommunicationMessage[]> {
    return JSON.parse(JSON.stringify(this.messages));
  }

  public async addMessage(message: CommunicationMessage): Promise<CommunicationMessage> {
    this.messages.unshift(JSON.parse(JSON.stringify(message)));
    return message;
  }

  public async updateMessage(id: string, partial: Partial<CommunicationMessage>): Promise<CommunicationMessage> {
    const msg = this.messages.find((m) => m.id === id);
    if (!msg) throw new Error(`Message '${id}' not found.`);
    Object.assign(msg, partial);
    return JSON.parse(JSON.stringify(msg));
  }
}
