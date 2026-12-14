/**
 * @file FAQ.ts
 * @description FAQ Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface FAQEntity extends BaseEntity {
  categoryId: string;
  question: string;
  answer: string;
  displayOrder: number;
}
