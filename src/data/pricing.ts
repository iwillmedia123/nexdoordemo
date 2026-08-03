import type {
  LaundryPackageKey,
  LaundrySpeedKey,
  LaundryQualityKey,
  HouseCategoryKey,
  VehicleCategoryKey
} from '../types';
import { HOUSE_CATEGORIES, VEHICLE_CATEGORIES, LAUNDRY_WEIGHT_TIERS } from './categories';

export const REFUNDABLE_DEPOSIT_NOTICE =
  "The booking amount is fully refundable or adjustable against your final invoice after successful service completion.";

export const DEMO_BOOKING_DEPOSIT = 299; // Demo token deposit amount

export function calculateLaundryPrice(
  weightKg: number,
  pkg: LaundryPackageKey,
  speed: LaundrySpeedKey,
  quality: LaundryQualityKey
): {
  subtotal: number;
  pickupFee: number;
  speedExtra: number;
  qualityExtra: number;
  total: number;
  isPickupFree: boolean;
} {
  // Find applicable rate bracket
  const tier =
    LAUNDRY_WEIGHT_TIERS.find((t) => weightKg <= t.weightKg) ||
    LAUNDRY_WEIGHT_TIERS[LAUNDRY_WEIGHT_TIERS.length - 1];

  let baseRate = tier.basePricePerKg;

  // Package multiplier
  let pkgMultiplier = 1.0;
  switch (pkg) {
    case 'laundry-only':
      pkgMultiplier = 1.0;
      break;
    case 'wash-iron':
      pkgMultiplier = 1.35;
      break;
    case 'iron-only':
      pkgMultiplier = 0.7;
      break;
    case 'dry-cleaning':
      pkgMultiplier = 2.1;
      break;
  }

  let subtotal = Math.round(weightKg * baseRate * pkgMultiplier);

  // Quality extra
  const qualityExtra = quality === 'premium' ? Math.round(weightKg * 35) : 0;

  // Speed extra
  const speedExtra = speed === 'express' ? 199 : 0;

  // Pickup fee rule: < 2kg applies ₹80 pickup charge, >= 2kg is FREE
  const isPickupFree = weightKg >= 2;
  const pickupFee = isPickupFree ? 0 : 80;

  const total = subtotal + qualityExtra + speedExtra + pickupFee;

  return {
    subtotal,
    pickupFee,
    speedExtra,
    qualityExtra,
    total,
    isPickupFree
  };
}

export function getHouseCleaningPrice(
  categoryKey: HouseCategoryKey,
  planType: 'standard' | 'premium'
): { priceDisplay: string; priceNumeric: number | null } {
  const cat = HOUSE_CATEGORIES.find((c) => c.id === categoryKey);
  if (!cat) return { priceDisplay: 'N/A', priceNumeric: null };
  const plan = planType === 'premium' ? cat.premium : cat.standard;
  return {
    priceDisplay: plan.priceDisplay,
    priceNumeric: plan.priceNumeric
  };
}

export function getCarWashPrice(
  vehicleKey: VehicleCategoryKey,
  packageId: 'basic' | 'premium' | 'interior' | 'complete'
): { price: number; name: string } {
  const veh = VEHICLE_CATEGORIES.find((v) => v.id === vehicleKey);
  if (!veh) return { price: 0, name: 'Unknown' };
  const pkg = veh.packages[packageId];
  return { price: pkg.price, name: pkg.name };
}
