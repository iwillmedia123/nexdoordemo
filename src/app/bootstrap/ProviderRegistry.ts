/**
 * @file ProviderRegistry.ts
 * @description Composition root provider registry abstraction.
 * @module app/bootstrap
 */

import { ProviderRegistry as InfraProviderRegistry, type ProviderContainer } from '../../infrastructure/di/ProviderRegistry';

export class ProviderRegistry {
  public static getProviders(): ProviderContainer {
    return InfraProviderRegistry.getProviders();
  }

  public static registerProviders(overrides: Partial<ProviderContainer>): void {
    InfraProviderRegistry.registerProviders(overrides);
  }
}
