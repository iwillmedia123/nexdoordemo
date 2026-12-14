/**
 * @file Service.ts
 * @description Root Service Domain Entity (e.g. House Cleaning, Car Wash, Laundry).
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { Money } from '../value-objects/Money';

export interface ServiceEntity extends BaseEntity {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  iconName: string;
  bannerImage: string;
  startingPrice: Money;
  estimatedDuration: string;
  isPopular: boolean;
  categoryIds: string[];
  attributeIds: string[];
  packageIds: string[];
}
