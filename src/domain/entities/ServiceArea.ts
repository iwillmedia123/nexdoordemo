/**
 * @file ServiceArea.ts
 * @description ServiceArea Domain Entity (e.g. Kakkanad, Edappally, Vyttila).
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { GeoLocation } from '../value-objects/GeoLocation';

export interface ServiceAreaEntity extends BaseEntity {
  name: string;
  district: string;
  pincode: string;
  status: 'active' | 'coming_soon';
  description: string;
  landmarks: string[];
  estimatedArrival: string;
  coordinates?: GeoLocation;
}
