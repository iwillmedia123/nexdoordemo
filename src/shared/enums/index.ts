/**
 * @file index.ts
 * @description Centralized enterprise enums compatible with erasableSyntaxOnly mode.
 * @module shared/enums
 */

export const Status = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  PENDING: 'PENDING',
  ARCHIVED: 'ARCHIVED',
  SUSPENDED: 'SUSPENDED'
} as const;
export type Status = typeof Status[keyof typeof Status];

export const BookingStatus = {
  DRAFT: 'DRAFT',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  ASSIGNED: 'ASSIGNED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED'
} as const;
export type BookingStatus = typeof BookingStatus[keyof typeof BookingStatus];

export const PaymentStatus = {
  PENDING: 'PENDING',
  DEPOSIT_PAID: 'DEPOSIT_PAID',
  FULLY_PAID: 'FULLY_PAID',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
  PARTIALLY_REFUNDED: 'PARTIALLY_REFUNDED'
} as const;
export type PaymentStatus = typeof PaymentStatus[keyof typeof PaymentStatus];

export const RefundStatus = {
  NONE: 'NONE',
  REQUESTED: 'REQUESTED',
  PROCESSING: 'PROCESSING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  COMPLETED: 'COMPLETED'
} as const;
export type RefundStatus = typeof RefundStatus[keyof typeof RefundStatus];

export const SharedUserRole = {
  GUEST: 'GUEST',
  CUSTOMER: 'CUSTOMER',
  CLEANER: 'CLEANER',
  DISPATCHER: 'DISPATCHER',
  ADMIN: 'ADMIN',
  SUPER_ADMIN: 'SUPER_ADMIN'
} as const;
export type SharedUserRole = typeof SharedUserRole[keyof typeof SharedUserRole];

export const Permission = {
  READ_BOOKINGS: 'READ_BOOKINGS',
  WRITE_BOOKINGS: 'WRITE_BOOKINGS',
  CANCEL_BOOKINGS: 'CANCEL_BOOKINGS',
  MANAGE_PRICING: 'MANAGE_PRICING',
  MANAGE_USERS: 'MANAGE_USERS',
  VIEW_ANALYTICS: 'VIEW_ANALYTICS'
} as const;
export type Permission = typeof Permission[keyof typeof Permission];

export const NotificationType = {
  SYSTEM: 'SYSTEM',
  BOOKING_CONFIRMATION: 'BOOKING_CONFIRMATION',
  SERVICE_REMINDER: 'SERVICE_REMINDER',
  PAYMENT_RECEIPT: 'PAYMENT_RECEIPT',
  PROMOTIONAL: 'PROMOTIONAL',
  WHATSAPP: 'WHATSAPP'
} as const;
export type NotificationType = typeof NotificationType[keyof typeof NotificationType];

export const Gender = {
  MALE: 'MALE',
  FEMALE: 'FEMALE',
  OTHER: 'OTHER',
  PREFER_NOT_TO_SAY: 'PREFER_NOT_TO_SAY'
} as const;
export type Gender = typeof Gender[keyof typeof Gender];

export const AddressType = {
  HOME: 'HOME',
  APARTMENT: 'APARTMENT',
  VILLA: 'VILLA',
  OFFICE: 'OFFICE',
  COMMERCIAL: 'COMMERCIAL',
  OTHER: 'OTHER'
} as const;
export type AddressType = typeof AddressType[keyof typeof AddressType];

export const SortOrder = {
  ASC: 'ASC',
  DESC: 'DESC'
} as const;
export type SortOrder = typeof SortOrder[keyof typeof SortOrder];

export const ImageType = {
  PNG: 'image/png',
  JPEG: 'image/jpeg',
  WEBP: 'image/webp',
  AVIF: 'image/avif',
  SVG: 'image/svg+xml'
} as const;
export type ImageType = typeof ImageType[keyof typeof ImageType];

export const FileType = {
  PDF: 'application/pdf',
  DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  CSV: 'text/csv'
} as const;
export type FileType = typeof FileType[keyof typeof FileType];

export const LogLevel = {
  DEBUG: 'DEBUG',
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR',
  FATAL: 'FATAL'
} as const;
export type LogLevel = typeof LogLevel[keyof typeof LogLevel];

export const Environment = {
  DEVELOPMENT: 'development',
  STAGING: 'staging',
  PRODUCTION: 'production',
  TEST: 'test'
} as const;
export type Environment = typeof Environment[keyof typeof Environment];
