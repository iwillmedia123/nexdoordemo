import type { BookingWizardState } from '../../types/booking.types';
import type { PricingCalculationResult } from '../../types/pricing.types';
import { PricingCalculator } from './PricingCalculator';
import { CouponValidator } from './CouponValidator';
import { PricingRepository } from '../../repositories/PricingRepository';

export class BookingWorkflowService {
  private pricingRepo: PricingRepository;

  constructor() {
    this.pricingRepo = PricingRepository.getInstance();
  }

  public async calculateWizardPrice(state: BookingWizardState): Promise<PricingCalculationResult> {
    const attributeModifiers = Object.values(state.selectedAttributes);
    let coupon = null;

    if (state.couponCode) {
      coupon = await this.pricingRepo.findCouponByCode(state.couponCode);
      if (coupon) {
        const check = CouponValidator.validate(coupon, state.packageBasePrice);
        if (!check.isValid) {
          coupon = null;
        }
      }
    }

    return PricingCalculator.calculate(
      {
        packageBasePrice: state.packageBasePrice,
        attributeModifiers,
        addonPrices: [],
        couponCode: state.couponCode,
        taxRatePercent: 18,
        depositPercent: 20,
      },
      coupon
    );
  }
}
