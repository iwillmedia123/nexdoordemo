/**
 * @file GalleryMapper.ts
 * @description Dedicated Mapper for Gallery entities and DTOs.
 * @module application/mappers
 */

import type { GalleryImageEntity } from '../../domain/entities/GalleryImage';
import type { GalleryImageDTO } from '../dto/gallery';

export class GalleryMapper {
  public static toDTO(entity: GalleryImageEntity): GalleryImageDTO {
    return {
      id: entity.id,
      label: entity.label,
      beforeImageUrl: entity.beforeImage.url,
      afterImageUrl: entity.afterImage.url,
      locationTag: entity.locationTag
    };
  }
}
