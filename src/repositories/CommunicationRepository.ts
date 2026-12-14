import type { ChannelProviderConfig, CommunicationHealthMetrics } from '../types/communication.types';
import { DEFAULT_CHANNEL_PROVIDERS } from '../constants/communication.constants';

export class CommunicationRepository {
  private static instance: CommunicationRepository;
  private providers: ChannelProviderConfig[];

  private constructor() {
    this.providers = JSON.parse(JSON.stringify(DEFAULT_CHANNEL_PROVIDERS));
  }

  public static getInstance(): CommunicationRepository {
    if (!CommunicationRepository.instance) {
      CommunicationRepository.instance = new CommunicationRepository();
    }
    return CommunicationRepository.instance;
  }

  public async getChannelProviders(): Promise<ChannelProviderConfig[]> {
    return JSON.parse(JSON.stringify(this.providers));
  }

  public async updateProviderStatus(
    providerId: string,
    status: ChannelProviderConfig['status'],
    latencyMs?: number
  ): Promise<ChannelProviderConfig> {
    const prov = this.providers.find((p) => p.id === providerId);
    if (!prov) throw new Error(`Provider '${providerId}' not found.`);
    prov.status = status;
    if (latencyMs !== undefined) prov.latencyMs = latencyMs;
    return JSON.parse(JSON.stringify(prov));
  }

  public async getHealthMetrics(): Promise<CommunicationHealthMetrics> {
    return {
      todayMessagesCount: 148,
      successRate: 99.3,
      failedCount: 1,
      queueDepth: 0,
      activeChannelsCount: this.providers.filter((p) => p.status === 'HEALTHY').length,
      templatesCount: 12,
      avgLatencyMs: 185,
    };
  }
}
