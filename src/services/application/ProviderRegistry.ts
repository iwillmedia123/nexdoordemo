import type { CommunicationChannel, CommunicationMessage } from '../../types/communication.types';

export interface ICommunicationProvider {
  channel: CommunicationChannel;
  name: string;
  send(message: CommunicationMessage): Promise<{ success: boolean; latencyMs: number; error?: string }>;
}

export class DummyEmailProvider implements ICommunicationProvider {
  channel: CommunicationChannel = 'EMAIL';
  name = 'AWS SES Provider Driver';
  async send(_message: CommunicationMessage) {
    // Simulated send
    const latencyMs = Math.floor(Math.random() * 80) + 100;
    return { success: true, latencyMs };
  }
}

export class DummyWhatsAppProvider implements ICommunicationProvider {
  channel: CommunicationChannel = 'WHATSAPP';
  name = 'Meta WhatsApp Cloud API Driver';
  async send(_message: CommunicationMessage) {
    const latencyMs = Math.floor(Math.random() * 150) + 200;
    return { success: true, latencyMs };
  }
}

export class DummySmsProvider implements ICommunicationProvider {
  channel: CommunicationChannel = 'SMS';
  name = 'Twilio SMS Gateway Driver';
  async send(_message: CommunicationMessage) {
    const latencyMs = Math.floor(Math.random() * 100) + 150;
    return { success: true, latencyMs };
  }
}

export class DummyWebhookProvider implements ICommunicationProvider {
  channel: CommunicationChannel = 'WEBHOOK';
  name = 'Internal Event Webhook Dispatcher';
  async send(_message: CommunicationMessage) {
    const latencyMs = Math.floor(Math.random() * 50) + 50;
    return { success: true, latencyMs };
  }
}

export class ProviderRegistry {
  private static instance: ProviderRegistry;
  private providers: Map<CommunicationChannel, ICommunicationProvider> = new Map();

  private constructor() {
    // Register default drivers
    this.registerProvider(new DummyEmailProvider());
    this.registerProvider(new DummyWhatsAppProvider());
    this.registerProvider(new DummySmsProvider());
    this.registerProvider(new DummyWebhookProvider());
  }

  public static getInstance(): ProviderRegistry {
    if (!ProviderRegistry.instance) {
      ProviderRegistry.instance = new ProviderRegistry();
    }
    return ProviderRegistry.instance;
  }

  public registerProvider(provider: ICommunicationProvider): void {
    this.providers.set(provider.channel, provider);
  }

  public getProvider(channel: CommunicationChannel): ICommunicationProvider | undefined {
    return this.providers.get(channel);
  }
}
