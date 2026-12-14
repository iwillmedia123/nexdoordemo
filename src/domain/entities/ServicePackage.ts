/**
 * @file ServicePackage.ts
 * @description ServicePackage Domain Entity (e.g. Standard, Premium Ultra, Complete Care).
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface ServicePackageEntity extends BaseEntity {
  serviceId: string;
  code: string;
  name: string;
  tagline: string;
  description: string;
  isRecommended: boolean;
  featureGroupIds: string[];
}
