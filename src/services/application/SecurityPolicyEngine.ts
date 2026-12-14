import { SecurityRepository } from '../../repositories/SecurityRepository';
import type { SecurityPolicyState } from '../../types/security.types';

export class SecurityPolicyEngine {
  private repository: SecurityRepository;

  constructor() {
    this.repository = SecurityRepository.getInstance();
  }

  public async getPolicy(): Promise<SecurityPolicyState> {
    return this.repository.getPolicy();
  }

  public async updatePolicy(partial: Partial<SecurityPolicyState>): Promise<SecurityPolicyState> {
    return this.repository.updatePolicy(partial);
  }

  public async isSessionExpired(lastActiveTimestamp: string): Promise<boolean> {
    const policy = await this.getPolicy();
    const diffMinutes = (Date.now() - new Date(lastActiveTimestamp).getTime()) / (1000 * 60);
    return diffMinutes >= policy.sessionTimeoutMinutes;
  }

  public async isApiKeyExpired(createdTimestamp: string): Promise<boolean> {
    const policy = await this.getPolicy();
    const diffDays = (Date.now() - new Date(createdTimestamp).getTime()) / (1000 * 60 * 60 * 24);
    return diffDays >= policy.apiKeyMaxDurationDays;
  }
}
