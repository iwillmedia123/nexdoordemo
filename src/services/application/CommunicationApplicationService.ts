import { PlatformEventBus } from './PlatformEventBus';
import { NotificationDispatcher } from './NotificationDispatcher';
import { TemplateRepository } from '../../repositories/TemplateRepository';
import { PreferenceRepository } from '../../repositories/PreferenceRepository';
import { ProviderHealthMonitor } from './ProviderHealthMonitor';
import { validateDispatchDTO, validateTemplateDTO } from '../../validators/communication.validator';

import type {
  DispatchNotificationDTO,
  CreateTemplateDTO,
  UpdateTemplateDTO,
  UpdateRecipientPreferenceDTO,
  UpdateProviderHealthDTO,
} from '../../dto/communication.dto';
import type {
  CommunicationMessage,
  NotificationTemplate,
  RecipientPreference,
  ChannelProviderConfig,
} from '../../types/communication.types';

export class CommunicationApplicationService {
  private eventBus: PlatformEventBus;
  private dispatcher: NotificationDispatcher;
  private templateRepo: TemplateRepository;
  private prefRepo: PreferenceRepository;
  private healthMonitor: ProviderHealthMonitor;

  constructor() {
    this.eventBus = PlatformEventBus.getInstance();
    this.dispatcher = new NotificationDispatcher();
    this.dispatcher.registerListeners();
    this.templateRepo = TemplateRepository.getInstance();
    this.prefRepo = PreferenceRepository.getInstance();
    this.healthMonitor = new ProviderHealthMonitor();
  }

  public async dispatchNotification(dto: DispatchNotificationDTO): Promise<CommunicationMessage | null> {
    const errors = validateDispatchDTO(dto);
    if (errors.length > 0) throw new Error(`Dispatch validation failed: ${errors.join(', ')}`);

    // Emit event on PlatformEventBus for event-driven processing
    await this.eventBus.publish(dto.eventCode, {
      recipient: dto.recipient,
      channel: dto.channel,
      priority: dto.priority,
      ...dto.payload,
    });

    return this.dispatcher.dispatch(dto.eventCode, dto.recipient, dto.channel, dto.payload);
  }

  public async createTemplate(dto: CreateTemplateDTO): Promise<NotificationTemplate> {
    const errors = validateTemplateDTO(dto);
    if (errors.length > 0) throw new Error(`Template validation failed: ${errors.join(', ')}`);

    const tpl: NotificationTemplate = {
      id: `tpl_${Date.now()}`,
      eventCode: dto.eventCode,
      channel: dto.channel,
      name: dto.name,
      subject: dto.subject,
      bodyPattern: dto.bodyPattern,
      placeholders: dto.placeholders,
      version: 1,
      status: 'PUBLISHED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return this.templateRepo.addTemplate(tpl);
  }

  public async updateTemplate(dto: UpdateTemplateDTO): Promise<NotificationTemplate> {
    return this.templateRepo.updateTemplate(dto.templateId, {
      subject: dto.subject,
      bodyPattern: dto.bodyPattern,
      placeholders: dto.placeholders,
    });
  }

  public async updateRecipientPreference(dto: UpdateRecipientPreferenceDTO): Promise<RecipientPreference> {
    return this.prefRepo.setChannelOptIn(dto.recipientId, dto.channel, dto.optedIn);
  }

  public async updateProviderHealth(dto: UpdateProviderHealthDTO): Promise<ChannelProviderConfig> {
    return this.healthMonitor.updateHealth(dto.providerId, dto.status, dto.latencyMs);
  }
}
