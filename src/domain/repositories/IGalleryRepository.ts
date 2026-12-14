/**
 * @file IGalleryRepository.ts
 * @description Abstract repository interface for Gallery entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { GalleryEntity } from '../entities/Gallery';
import type { GalleryImageEntity } from '../entities/GalleryImage';

export interface IGalleryRepository extends IRepository<GalleryEntity> {
  findByServiceId(serviceId: string): Promise<GalleryEntity | null>;
  findImagesByGalleryId(galleryId: string): Promise<GalleryImageEntity[]>;
  findAllImages(): Promise<GalleryImageEntity[]>;
  createImage(image: GalleryImageEntity): Promise<GalleryImageEntity>;
}
