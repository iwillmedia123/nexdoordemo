import { CommunicationRepository } from '../../repositories/CommunicationRepository';
import type { ChannelProviderConfig, ProviderHealthStatus } from '../../types/communication.types';

export class ProviderHealthMonitor {
  private repo: CommunicationRepository;

  constructor() {
    this.repo = CommunicationRepository.getInstance();
  }

  public async getProvidersStatus(): Promise<ChannelProviderConfig[]> {
    return this.repo.getChannelProviders();
  }

  public async updateHealth(
    providerId: string,
    status: ProviderHealthStatus,
    latencyMs?: number
  ): Promise<ChannelProviderConfig> {
    return this.repo.updateProviderStatus(providerId, status, latencyMs);
  }

  public async isProviderAvailable(providerId: string): Promise<boolean> {
    const providers = await this.getProvidersStatus();
    const prov = providers.find((p) => p.id === providerId);
    return prov ? prov.status === 'HEALTHY' || prov.status === 'DEGRADED' : false;
  }
}
