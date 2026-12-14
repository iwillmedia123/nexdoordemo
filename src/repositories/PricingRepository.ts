import type { Coupon, PricingSnapshot } from '../types/pricing.types';
import type { CreateCouponDTO } from '../dto/pricing.dto';
import { INITIAL_MOCK_COUPONS } from '../constants/pricing.constants';

export class PricingRepository {
  private static instance: PricingRepository;
  private coupons: Coupon[] = [...INITIAL_MOCK_COUPONS];
  private snapshots: PricingSnapshot[] = [];

  public static getInstance(): PricingRepository {
    if (!PricingRepository.instance) {
      PricingRepository.instance = new PricingRepository();
    }
    return PricingRepository.instance;
  }

  public async findAllCoupons(): Promise<Coupon[]> {
    return [...this.coupons];
  }

  public async findCouponByCode(code: string): Promise<Coupon | null> {
    const coupon = this.coupons.find((c) => c.code.toUpperCase() === code.toUpperCase().trim());
    return coupon || null;
  }

  public async createCoupon(dto: CreateCouponDTO): Promise<Coupon> {
    const newCoupon: Coupon = {
      id: `coup_${Date.now()}`,
      code: dto.code.toUpperCase().trim(),
      discountType: dto.discountType,
      discountValue: dto.discountValue,
      minBookingValue: dto.minBookingValue,
      maxDiscountAmount: dto.maxDiscountAmount,
      status: 'ACTIVE',
      validFrom: dto.validFrom,
      validUntil: dto.validUntil,
    };

    this.coupons.unshift(newCoupon);
    return newCoupon;
  }

  public async saveSnapshot(snapshot: PricingSnapshot): Promise<PricingSnapshot> {
    this.snapshots.unshift(snapshot);
    return snapshot;
  }

  public async findAllSnapshots(): Promise<PricingSnapshot[]> {
    return [...this.snapshots];
  }
}
