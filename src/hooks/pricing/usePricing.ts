import { useState, useCallback, useEffect } from 'react';
import type { Coupon, PricingSnapshot } from '../../types/pricing.types';
import type { CreateCouponDTO } from '../../dto/pricing.dto';
import { PricingQueryService } from '../../services/query/PricingQueryService';
import { PricingApplicationService } from '../../services/application/PricingApplicationService';

const queryService = new PricingQueryService();
const applicationService = new PricingApplicationService();

export function usePricing() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [snapshots, setSnapshots] = useState<PricingSnapshot[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPricingData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [cList, sList] = await Promise.all([queryService.getCoupons(), queryService.getSnapshots()]);
      setCoupons(cList);
      setSnapshots(sList);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load pricing engine data.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPricingData();
  }, [fetchPricingData]);

  const createCoupon = async (dto: CreateCouponDTO) => {
    await applicationService.createCoupon(dto);
    await fetchPricingData();
  };

  return {
    coupons,
    snapshots,
    isLoading,
    error,
    fetchPricingData,
    createCoupon,
  };
}
