/**
 * @file GalleryImage.ts
 * @description GalleryImage Domain Entity (supports before/after transformations).
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { ImageInformation } from '../value-objects/ImageInformation';

export interface GalleryImageEntity extends BaseEntity {
  galleryId: string;
  beforeImage: ImageInformation;
  afterImage: ImageInformation;
  label: string;
  locationTag?: string;
}
