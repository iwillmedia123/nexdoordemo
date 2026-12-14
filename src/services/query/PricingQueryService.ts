import { PricingRepository } from '../../repositories/PricingRepository';
import type { Coupon, PricingSnapshot } from '../../types/pricing.types';

export class PricingQueryService {
  private repository: PricingRepository;

  constructor() {
    this.repository = PricingRepository.getInstance();
  }

  public async getCoupons(): Promise<Coupon[]> {
    return this.repository.findAllCoupons();
  }

  public async getSnapshots(): Promise<PricingSnapshot[]> {
    return this.repository.findAllSnapshots();
  }
}
