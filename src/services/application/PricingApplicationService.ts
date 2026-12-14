import { PricingRepository } from '../../repositories/PricingRepository';
import type { CalculatePriceDTO, CreateCouponDTO } from '../../dto/pricing.dto';
import type { PricingCalculationResult, PricingSnapshot, Coupon } from '../../types/pricing.types';
import { PricingCalculator } from './PricingCalculator';
import { validateCalculatePriceInput, validateCreateCoupon } from '../../validators/pricing.validator';

export class PricingApplicationService {
  private repository: PricingRepository;

  constructor() {
    this.repository = PricingRepository.getInstance();
  }

  public async calculatePrice(dto: CalculatePriceDTO): Promise<{ result: PricingCalculationResult; snapshot: PricingSnapshot }> {
    const validation = validateCalculatePriceInput(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }

    let coupon: Coupon | null = null;
    if (dto.couponCode && dto.couponCode.trim().length > 0) {
      coupon = await this.repository.findCouponByCode(dto.couponCode);
    }

    const result = PricingCalculator.calculate(dto, coupon);

    const snapshot: PricingSnapshot = {
      id: `snap_${Date.now()}`,
      result,
      createdAt: new Date().toISOString(),
    };

    await this.repository.saveSnapshot(snapshot);

    return { result, snapshot };
  }

  public async createCoupon(dto: CreateCouponDTO): Promise<Coupon> {
    const validation = validateCreateCoupon(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.createCoupon(dto);
  }
}
