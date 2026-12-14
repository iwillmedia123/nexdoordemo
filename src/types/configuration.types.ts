export type ConfigStatus = 'DRAFT' | 'VALIDATED' | 'PUBLISHED' | 'ARCHIVED';
export type DomainCategory =
  | 'business_profile'
  | 'booking'
  | 'availability'
  | 'pricing'
  | 'notifications'
  | 'feature_flags'
  | 'regional'
  | 'branding'
  | 'system_preferences'
  | 'holidays'
  | 'working_hours';

export interface BusinessProfileConfig {
  companyName: string;
  businessName: string;
  businessLogo: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  gstNumber: string;
  timezone: string;
  currency: string;
  invoicePrefix: string;
}

export interface BookingConfig {
  advanceBookingWindowDays: number;
  minNoticeHours: number;
  maxBookingDaysInAdvance: number;
  pendingBookingTimeoutMinutes: number;
  bookingBufferMinutes: number;
  slotDurationMinutes: number;
  autoConfirmation: boolean;
  guestBookingEnabled: boolean;
}

export interface AvailabilityConfig {
  workingHoursStart: string;
  workingHoursEnd: string;
  breakStart: string;
  breakEnd: string;
  maxDailyCapacity: number;
  maxConcurrentBookings: number;
  blockedDays: string[]; // ISO date strings YYYY-MM-DD
  holidayBehavior: 'BLOCKED' | 'SURCHARGE' | 'STANDARD';
  slotBufferMinutes: number;
}

export interface PricingConfig {
  defaultCurrency: string;
  taxPercentage: number;
  depositPercentage: number;
  defaultDiscountPriority: 'HIGHEST' | 'LOWEST' | 'STACKED';
  couponBehavior: 'SINGLE_USE' | 'ALLOW_MULTIPLE' | 'DISABLED';
  priceRounding: 'ROUND_UP' | 'ROUND_DOWN' | 'EXACT';
}

export interface ConfigNotificationTemplate {
  id: string;
  type: string;
  name: string;
  channel: 'EMAIL' | 'SMS' | 'WHATSAPP';
  subject: string;
  bodyTemplate: string;
  variables: string[];
  isEnabled: boolean;
}

export interface FeatureFlagsConfig {
  enableCoupons: boolean;
  enableDeposits: boolean;
  enableGuestTracking: boolean;
  enableTeamAssignment: boolean;
  enableNotifications: boolean;
  enableAnalytics: boolean;
  enableExperimentalFeatures: boolean;
}

export interface RegionalConfig {
  timezone: string;
  defaultLanguage: string;
  dateFormat: string;
  timeFormat: string;
  currencySymbol: string;
  countryCode: string;
}

export interface BrandingConfig {
  primaryColor: string;
  secondaryColor: string;
  logoUrl: string;
  faviconUrl: string;
  brandName: string;
  supportPhone: string;
  supportEmail: string;
}

export interface SystemPreferencesConfig {
  theme: 'dark' | 'light' | 'system';
  defaultLanguage: string;
  dateFormat: string;
  timeFormat: string;
  maintenanceMode: boolean;
  defaultDashboard: string;
}

export interface HolidayCalendarEntry {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  type: 'NATIONAL' | 'REGIONAL' | 'COMPANY';
  isRecurring: boolean;
  appliesToAllServices: boolean;
}

export interface WorkingHoursSetting {
  dayOfWeek: number; // 0 (Sun) to 6 (Sat)
  dayName: string;
  isWorkingDay: boolean;
  openTime: string; // HH:mm
  closeTime: string; // HH:mm
  breakStart: string;
  breakEnd: string;
}

export interface AuditTrailEntry {
  id: string;
  versionNumber: number;
  timestamp: string;
  author: string;
  domainChanged: DomainCategory | 'ALL';
  changeDescription: string;
  previousStatePartial?: Record<string, unknown>;
  newStatePartial?: Record<string, unknown>;
}

export interface ConfigVersion {
  versionNumber: number;
  status: ConfigStatus;
  publishedAt: string | null;
  publishedBy: string | null;
  auditLogs: AuditTrailEntry[];
  configState: PlatformConfigState;
}

export interface CrossDomainValidationError {
  domain: DomainCategory;
  field: string;
  message: string;
  ruleCode: string;
}

export interface PlatformConfigState {
  version: number;
  status: ConfigStatus;
  lastUpdated: string;
  updatedBy: string;
  businessProfile: BusinessProfileConfig;
  booking: BookingConfig;
  availability: AvailabilityConfig;
  pricing: PricingConfig;
  notifications: ConfigNotificationTemplate[];
  featureFlags: FeatureFlagsConfig;
  regional: RegionalConfig;
  branding: BrandingConfig;
  systemPreferences: SystemPreferencesConfig;
  holidays: HolidayCalendarEntry[];
  workingHours: WorkingHoursSetting[];
}
