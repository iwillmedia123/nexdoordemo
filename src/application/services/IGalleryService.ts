/**
 * @file IGalleryService.ts
 * @description Domain Service Contract for transformation gallery operations.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { GalleryImageDTO } from '../dto/gallery';

export interface IGalleryService {
  getGalleryTransformations(serviceId?: string): Promise<Result<GalleryImageDTO[]>>;
}
