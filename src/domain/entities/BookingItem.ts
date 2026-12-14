/**
 * @file BookingItem.ts
 * @description Generic BookingItem Entity referencing selected attribute values without hardcoded service fields.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { Money } from '../value-objects/Money';

export interface SelectedAttributeValueRef {
  attributeId: string;
  attributeCode: string;
  valueId: string;
  valueCode: string;
  label: string;
  priceModifier: Money;
}

export interface BookingItemEntity extends BaseEntity {
  bookingId: string;
  serviceId: string;
  packageId?: string;
  selectedAttributeValues: SelectedAttributeValueRef[];
  basePrice: Money;
  subtotalPrice: Money;
}
