import { GuestTrackingRepository } from '../../repositories/GuestTrackingRepository';
import type { GuestLookupInput, GuestTrackingDetails } from '../../types/guest-tracking.types';
import { validateGuestLookupInput } from '../../validators/guest-tracking.validator';

export class OrderLookupService {
  private repository: GuestTrackingRepository;

  constructor() {
    this.repository = GuestTrackingRepository.getInstance();
  }

  public async lookup(input: GuestLookupInput): Promise<GuestTrackingDetails | null> {
    const validation = validateGuestLookupInput(input);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.findByTrackingAndPhone(input);
  }
}
