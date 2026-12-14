/**
 * @file ApplicationBootstrap.ts
 * @description Single Composition Root bootstrapper responsible for single-point dependency wiring.
 * Avoids Service Locator anti-pattern by wiring dependencies explicitly at startup.
 * @module app/bootstrap
 */

import { RepositoryRegistry } from './RepositoryRegistry';
import { ProviderRegistry } from './ProviderRegistry';
import { UseCaseRegistry } from './UseCaseRegistry';

export class ApplicationBootstrap {
  private static isInitialized = false;

  public static initialize(): void {
    if (this.isInitialized) return;

    const repositories = RepositoryRegistry.getRepositories();
    const providers = ProviderRegistry.getProviders();

    // Wire Use Cases via Composition Root
    UseCaseRegistry.build(repositories, providers);

    this.isInitialized = true;
    console.log('[NEXDOOR COMPOSITION ROOT] Enterprise Dependency Graph Initialized cleanly.');
  }

  public static isReady(): boolean {
    return this.isInitialized;
  }
}
