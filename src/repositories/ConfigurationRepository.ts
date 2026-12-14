import type {
  PlatformConfigState,
  ConfigVersion,
  AuditTrailEntry,
  DomainCategory,
} from '../types/configuration.types';
import { DEFAULT_PLATFORM_CONFIG } from '../constants/configuration.constants';

export class ConfigurationRepository {
  private static instance: ConfigurationRepository;

  private activePublishedConfig: PlatformConfigState;
  private draftConfig: PlatformConfigState | null = null;
  private versionsHistory: ConfigVersion[] = [];
  private auditLogs: AuditTrailEntry[] = [];

  private constructor() {
    this.activePublishedConfig = JSON.parse(JSON.stringify(DEFAULT_PLATFORM_CONFIG));
    
    // Create initial v1 published version snapshot
    const initialVersion: ConfigVersion = {
      versionNumber: 1,
      status: 'PUBLISHED',
      publishedAt: new Date().toISOString(),
      publishedBy: 'System Bootstrapper',
      auditLogs: [
        {
          id: 'audit_v1_init',
          versionNumber: 1,
          timestamp: new Date().toISOString(),
          author: 'System Bootstrapper',
          domainChanged: 'ALL',
          changeDescription: 'Initial enterprise platform configuration baseline (v1) published.',
        },
      ],
      configState: JSON.parse(JSON.stringify(this.activePublishedConfig)),
    };

    this.versionsHistory.push(initialVersion);
    this.auditLogs.push(initialVersion.auditLogs[0]);
  }

  public static getInstance(): ConfigurationRepository {
    if (!ConfigurationRepository.instance) {
      ConfigurationRepository.instance = new ConfigurationRepository();
    }
    return ConfigurationRepository.instance;
  }

  /**
   * Get currently active published configuration (consumed by Query Service & business engines)
   */
  public async getPublishedConfig(): Promise<PlatformConfigState> {
    return JSON.parse(JSON.stringify(this.activePublishedConfig));
  }

  /**
   * Get draft configuration if editing, otherwise returns active published config
   */
  public async getDraftOrActiveConfig(): Promise<{ state: PlatformConfigState; isDraft: boolean }> {
    if (this.draftConfig) {
      return { state: JSON.parse(JSON.stringify(this.draftConfig)), isDraft: true };
    }
    return { state: JSON.parse(JSON.stringify(this.activePublishedConfig)), isDraft: false };
  }

  /**
   * Save draft state
   */
  public async saveDraft(statePartial: Partial<PlatformConfigState>, updatedBy: string): Promise<PlatformConfigState> {
    const base = this.draftConfig
      ? this.draftConfig
      : (JSON.parse(JSON.stringify(this.activePublishedConfig)) as PlatformConfigState);

    this.draftConfig = {
      ...base,
      ...statePartial,
      status: 'DRAFT',
      lastUpdated: new Date().toISOString(),
      updatedBy,
    };

    return JSON.parse(JSON.stringify(this.draftConfig));
  }

  /**
   * Discard current draft state
   */
  public async discardDraft(): Promise<PlatformConfigState> {
    this.draftConfig = null;
    return JSON.parse(JSON.stringify(this.activePublishedConfig));
  }

  /**
   * Promote current draft (or state) to Published vN+1 snapshot
   */
  public async publishConfiguration(
    updatedBy: string,
    changeDescription: string,
    domainChanged: DomainCategory | 'ALL' = 'ALL'
  ): Promise<ConfigVersion> {
    const stateToPublish = this.draftConfig
      ? this.draftConfig
      : (JSON.parse(JSON.stringify(this.activePublishedConfig)) as PlatformConfigState);

    const nextVersionNumber = this.versionsHistory.length + 1;
    const timestamp = new Date().toISOString();

    stateToPublish.version = nextVersionNumber;
    stateToPublish.status = 'PUBLISHED';
    stateToPublish.lastUpdated = timestamp;
    stateToPublish.updatedBy = updatedBy;

    const auditEntry: AuditTrailEntry = {
      id: `audit_v${nextVersionNumber}_${Date.now()}`,
      versionNumber: nextVersionNumber,
      timestamp,
      author: updatedBy,
      domainChanged,
      changeDescription,
    };

    const newVersion: ConfigVersion = {
      versionNumber: nextVersionNumber,
      status: 'PUBLISHED',
      publishedAt: timestamp,
      publishedBy: updatedBy,
      auditLogs: [auditEntry],
      configState: JSON.parse(JSON.stringify(stateToPublish)),
    };

    this.activePublishedConfig = JSON.parse(JSON.stringify(stateToPublish));
    this.draftConfig = null;
    this.versionsHistory.unshift(newVersion);
    this.auditLogs.unshift(auditEntry);

    return JSON.parse(JSON.stringify(newVersion));
  }

  /**
   * Rollback configuration to a target historical version number
   */
  public async rollbackToVersion(targetVersionNumber: number, updatedBy: string): Promise<ConfigVersion> {
    const historicalVersion = this.versionsHistory.find((v) => v.versionNumber === targetVersionNumber);
    if (!historicalVersion) {
      throw new Error(`Configuration version v${targetVersionNumber} does not exist in history.`);
    }

    const stateToRestore = JSON.parse(JSON.stringify(historicalVersion.configState)) as PlatformConfigState;
    this.draftConfig = stateToRestore;
    return this.publishConfiguration(
      updatedBy,
      `Rolled back configuration from v${this.activePublishedConfig.version} to v${targetVersionNumber}.`,
      'ALL'
    );
  }

  /**
   * Get complete version history
   */
  public async getVersionHistory(): Promise<ConfigVersion[]> {
    return JSON.parse(JSON.stringify(this.versionsHistory));
  }

  /**
   * Get complete audit trail
   */
  public async getAuditTrail(): Promise<AuditTrailEntry[]> {
    return JSON.parse(JSON.stringify(this.auditLogs));
  }
}
