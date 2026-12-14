/**
 * @file ISettingsRepository.ts
 * @description Abstract repository interface for ApplicationSetting entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { ApplicationSettingEntity } from '../entities/ApplicationSetting';

export interface ISettingsRepository extends IRepository<ApplicationSettingEntity> {
  findByKey(key: string): Promise<ApplicationSettingEntity | null>;
  findByGroup(group: string): Promise<ApplicationSettingEntity[]>;
  updateKey(key: string, value: string): Promise<boolean>;
}
