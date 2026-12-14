import type { CommunicationEventCode } from '../../types/communication.types';

export type PlatformEventHandler = (eventCode: CommunicationEventCode, payload: Record<string, any>) => Promise<void>;

export class PlatformEventBus {
  private static instance: PlatformEventBus;
  private listeners: Map<CommunicationEventCode, PlatformEventHandler[]> = new Map();

  private constructor() {}

  public static getInstance(): PlatformEventBus {
    if (!PlatformEventBus.instance) {
      PlatformEventBus.instance = new PlatformEventBus();
    }
    return PlatformEventBus.instance;
  }

  public subscribe(eventCode: CommunicationEventCode, handler: PlatformEventHandler): void {
    if (!this.listeners.has(eventCode)) {
      this.listeners.set(eventCode, []);
    }
    this.listeners.get(eventCode)!.push(handler);
  }

  public async publish(eventCode: CommunicationEventCode, payload: Record<string, any>): Promise<void> {
    const handlers = this.listeners.get(eventCode) || [];
    await Promise.all(handlers.map((h) => h(eventCode, payload)));
  }
}
