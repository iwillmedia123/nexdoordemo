import type { BookingWizardState, BookingSnapshot } from '../../types/booking.types';
import type { PricingCalculationResult } from '../../types/pricing.types';

export class BookingSnapshotGenerator {
  public static generate(state: BookingWizardState, pricingResult: PricingCalculationResult): BookingSnapshot {
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const trackingId = `NEX-${Date.now().toString().slice(-4)}-${randomDigits}`;

    return {
      id: `ord_${Date.now()}`,
      trackingId,
      wizardState: { ...state, pricingResult },
      pricingResult,
      status: 'CONFIRMED',
      createdAt: new Date().toISOString(),
    };
  }
}
