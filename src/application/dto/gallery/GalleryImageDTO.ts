/**
 * @file GalleryImageDTO.ts
 * @description Gallery Image Transformation DTO.
 * @module application/dto/gallery
 */

export interface GalleryImageDTO {
  readonly id: string;
  readonly label: string;
  readonly beforeImageUrl: string;
  readonly afterImageUrl: string;
  readonly locationTag?: string;
}
