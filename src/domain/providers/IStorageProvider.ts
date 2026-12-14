/**
 * @file IStorageProvider.ts
 * @description Vendor-agnostic cloud storage provider interface (e.g. Supabase Storage, S3).
 * @module domain/providers
 */

import type { FileInformation } from '../value-objects/FileInformation';

export interface UploadOptions {
  folder?: string;
  isPublic?: boolean;
  contentType?: string;
}

export interface IStorageProvider {
  upload(fileBlob: Uint8Array | Blob, fileName: string, options?: UploadOptions): Promise<FileInformation>;
  download(filePath: string): Promise<Uint8Array>;
  delete(filePath: string): Promise<boolean>;
  move(sourcePath: string, destinationPath: string): Promise<boolean>;
  copy(sourcePath: string, destinationPath: string): Promise<boolean>;
  generatePublicUrl(filePath: string): string;
  generateSignedUrl(filePath: string, expiresInSeconds: number): Promise<string>;
  list(folderPath: string): Promise<FileInformation[]>;
}
