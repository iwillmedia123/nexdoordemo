import { TemplateRepository } from '../../repositories/TemplateRepository';
import { NotificationRepository } from '../../repositories/NotificationRepository';
import { DeliveryRepository } from '../../repositories/DeliveryRepository';
import { PreferenceRepository } from '../../repositories/PreferenceRepository';
import { CommunicationRepository } from '../../repositories/CommunicationRepository';
import { DeliveryAnalyticsEngine } from '../application/DeliveryAnalyticsEngine';
import type {
  NotificationTemplate,
  CommunicationMessage,
  RecipientPreference,
  ChannelProviderConfig,
  CommunicationHealthMetrics,
} from '../../types/communication.types';

export class CommunicationQueryService {
  private templateRepo: TemplateRepository;
  private notificationRepo: NotificationRepository;
  private deliveryRepo: DeliveryRepository;
  private prefRepo: PreferenceRepository;
  private commRepo: CommunicationRepository;
  private analyticsEngine: DeliveryAnalyticsEngine;

  constructor() {
    this.templateRepo = TemplateRepository.getInstance();
    this.notificationRepo = NotificationRepository.getInstance();
    this.deliveryRepo = DeliveryRepository.getInstance();
    this.prefRepo = PreferenceRepository.getInstance();
    this.commRepo = CommunicationRepository.getInstance();
    this.analyticsEngine = new DeliveryAnalyticsEngine();
  }

  public async getTemplates(): Promise<NotificationTemplate[]> {
    return this.templateRepo.getTemplates();
  }

  public async getDeliveryHistory(): Promise<CommunicationMessage[]> {
    return this.notificationRepo.getMessages();
  }

  public async getDeliveryQueue(): Promise<CommunicationMessage[]> {
    return this.deliveryRepo.getQueue();
  }

  public async getChannelProviders(): Promise<ChannelProviderConfig[]> {
    return this.commRepo.getChannelProviders();
  }

  public async getRecipientPreference(recipient: string): Promise<RecipientPreference> {
    return this.prefRepo.getPreference(recipient);
  }

  public async getHealthMetrics(): Promise<CommunicationHealthMetrics> {
    return this.analyticsEngine.getAnalytics();
  }
}
