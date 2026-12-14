import type {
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
  DomainCategory,
} from '../types/configuration.types';

export interface UpdateBusinessProfileDTO {
  updatedBy: string;
  data: Partial<BusinessProfileConfig>;
}

export interface UpdateBookingConfigDTO {
  updatedBy: string;
  data: Partial<BookingConfig>;
}

export interface UpdateAvailabilityConfigDTO {
  updatedBy: string;
  data: Partial<AvailabilityConfig>;
}

export interface UpdatePricingConfigDTO {
  updatedBy: string;
  data: Partial<PricingConfig>;
}

export interface UpdateNotificationTemplateDTO {
  updatedBy: string;
  template: ConfigNotificationTemplate;
}

export interface UpdateFeatureFlagsDTO {
  updatedBy: string;
  data: Partial<FeatureFlagsConfig>;
}

export interface UpdateRegionalSettingsDTO {
  updatedBy: string;
  data: Partial<RegionalConfig>;
}

export interface UpdateBrandingDTO {
  updatedBy: string;
  data: Partial<BrandingConfig>;
}

export interface UpdateSystemPreferencesDTO {
  updatedBy: string;
  data: Partial<SystemPreferencesConfig>;
}

export interface UpdateHolidayCalendarDTO {
  updatedBy: string;
  holidays: HolidayCalendarEntry[];
}

export interface UpdateWorkingHoursDTO {
  updatedBy: string;
  workingHours: WorkingHoursSetting[];
}

export interface DraftConfigActionDTO {
  updatedBy: string;
  domain?: DomainCategory;
  changeSummary?: string;
}

export interface RollbackConfigDTO {
  updatedBy: string;
  targetVersion: number;
}
