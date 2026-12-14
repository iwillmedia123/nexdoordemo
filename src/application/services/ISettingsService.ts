/**
 * @file ISettingsService.ts
 * @description Domain Service Contract for dynamic application configuration.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { ApplicationSettingDTO } from '../dto/settings';

export interface ISettingsService {
  getSettingByKey(key: string): Promise<Result<ApplicationSettingDTO>>;
  getPublicSettings(): Promise<Result<ApplicationSettingDTO[]>>;
}
