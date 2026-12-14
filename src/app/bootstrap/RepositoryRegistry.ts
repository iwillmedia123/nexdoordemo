/**
 * @file RepositoryRegistry.ts
 * @description Composition root repository registry abstraction.
 * @module app/bootstrap
 */

import { RepositoryRegistry as InfraRepoRegistry, type RepositoryContainer } from '../../infrastructure/di/RepositoryRegistry';

export class RepositoryRegistry {
  public static getRepositories(): RepositoryContainer {
    return InfraRepoRegistry.getRepositories();
  }

  public static registerRepositories(overrides: Partial<RepositoryContainer>): void {
    InfraRepoRegistry.registerRepositories(overrides);
  }
}
