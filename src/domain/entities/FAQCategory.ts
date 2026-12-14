/**
 * @file FAQCategory.ts
 * @description FAQCategory Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface FAQCategoryEntity extends BaseEntity {
  code: string;
  name: string;
  displayOrder: number;
}
