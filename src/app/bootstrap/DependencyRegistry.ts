/**
 * @file DependencyRegistry.ts
 * @description Central Composition Root Dependency Registry.
 * @module app/bootstrap
 */

import { RepositoryRegistry } from './RepositoryRegistry';
import { ProviderRegistry } from './ProviderRegistry';
import { UseCaseRegistry } from './UseCaseRegistry';

export class DependencyRegistry {
  public static repositories = RepositoryRegistry;
  public static providers = ProviderRegistry;
  public static useCases = UseCaseRegistry;
}
