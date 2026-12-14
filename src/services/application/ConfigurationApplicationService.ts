import { ConfigurationRepository } from '../../repositories/ConfigurationRepository';
import { ConfigurationCache } from './ConfigurationCache';
import {
  validateBusinessProfile,
  validateBookingConfig,
  validateAvailabilityConfig,
  validatePricingConfig,
  validateCrossDomainDependencies,
} from '../../validators/configuration.validator';
import type {
  PlatformConfigState,
  ConfigVersion,
  CrossDomainValidationError,
  DomainCategory,
} from '../../types/configuration.types';
import type {
  UpdateBusinessProfileDTO,
  UpdateBookingConfigDTO,
  UpdateAvailabilityConfigDTO,
  UpdatePricingConfigDTO,
  UpdateNotificationTemplateDTO,
  UpdateFeatureFlagsDTO,
  UpdateRegionalSettingsDTO,
  UpdateBrandingDTO,
  UpdateSystemPreferencesDTO,
  UpdateHolidayCalendarDTO,
  UpdateWorkingHoursDTO,
  RollbackConfigDTO,
} from '../../dto/configuration.dto';

export class ConfigurationApplicationService {
  private repository: ConfigurationRepository;
  private cache: ConfigurationCache;

  constructor() {
    this.repository = ConfigurationRepository.getInstance();
    this.cache = ConfigurationCache.getInstance();
  }

  /**
   * Update Business Profile settings in draft
   */
  public async updateBusinessProfile(dto: UpdateBusinessProfileDTO): Promise<PlatformConfigState> {
    const errors = validateBusinessProfile(dto.data);
    if (errors.length > 0) {
      throw new Error(`Business Profile validation failed: ${errors.join(', ')}`);
    }

    const { state: currentDraft } = await this.repository.getDraftOrActiveConfig();
    const updatedDraft = await this.repository.saveDraft(
      {
        businessProfile: {
          ...currentDraft.businessProfile,
          ...dto.data,
        },
      },
      dto.updatedBy
    );

    this.cache.setOptimistic({ businessProfile: updatedDraft.businessProfile });
    return updatedDraft;
  }

  /**
   * Update Booking Configuration in draft
   */
  public async updateBookingConfig(dto: UpdateBookingConfigDTO): Promise<PlatformConfigState> {
    const errors = validateBookingConfig(dto.data);
    if (errors.length > 0) {
      throw new Error(`Booking configuration validation failed: ${errors.join(', ')}`);
    }

    const { state: currentDraft } = await this.repository.getDraftOrActiveConfig();
    const updatedDraft = await this.repository.saveDraft(
      {
        booking: {
          ...currentDraft.booking,
          ...dto.data,
        },
      },
      dto.updatedBy
    );

    this.cache.setOptimistic({ booking: updatedDraft.booking });
    return updatedDraft;
  }

  /**
   * Update Availability Configuration in draft
   */
  public async updateAvailabilityConfig(dto: UpdateAvailabilityConfigDTO): Promise<PlatformConfigState> {
    const errors = validateAvailabilityConfig(dto.data);
    if (errors.length > 0) {
      throw new Error(`Availability configuration validation failed: ${errors.join(', ')}`);
    }

    const { state: currentDraft } = await this.repository.getDraftOrActiveConfig();
    const updatedDraft = await this.repository.saveDraft(
      {
        availability: {
          ...currentDraft.availability,
          ...dto.data,
        },
      },
      dto.updatedBy
    );

    this.cache.setOptimistic({ availability: updatedDraft.availability });
    return updatedDraft;
  }

  /**
   * Update Pricing Configuration in draft
   */
  public async updatePricingConfig(dto: UpdatePricingConfigDTO): Promise<PlatformConfigState> {
    const errors = validatePricingConfig(dto.data);
    if (errors.length > 0) {
      throw new Error(`Pricing configuration validation failed: ${errors.join(', ')}`);
    }

    const { state: currentDraft } = await this.repository.getDraftOrActiveConfig();
    const updatedDraft = await this.repository.saveDraft(
      {
        pricing: {
          ...currentDraft.pricing,
          ...dto.data,
        },
      },
      dto.updatedBy
    );

    this.cache.setOptimistic({ pricing: updatedDraft.pricing });
    return updatedDraft;
  }

  /**
   * Update Notification Template in draft
   */
  public async updateNotificationTemplate(dto: UpdateNotificationTemplateDTO): Promise<PlatformConfigState> {
    const { state: currentDraft } = await this.repository.getDraftOrActiveConfig();
    const updatedTemplates = currentDraft.notifications.map((t) =>
      t.id === dto.template.id ? { ...t, ...dto.template } : t
    );

    const updatedDraft = await this.repository.saveDraft(
      { notifications: updatedTemplates },
      dto.updatedBy
    );

    this.cache.setOptimistic({ notifications: updatedDraft.notifications });
    return updatedDraft;
  }

  /**
   * Update Feature Flags in draft
   */
  public async updateFeatureFlags(dto: UpdateFeatureFlagsDTO): Promise<PlatformConfigState> {
    const { state: currentDraft } = await this.repository.getDraftOrActiveConfig();
    const updatedDraft = await this.repository.saveDraft(
      {
        featureFlags: {
          ...currentDraft.featureFlags,
          ...dto.data,
        },
      },
      dto.updatedBy
    );

    this.cache.setOptimistic({ featureFlags: updatedDraft.featureFlags });
    return updatedDraft;
  }

  /**
   * Update Regional Settings in draft
   */
  public async updateRegionalSettings(dto: UpdateRegionalSettingsDTO): Promise<PlatformConfigState> {
    const { state: currentDraft } = await this.repository.getDraftOrActiveConfig();
    const updatedDraft = await this.repository.saveDraft(
      {
        regional: {
          ...currentDraft.regional,
          ...dto.data,
        },
      },
      dto.updatedBy
    );

    this.cache.setOptimistic({ regional: updatedDraft.regional });
    return updatedDraft;
  }

  /**
   * Update Branding Settings in draft
   */
  public async updateBranding(dto: UpdateBrandingDTO): Promise<PlatformConfigState> {
    const { state: currentDraft } = await this.repository.getDraftOrActiveConfig();
    const updatedDraft = await this.repository.saveDraft(
      {
        branding: {
          ...currentDraft.branding,
          ...dto.data,
        },
      },
      dto.updatedBy
    );

    this.cache.setOptimistic({ branding: updatedDraft.branding });
    return updatedDraft;
  }

  /**
   * Update System Preferences in draft
   */
  public async updateSystemPreferences(dto: UpdateSystemPreferencesDTO): Promise<PlatformConfigState> {
    const { state: currentDraft } = await this.repository.getDraftOrActiveConfig();
    const updatedDraft = await this.repository.saveDraft(
      {
        systemPreferences: {
          ...currentDraft.systemPreferences,
          ...dto.data,
        },
      },
      dto.updatedBy
    );

    this.cache.setOptimistic({ systemPreferences: updatedDraft.systemPreferences });
    return updatedDraft;
  }

  /**
   * Update Holiday Calendar in draft
   */
  public async updateHolidayCalendar(dto: UpdateHolidayCalendarDTO): Promise<PlatformConfigState> {
    const updatedDraft = await this.repository.saveDraft(
      { holidays: dto.holidays },
      dto.updatedBy
    );

    this.cache.setOptimistic({ holidays: updatedDraft.holidays });
    return updatedDraft;
  }

  /**
   * Update Working Hours in draft
   */
  public async updateWorkingHours(dto: UpdateWorkingHoursDTO): Promise<PlatformConfigState> {
    const updatedDraft = await this.repository.saveDraft(
      { workingHours: dto.workingHours },
      dto.updatedBy
    );

    this.cache.setOptimistic({ workingHours: updatedDraft.workingHours });
    return updatedDraft;
  }

  /**
   * Server-side Draft Validation (Cross-domain rules check)
   */
  public async validateCurrentDraft(): Promise<{ isValid: boolean; errors: CrossDomainValidationError[] }> {
    const { state } = await this.repository.getDraftOrActiveConfig();
    const errors = validateCrossDomainDependencies(state);
    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Publish Workflow: Validate cross-domain rules ➔ Create vN+1 version snapshot ➔ Activate in Query Service
   */
  public async publishConfiguration(
    updatedBy: string,
    changeDescription: string,
    domainChanged: DomainCategory | 'ALL' = 'ALL'
  ): Promise<ConfigVersion> {
    const validationResult = await this.validateCurrentDraft();
    if (!validationResult.isValid) {
      const errorMsgs = validationResult.errors.map((e) => `[${e.domain}] ${e.message}`).join('; ');
      throw new Error(`Cannot publish configuration due to cross-domain validation failures: ${errorMsgs}`);
    }

    const publishedVersion = await this.repository.publishConfiguration(updatedBy, changeDescription, domainChanged);
    this.cache.invalidate();
    this.cache.set(publishedVersion.configState);
    return publishedVersion;
  }

  /**
   * Discard pending draft and revert to active published state
   */
  public async discardDraft(): Promise<PlatformConfigState> {
    const restoredState = await this.repository.discardDraft();
    this.cache.invalidate();
    this.cache.set(restoredState);
    return restoredState;
  }

  /**
   * Rollback configuration to a historical version number
   */
  public async rollbackToVersion(dto: RollbackConfigDTO): Promise<ConfigVersion> {
    const restoredVersion = await this.repository.rollbackToVersion(dto.targetVersion, dto.updatedBy);
    this.cache.invalidate();
    this.cache.set(restoredVersion.configState);
    return restoredVersion;
  }
}
