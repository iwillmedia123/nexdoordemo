import type { PlatformConfigState, DomainCategory } from '../types/configuration.types';

export const DEFAULT_PLATFORM_CONFIG: PlatformConfigState = {
  version: 1,
  status: 'PUBLISHED',
  lastUpdated: '2026-08-07T10:00:00.000Z',
  updatedBy: 'System Administrator',

  businessProfile: {
    companyName: 'NEXDOOR Enterprise Solutions Pvt Ltd',
    businessName: 'NEXDOOR Cleaning Solutions',
    businessLogo: '/assets/logo.svg',
    address: 'Suite 402, Enterprise Park, Bengaluru, KA 560001',
    phone: '+91 800-NEXDOOR',
    email: 'support@nexdoor.com',
    website: 'https://nexdoor.com',
    gstNumber: '29ABCDE1234F1ZH',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    invoicePrefix: 'NXD-INV-',
  },

  booking: {
    advanceBookingWindowDays: 30,
    minNoticeHours: 4,
    maxBookingDaysInAdvance: 90,
    pendingBookingTimeoutMinutes: 15,
    bookingBufferMinutes: 15,
    slotDurationMinutes: 60,
    autoConfirmation: true,
    guestBookingEnabled: true,
  },

  availability: {
    workingHoursStart: '08:00',
    workingHoursEnd: '20:00',
    breakStart: '13:00',
    breakEnd: '14:00',
    maxDailyCapacity: 50,
    maxConcurrentBookings: 5,
    blockedDays: [],
    holidayBehavior: 'SURCHARGE',
    slotBufferMinutes: 15,
  },

  pricing: {
    defaultCurrency: 'INR',
    taxPercentage: 18.0,
    depositPercentage: 20.0,
    defaultDiscountPriority: 'HIGHEST',
    couponBehavior: 'SINGLE_USE',
    priceRounding: 'EXACT',
  },

  notifications: [
    {
      id: 'notif_booking_confirm',
      type: 'BOOKING_CONFIRMED',
      name: 'Booking Confirmation',
      channel: 'WHATSAPP',
      subject: 'Your Booking #{orderId} is Confirmed!',
      bodyTemplate: 'Hi {customerName}, your booking for {serviceName} on {bookingDate} at {bookingTime} is confirmed. Total: ₹{totalAmount}.',
      variables: ['customerName', 'serviceName', 'bookingDate', 'bookingTime', 'totalAmount', 'orderId'],
      isEnabled: true,
    },
    {
      id: 'notif_team_assign',
      type: 'TEAM_ASSIGNED',
      name: 'Team Assigned',
      channel: 'WHATSAPP',
      subject: 'Team Assigned to Booking #{orderId}',
      bodyTemplate: 'Hi {customerName}, service team {teamName} (Lead: {leadPhone}) has been assigned to your booking.',
      variables: ['customerName', 'teamName', 'leadPhone', 'orderId'],
      isEnabled: true,
    },
    {
      id: 'notif_team_ontheway',
      type: 'TEAM_ON_THE_WAY',
      name: 'Team On The Way',
      channel: 'SMS',
      subject: 'Team is En Route',
      bodyTemplate: 'Your NEXDOOR cleaning team is on the way! ETA: {etaMinutes} mins.',
      variables: ['etaMinutes'],
      isEnabled: true,
    },
    {
      id: 'notif_service_complete',
      type: 'SERVICE_COMPLETED',
      name: 'Service Completed',
      channel: 'EMAIL',
      subject: 'Service Completed - Invoice #{invoiceNo}',
      bodyTemplate: 'Dear {customerName}, thank you for using NEXDOOR. Your service was completed successfully.',
      variables: ['customerName', 'invoiceNo'],
      isEnabled: true,
    },
  ],

  featureFlags: {
    enableCoupons: true,
    enableDeposits: true,
    enableGuestTracking: true,
    enableTeamAssignment: true,
    enableNotifications: true,
    enableAnalytics: true,
    enableExperimentalFeatures: false,
  },

  regional: {
    timezone: 'Asia/Kolkata',
    defaultLanguage: 'en-IN',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12H',
    currencySymbol: '₹',
    countryCode: 'IN',
  },

  branding: {
    primaryColor: '#06b6d4',
    secondaryColor: '#10b981',
    logoUrl: '/favicon.svg',
    faviconUrl: '/favicon.svg',
    brandName: 'NEXDOOR',
    supportPhone: '+91 800-6393667',
    supportEmail: 'support@nexdoor.com',
  },

  systemPreferences: {
    theme: 'dark',
    defaultLanguage: 'en',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12h',
    maintenanceMode: false,
    defaultDashboard: 'executive_bi',
  },

  holidays: [
    { id: 'hol_1', date: '2026-01-26', name: 'Republic Day', type: 'NATIONAL', isRecurring: true, appliesToAllServices: true },
    { id: 'hol_2', date: '2026-08-15', name: 'Independence Day', type: 'NATIONAL', isRecurring: true, appliesToAllServices: true },
    { id: 'hol_3', date: '2026-10-02', name: 'Gandhi Jayanti', type: 'NATIONAL', isRecurring: true, appliesToAllServices: true },
    { id: 'hol_4', date: '2026-11-08', name: 'Diwali Festival', type: 'NATIONAL', isRecurring: true, appliesToAllServices: true },
  ],

  workingHours: [
    { dayOfWeek: 0, dayName: 'Sunday', isWorkingDay: true, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
    { dayOfWeek: 1, dayName: 'Monday', isWorkingDay: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '14:00' },
    { dayOfWeek: 2, dayName: 'Tuesday', isWorkingDay: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '14:00' },
    { dayOfWeek: 3, dayName: 'Wednesday', isWorkingDay: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '14:00' },
    { dayOfWeek: 4, dayName: 'Thursday', isWorkingDay: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '14:00' },
    { dayOfWeek: 5, dayName: 'Friday', isWorkingDay: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '14:00' },
    { dayOfWeek: 6, dayName: 'Saturday', isWorkingDay: true, openTime: '08:00', closeTime: '19:00', breakStart: '13:00', breakEnd: '14:00' },
  ],
};

export interface DomainMetadata {
  id: DomainCategory;
  title: string;
  subtitle: string;
  icon: string;
}

export const CONFIGURATION_DOMAINS: DomainMetadata[] = [
  { id: 'business_profile', title: 'Business Profile', subtitle: 'Company identity, contact info & tax GST', icon: '🏢' },
  { id: 'booking', title: 'Booking Parameters', subtitle: 'Notice hours, booking windows & slot timeouts', icon: '📅' },
  { id: 'availability', title: 'Availability Engine', subtitle: 'Capacity limits, slot buffers & surcharge rules', icon: '⏰' },
  { id: 'pricing', title: 'Pricing & Taxes', subtitle: 'GST rate, deposits, coupons & rounding', icon: '💰' },
  { id: 'notifications', title: 'Notification Templates', subtitle: 'WhatsApp, SMS & Email message templates', icon: '📢' },
  { id: 'feature_flags', title: 'Feature Flags', subtitle: 'System feature toggles & experimental modes', icon: '🚩' },
  { id: 'regional', title: 'Regional Settings', subtitle: 'Currency symbol, timezone & country defaults', icon: '🌐' },
  { id: 'branding', title: 'Branding Settings', subtitle: 'Brand colors, logos & support contact', icon: '🎨' },
  { id: 'system_preferences', title: 'System Preferences', subtitle: 'Default dashboard, maintenance mode & themes', icon: '⚙️' },
  { id: 'holidays', title: 'Holiday Calendar', subtitle: 'National & company holiday blackouts', icon: '🏖️' },
  { id: 'working_hours', title: 'Working Hours', subtitle: 'Day-by-day open/close schedules & breaks', icon: '🕒' },
];
