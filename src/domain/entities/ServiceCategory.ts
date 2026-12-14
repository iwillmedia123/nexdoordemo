/**
 * @file ServiceCategory.ts
 * @description ServiceCategory Domain Entity (e.g. 1 BHK, 2 BHK, Hatchback, Wash & Iron).
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { Money } from '../value-objects/Money';

export interface ServiceCategoryEntity extends BaseEntity {
  serviceId: string;
  key: string;
  name: string;
  description: string;
  displayOrder: number;
  sqftRange?: string;
  startingPrice: Money;
}
