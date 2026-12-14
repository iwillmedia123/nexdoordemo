/**
 * @file Feature.ts
 * @description Feature Domain Entity representing specific scope items (e.g. Floor Cleaning, Sink Sanitization).
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface FeatureEntity extends BaseEntity {
  groupId: string;
  title: string;
  description?: string;
  isIncluded: boolean;
  displayOrder: number;
}
