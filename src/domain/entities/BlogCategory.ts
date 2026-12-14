/**
 * @file BlogCategory.ts
 * @description BlogCategory Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { Slug } from '../value-objects/Slug';

export interface BlogCategoryEntity extends BaseEntity {
  slug: Slug;
  name: string;
  description?: string;
}
