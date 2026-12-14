/**
 * @file FeatureGroup.ts
 * @description FeatureGroup Domain Entity (e.g. Kitchen, Bathroom, Living Room, Exterior).
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface FeatureGroupEntity extends BaseEntity {
  name: string;
  displayOrder: number;
  featureIds: string[];
}
