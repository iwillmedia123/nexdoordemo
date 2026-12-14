/**
 * @file MockStorageProvider.ts
 * @description Mock Cloud Storage Provider simulating Supabase Storage.
 * @module infrastructure/providers/mock
 */

import type { IStorageProvider, UploadOptions } from '../../../domain/providers/IStorageProvider';
import { FileInformation } from '../../../domain/value-objects/FileInformation';

export class MockStorageProvider implements IStorageProvider {
  public async upload(fileBlob: Uint8Array | Blob, fileName: string, options?: UploadOptions): Promise<FileInformation> {
    const size = fileBlob instanceof Uint8Array ? fileBlob.length : fileBlob.size;
    const url = `https://mock-storage.nexdoor.in/${options?.folder || 'public'}/${fileName}`;
    return new FileInformation(fileName, url, options?.contentType || 'image/jpeg', size);
  }

  public async download(_filePath: string): Promise<Uint8Array> {
    return new Uint8Array([1, 2, 3, 4]);
  }

  public async delete(_filePath: string): Promise<boolean> {
    return true;
  }

  public async move(_sourcePath: string, _destinationPath: string): Promise<boolean> {
    return true;
  }

  public async copy(_sourcePath: string, _destinationPath: string): Promise<boolean> {
    return true;
  }

  public generatePublicUrl(filePath: string): string {
    return `https://mock-storage.nexdoor.in/public/${filePath}`;
  }

  public async generateSignedUrl(filePath: string, expiresInSeconds: number): Promise<string> {
    return `https://mock-storage.nexdoor.in/signed/${filePath}?expires=${Date.now() + expiresInSeconds * 1000}`;
  }

  public async list(_folderPath: string): Promise<FileInformation[]> {
    return [];
  }
}
