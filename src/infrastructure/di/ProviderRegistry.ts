/**
 * @file ProviderRegistry.ts
 * @description Dependency Registry holding active implementations of all domain provider contracts.
 * @module infrastructure/di
 */

import type { ICacheProvider } from '../../domain/providers/ICacheProvider';
import type { IPaymentProvider } from '../../domain/providers/IPaymentProvider';
import type { INotificationProvider } from '../../domain/providers/INotificationProvider';
import type { IStorageProvider } from '../../domain/providers/IStorageProvider';
import type { IAuthProvider } from '../../domain/providers/IAuthProvider';
import type { IMapsProvider } from '../../domain/providers/IMapsProvider';
import type { ISearchProvider } from '../../domain/providers/ISearchProvider';
import type { ILogger } from '../../domain/providers/ILogger';

import {
  MockCacheProvider,
  MockPaymentProvider,
  MockNotificationProvider,
  MockStorageProvider,
  MockMapsProvider,
  MockSearchProvider,
  MockLogger
} from '../providers/mock';
import { SupabaseAuthProvider } from '../providers/supabase/SupabaseAuthProvider';

export interface ProviderContainer {
  cacheProvider: ICacheProvider;
  paymentProvider: IPaymentProvider;
  notificationProvider: INotificationProvider;
  storageProvider: IStorageProvider;
  authProvider: IAuthProvider;
  mapsProvider: IMapsProvider;
  searchProvider: ISearchProvider;
  logger: ILogger;
}

export class ProviderRegistry {
  private static instance: ProviderContainer = {
    cacheProvider: new MockCacheProvider(),
    paymentProvider: new MockPaymentProvider(),
    notificationProvider: new MockNotificationProvider(),
    storageProvider: new MockStorageProvider(),
    authProvider: new SupabaseAuthProvider(),
    mapsProvider: new MockMapsProvider(),
    searchProvider: new MockSearchProvider(),
    logger: new MockLogger()
  };

  public static getProviders(): ProviderContainer {
    return this.instance;
  }

  public static registerProviders(overrides: Partial<ProviderContainer>): void {
    this.instance = { ...this.instance, ...overrides };
  }
}
