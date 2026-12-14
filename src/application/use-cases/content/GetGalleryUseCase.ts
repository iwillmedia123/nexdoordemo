/**
 * @file GetGalleryUseCase.ts
 * @description Application Use Case for fetching transformation gallery images.
 * @module application/use-cases/content
 */

import type { IGalleryService } from '../../services/IGalleryService';
import type { GalleryImageDTO } from '../../dto/gallery/GalleryImageDTO';
import { Result } from '../../../shared/core/Result';

export class GetGalleryUseCase {
  private readonly galleryService: IGalleryService;

  constructor(galleryService: IGalleryService) {
    this.galleryService = galleryService;
  }

  public async execute(serviceId?: string): Promise<Result<GalleryImageDTO[]>> {
    return this.galleryService.getGalleryTransformations(serviceId);
  }
}
