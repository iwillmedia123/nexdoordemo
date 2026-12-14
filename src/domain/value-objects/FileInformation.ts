/**
 * @file FileInformation.ts
 * @description Immutable FileInformation Value Object.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';

export class FileInformation {
  public readonly name: string;
  public readonly url: string;
  public readonly mimeType: string;
  public readonly sizeBytes: number;

  constructor(name: string, url: string, mimeType: string, sizeBytes: number) {
    if (!url || url.trim().length === 0) {
      throw new ValidationError('File URL cannot be empty.');
    }
    this.name = name.trim();
    this.url = url.trim();
    this.mimeType = mimeType.trim();
    this.sizeBytes = sizeBytes;
    Object.freeze(this);
  }
}
