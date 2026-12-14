/**
 * @file config.interface.ts
 * @description Strongly typed enterprise configuration interfaces.
 * @module shared/interfaces
 */

import { Environment, LogLevel } from '../enums';

export interface ApplicationConfig {
  name: string;
  version: string;
  environment: Environment;
  port: number;
  apiPrefix: string;
  logLevel: LogLevel;
}

export interface StorageConfig {
  provider: 'local' | 'supabase' | 's3';
  maxUploadSizeBytes: number;
  allowedMimeTypes: string[];
}

export interface CacheConfig {
  provider: 'memory' | 'redis';
  ttlSeconds: number;
}

export interface PaymentConfig {
  gateway: 'razorpay' | 'stripe' | 'demo';
  currency: string;
  merchantId: string;
  publicKey: string;
}

export interface AuthConfig {
  jwtSecret: string;
  tokenExpirySeconds: number;
  refreshTokenExpiryDays: number;
}

export interface AppFeatureFlagsConfig {
  enableOnlinePayment: boolean;
  enableWhatsAppBooking: boolean;
  enableLiveCleanerTracking: boolean;
  enablePromoCoupons: boolean;
}

export interface ApiConfig {
  baseUrl: string;
  timeoutMs: number;
  retryAttempts: number;
}

export interface AppConfig {
  app: ApplicationConfig;
  storage: StorageConfig;
  cache: CacheConfig;
  payments: PaymentConfig;
  auth: AuthConfig;
  features: AppFeatureFlagsConfig;
  api: ApiConfig;
}
