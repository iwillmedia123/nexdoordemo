/**
 * @file MockMapsProvider.ts
 * @description Mock Geocoding & Maps Provider simulating Google Maps API.
 * @module infrastructure/providers/mock
 */

import type { IMapsProvider, DistanceResult } from '../../../domain/providers/IMapsProvider';
import { GeoLocation } from '../../../domain/value-objects/GeoLocation';
import type { Address } from '../../../domain/value-objects/Address';

export class MockMapsProvider implements IMapsProvider {
  public async validateAddress(address: Address): Promise<boolean> {
    return address.pincode.length === 6;
  }

  public async geocode(_addressString: string): Promise<GeoLocation> {
    return new GeoLocation(9.9312, 76.2673);
  }

  public async reverseGeocode(_location: GeoLocation): Promise<string> {
    return 'Kakkanad, Kochi, Kerala 682030';
  }

  public async calculateDistance(_origin: GeoLocation, _destination: GeoLocation): Promise<DistanceResult> {
    return {
      distanceMeters: 5200,
      durationSeconds: 900,
      formattedDistance: '5.2 km (15 mins)'
    };
  }

  public async isWithinServiceArea(_location: GeoLocation, _serviceAreaPolygon: GeoLocation[]): Promise<boolean> {
    return true;
  }

  public async autocomplete(_input: string): Promise<string[]> {
    return ['Kakkanad, Kochi', 'Edappally, Kochi', 'Vyttila, Kochi', 'Aluva, Ernakulam'];
  }
}
