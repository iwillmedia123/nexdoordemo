import { PlatformEventBus } from './PlatformEventBus';
import { TemplateRepository } from '../../repositories/TemplateRepository';
import { PreferenceRepository } from '../../repositories/PreferenceRepository';
import { TemplateEngine } from './TemplateEngine';
import { CommunicationQueue } from './CommunicationQueue';
import type {
  CommunicationEventCode,
  CommunicationChannel,
  CommunicationMessage,
} from '../../types/communication.types';

export class NotificationDispatcher {
  private eventBus: PlatformEventBus;
  private templateRepo: TemplateRepository;
  private prefRepo: PreferenceRepository;
  private templateEngine: TemplateEngine;
  private queue: CommunicationQueue;

  constructor() {
    this.eventBus = PlatformEventBus.getInstance();
    this.templateRepo = TemplateRepository.getInstance();
    this.prefRepo = PreferenceRepository.getInstance();
    this.templateEngine = new TemplateEngine();
    this.queue = new CommunicationQueue();
  }

  public registerListeners(): void {
    // Listen to all platform events
    const events: CommunicationEventCode[] = [
      'BOOKING_CREATED',
      'BOOKING_CONFIRMED',
      'BOOKING_REMINDER',
      'TEAM_ASSIGNED',
      'TEAM_ON_THE_WAY',
      'SERVICE_STARTED',
      'SERVICE_COMPLETED',
      'BALANCE_PAYMENT_PENDING',
      'PAYMENT_COMPLETED',
      'BOOKING_CANCELLED',
      'CONFIGURATION_PUBLISHED',
      'CONFIGURATION_RESTORED',
      'SECURITY_ALERT',
      'API_KEY_GENERATED',
      'WEBHOOK_FAILED',
      'SESSION_TERMINATED',
    ];

    events.forEach((code) => {
      this.eventBus.subscribe(code, async (eventCode, payload) => {
        await this.dispatch(eventCode, payload.recipient || 'guest@nexdoor.in', payload.channel, payload);
      });
    });
  }

  public async dispatch(
    eventCode: CommunicationEventCode,
    recipient: string,
    overrideChannel?: CommunicationChannel,
    payload: Record<string, any> = {}
  ): Promise<CommunicationMessage | null> {
    const channel = overrideChannel || 'WHATSAPP';

    // 1. Recipient preference check
    const pref = await this.prefRepo.getPreference(recipient);
    if (!pref.optedInChannels[channel]) {
      return null;
    }

    // 2. Template lookup
    const template = await this.templateRepo.findTemplate(eventCode, channel);
    if (!template) {
      return null;
    }

    // 3. Render template
    const rendered = this.templateEngine.render(template, payload);

    // 4. Construct message
    const msg: CommunicationMessage = {
      id: `msg_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      eventCode,
      channel,
      recipient,
      subject: rendered.subject,
      body: rendered.body,
      metadata: payload,
      priority: payload.priority || 'NORMAL',
      status: 'QUEUED',
      retryCount: 0,
      maxRetries: 3,
      queuedAt: new Date().toISOString(),
    };

    // 5. Enqueue
    return this.queue.enqueue(msg);
  }
}
