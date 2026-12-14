/**
 * @file ServiceAttribute.ts
 * @description ServiceAttribute Domain Entity (e.g. Home Size, Weight, Delivery Speed).
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface ServiceAttributeEntity extends BaseEntity {
  serviceId: string;
  code: string;
  name: string;
  description?: string;
  inputType: 'select' | 'radio' | 'number' | 'boolean';
  isRequired: boolean;
  displayOrder: number;
}
