/**
 * @file IMapsProvider.ts
 * @description Vendor-agnostic maps & geocoding provider interface (e.g. Google Maps, MapmyIndia).
 * @module domain/providers
 */

import type { GeoLocation } from '../value-objects/GeoLocation';
import type { Address } from '../value-objects/Address';

export interface DistanceResult {
  distanceMeters: number;
  durationSeconds: number;
  formattedDistance: string;
}

export interface IMapsProvider {
  validateAddress(address: Address): Promise<boolean>;
  geocode(addressString: string): Promise<GeoLocation>;
  reverseGeocode(location: GeoLocation): Promise<string>;
  calculateDistance(origin: GeoLocation, destination: GeoLocation): Promise<DistanceResult>;
  isWithinServiceArea(location: GeoLocation, serviceAreaPolygon: GeoLocation[]): Promise<boolean>;
  autocomplete(input: string): Promise<string[]>;
}
