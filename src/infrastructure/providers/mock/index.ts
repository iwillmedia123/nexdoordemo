/**
 * @file index.ts
 * @description Local Development Providers implementing vendor-agnostic provider contracts.
 * @module infrastructure/providers/mock
 */

export * from './MockCacheProvider';
export * from './MockPaymentProvider';
export * from './MockNotificationProvider';
export * from './MockStorageProvider';
export * from './MockAuthProvider';
export * from './MockMapsProvider';
export * from './MockSearchProvider';
export * from './MockLogger';

// Standardized Enterprise Development Adapter Aliases
export { MockCacheProvider as LocalCacheProvider } from './MockCacheProvider';
export { MockPaymentProvider as LocalPaymentProvider } from './MockPaymentProvider';
export { MockNotificationProvider as LocalNotificationProvider } from './MockNotificationProvider';
export { MockStorageProvider as LocalStorageProvider } from './MockStorageProvider';
export { MockAuthProvider as LocalAuthProvider } from './MockAuthProvider';
export { MockMapsProvider as LocalMapsProvider } from './MockMapsProvider';
export { MockSearchProvider as LocalSearchProvider } from './MockSearchProvider';
export { MockLogger as LocalLogger } from './MockLogger';
