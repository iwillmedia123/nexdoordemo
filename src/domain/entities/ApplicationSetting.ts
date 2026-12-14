/**
 * @file ApplicationSetting.ts
 * @description ApplicationSetting Domain Entity for dynamic system configuration.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface ApplicationSettingEntity extends BaseEntity {
  key: string;
  value: string;
  group: string;
  description?: string;
  isPublic: boolean;
}
