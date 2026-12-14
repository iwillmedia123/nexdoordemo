/**
 * @file index.ts
 * @description Application environment configuration structures.
 * @module shared/config
 */

import type { AppConfig } from '../interfaces/config.interface';
import { Environment, LogLevel } from '../enums';
import { APP_NAME, DEFAULT_CURRENCY, FILE_UPLOAD_LIMITS, SUPPORTED_IMAGE_TYPES } from '../constants';

export const defaultConfig: AppConfig = {
  app: {
    name: APP_NAME,
    version: '1.3.0',
    environment: Environment.DEVELOPMENT,
    port: 5173,
    apiPrefix: '/api/v1',
    logLevel: LogLevel.INFO
  },
  storage: {
    provider: 'local',
    maxUploadSizeBytes: FILE_UPLOAD_LIMITS.MAX_IMAGE_SIZE_BYTES,
    allowedMimeTypes: [...SUPPORTED_IMAGE_TYPES]
  },
  cache: {
    provider: 'memory',
    ttlSeconds: 3600
  },
  payments: {
    gateway: 'demo',
    currency: DEFAULT_CURRENCY,
    merchantId: 'NEXDOOR_DEMO_MERCHANT',
    publicKey: 'pk_demo_nexdoor_12345'
  },
  auth: {
    jwtSecret: 'demo_secret_key_nexdoor',
    tokenExpirySeconds: 3600,
    refreshTokenExpiryDays: 7
  },
  features: {
    enableOnlinePayment: true,
    enableWhatsAppBooking: true,
    enableLiveCleanerTracking: false,
    enablePromoCoupons: true
  },
  api: {
    baseUrl: 'http://localhost:5173',
    timeoutMs: 10000,
    retryAttempts: 3
  }
};
