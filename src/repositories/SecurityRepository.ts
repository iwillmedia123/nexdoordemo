import type { SecurityPolicyState, SecurityHealthMetrics } from '../types/security.types';
import { DEFAULT_SECURITY_POLICY } from '../constants/security.constants';

export class SecurityRepository {
  private static instance: SecurityRepository;
  private policyState: SecurityPolicyState;

  private constructor() {
    this.policyState = JSON.parse(JSON.stringify(DEFAULT_SECURITY_POLICY));
  }

  public static getInstance(): SecurityRepository {
    if (!SecurityRepository.instance) {
      SecurityRepository.instance = new SecurityRepository();
    }
    return SecurityRepository.instance;
  }

  public async getPolicy(): Promise<SecurityPolicyState> {
    return JSON.parse(JSON.stringify(this.policyState));
  }

  public async updatePolicy(partial: Partial<SecurityPolicyState>): Promise<SecurityPolicyState> {
    this.policyState = {
      ...this.policyState,
      ...partial,
      rateLimits: {
        ...this.policyState.rateLimits,
        ...(partial.rateLimits || {}),
      },
    };
    return JSON.parse(JSON.stringify(this.policyState));
  }

  public async getHealthMetrics(): Promise<SecurityHealthMetrics> {
    return {
      securityScore: 98,
      activeSessionsCount: 14,
      failedLogins24h: 2,
      deniedAccessEvents24h: 1,
      activeApiKeysCount: 3,
      activeWebhooksCount: 4,
      compliancePassRate: 100,
    };
  }
}
