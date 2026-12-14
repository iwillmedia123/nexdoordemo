/**
 * @file GeoLocation.ts
 * @description Immutable GeoLocation Value Object representing GPS coordinates.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';

export class GeoLocation {
  public readonly latitude: number;
  public readonly longitude: number;

  constructor(latitude: number, longitude: number) {
    if (latitude < -90 || latitude > 90) {
      throw new ValidationError('Latitude must be between -90 and 90 degrees.');
    }
    if (longitude < -180 || longitude > 180) {
      throw new ValidationError('Longitude must be between -180 and 180 degrees.');
    }
    this.latitude = latitude;
    this.longitude = longitude;
    Object.freeze(this);
  }

  public toFormattedString(): string {
    return `${this.latitude.toFixed(6)}, ${this.longitude.toFixed(6)}`;
  }
}
