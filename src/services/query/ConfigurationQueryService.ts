import { ConfigurationRepository } from '../../repositories/ConfigurationRepository';
import { ConfigurationCache } from '../application/ConfigurationCache';
import type {
  PlatformConfigState,
  BusinessProfileConfig,
  BookingConfig,
  AvailabilityConfig,
  PricingConfig,
  ConfigNotificationTemplate,
  FeatureFlagsConfig,
  RegionalConfig,
  BrandingConfig,
  SystemPreferencesConfig,
  HolidayCalendarEntry,
  WorkingHoursSetting,
  ConfigVersion,
  AuditTrailEntry,
} from '../../types/configuration.types';

export class ConfigurationQueryService {
  private repository: ConfigurationRepository;
  private cache: ConfigurationCache;

  constructor() {
    this.repository = ConfigurationRepository.getInstance();
    this.cache = ConfigurationCache.getInstance();
  }

  /**
   * Get full active published configuration state (Cached)
   */
  public async getPublishedConfig(): Promise<PlatformConfigState> {
    const cached = this.cache.get();
    if (cached) return cached;

    const fresh = await this.repository.getPublishedConfig();
    this.cache.set(fresh);
    return fresh;
  }

  /**
   * Get current state (Draft if editing, otherwise Published) for Admin UI Workspace
   */
  public async getDraftOrActiveConfig(): Promise<{ state: PlatformConfigState; isDraft: boolean }> {
    return this.repository.getDraftOrActiveConfig();
  }

  /**
   * Domain Specific Query: Business Profile
   */
  public async getBusinessProfile(): Promise<BusinessProfileConfig> {
    const config = await this.getPublishedConfig();
    return config.businessProfile;
  }

  /**
   * Domain Specific Query: Booking Configuration (Consumed by Booking Wizard)
   */
  public async getBookingConfig(): Promise<BookingConfig> {
    const config = await this.getPublishedConfig();
    return config.booking;
  }

  /**
   * Domain Specific Query: Availability Configuration (Consumed by Availability Engine)
   */
  public async getAvailabilityConfig(): Promise<AvailabilityConfig> {
    const config = await this.getPublishedConfig();
    return config.availability;
  }

  /**
   * Domain Specific Query: Pricing Configuration (Consumed by Pricing Engine)
   */
  public async getPricingConfig(): Promise<PricingConfig> {
    const config = await this.getPublishedConfig();
    return config.pricing;
  }

  /**
   * Domain Specific Query: Notification Templates (Consumed by Communication Center)
   */
  public async getNotificationTemplates(): Promise<ConfigNotificationTemplate[]> {
    const config = await this.getPublishedConfig();
    return config.notifications;
  }

  /**
   * Domain Specific Query: Feature Flags (Consumed across all modules)
   */
  public async getFeatureFlags(): Promise<FeatureFlagsConfig> {
    const config = await this.getPublishedConfig();
    return config.featureFlags;
  }

  /**
   * Domain Specific Query: Regional Settings
   */
  public async getRegionalConfig(): Promise<RegionalConfig> {
    const config = await this.getPublishedConfig();
    return config.regional;
  }

  /**
   * Domain Specific Query: Branding Settings
   */
  public async getBrandingConfig(): Promise<BrandingConfig> {
    const config = await this.getPublishedConfig();
    return config.branding;
  }

  /**
   * Domain Specific Query: System Preferences
   */
  public async getSystemPreferences(): Promise<SystemPreferencesConfig> {
    const config = await this.getPublishedConfig();
    return config.systemPreferences;
  }

  /**
   * Domain Specific Query: Holiday Calendar
   */
  public async getHolidays(): Promise<HolidayCalendarEntry[]> {
    const config = await this.getPublishedConfig();
    return config.holidays;
  }

  /**
   * Domain Specific Query: Working Hours
   */
  public async getWorkingHours(): Promise<WorkingHoursSetting[]> {
    const config = await this.getPublishedConfig();
    return config.workingHours;
  }

  /**
   * Version History Query
   */
  public async getVersionHistory(): Promise<ConfigVersion[]> {
    return this.repository.getVersionHistory();
  }

  /**
   * Audit Trail Log Query
   */
  public async getAuditTrail(): Promise<AuditTrailEntry[]> {
    return this.repository.getAuditTrail();
  }
}
