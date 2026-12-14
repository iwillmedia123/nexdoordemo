/**
 * @file IMediaService.ts
 * @description Domain Service Contract for media file uploads and asset processing.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { MediaFileEntity } from '../../domain/entities/MediaFile';

export interface IMediaService {
  uploadMediaFile(fileBlob: Uint8Array | Blob, fileName: string, folder?: string): Promise<Result<MediaFileEntity>>;
  getMediaFile(fileId: string): Promise<Result<MediaFileEntity>>;
}
