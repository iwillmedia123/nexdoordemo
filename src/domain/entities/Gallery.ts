/**
 * @file Gallery.ts
 * @description Gallery Showcase Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface GalleryEntity extends BaseEntity {
  serviceId?: string;
  title: string;
  description?: string;
  imageIds: string[];
}
