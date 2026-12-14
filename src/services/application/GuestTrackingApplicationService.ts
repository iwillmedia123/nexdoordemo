import { OrderLookupService } from './OrderLookupService';
import type { LookupOrderDTO } from '../../dto/guest-tracking.dto';
import type { GuestTrackingDetails } from '../../types/guest-tracking.types';

export class GuestTrackingApplicationService {
  private lookupService: OrderLookupService;

  constructor() {
    this.lookupService = new OrderLookupService();
  }

  public async trackOrder(dto: LookupOrderDTO): Promise<GuestTrackingDetails | null> {
    return this.lookupService.lookup(dto);
  }
}
