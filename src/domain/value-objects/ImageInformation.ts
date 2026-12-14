/**
 * @file ImageInformation.ts
 * @description Immutable ImageInformation Value Object.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';

export class ImageInformation {
  public readonly url: string;
  public readonly altText: string;
  public readonly width?: number;
  public readonly height?: number;

  constructor(url: string, altText = '', width?: number, height?: number) {
    if (!url || url.trim().length === 0) {
      throw new ValidationError('Image URL is required.');
    }
    this.url = url.trim();
    this.altText = altText.trim();
    this.width = width;
    this.height = height;
    Object.freeze(this);
  }
}
