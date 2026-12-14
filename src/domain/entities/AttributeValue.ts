/**
 * @file AttributeValue.ts
 * @description AttributeValue Domain Entity (e.g. "2 BHK", "5kg", "Express").
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { Money } from '../value-objects/Money';

export interface AttributeValueEntity extends BaseEntity {
  attributeId: string;
  code: string;
  label: string;
  priceModifier: Money;
  displayOrder: number;
  isDefault: boolean;
}
