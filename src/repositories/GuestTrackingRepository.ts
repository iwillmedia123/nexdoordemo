import type { GuestTrackingDetails, GuestLookupInput } from '../types/guest-tracking.types';
import { INITIAL_MOCK_GUEST_TRACKING_ORDERS } from '../constants/guest-tracking.constants';

export class GuestTrackingRepository {
  private static instance: GuestTrackingRepository;
  private orders: GuestTrackingDetails[] = [...INITIAL_MOCK_GUEST_TRACKING_ORDERS];

  public static getInstance(): GuestTrackingRepository {
    if (!GuestTrackingRepository.instance) {
      GuestTrackingRepository.instance = new GuestTrackingRepository();
    }
    return GuestTrackingRepository.instance;
  }

  public async findByTrackingAndPhone(input: GuestLookupInput): Promise<GuestTrackingDetails | null> {
    const cleanTracking = input.trackingId.trim().toUpperCase();
    const cleanPhone = input.phoneNumber.replace(/\s+/g, '');

    const found = this.orders.find(
      (o) =>
        o.trackingId.toUpperCase() === cleanTracking &&
        o.phoneNumber.replace(/\s+/g, '') === cleanPhone
    );

    return found || null;
  }
}
