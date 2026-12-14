import { OrderLookupService } from '../application/OrderLookupService';
import type { GuestLookupInput, GuestTrackingDetails } from '../../types/guest-tracking.types';

export class GuestTrackingQueryService {
  private lookupService: OrderLookupService;

  constructor() {
    this.lookupService = new OrderLookupService();
  }

  public async getOrderDetails(input: GuestLookupInput): Promise<GuestTrackingDetails | null> {
    return this.lookupService.lookup(input);
  }
}
