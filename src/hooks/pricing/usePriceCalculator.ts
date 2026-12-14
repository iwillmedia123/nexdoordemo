import { useState, useCallback } from 'react';
import type { CalculatePriceDTO } from '../../dto/pricing.dto';
import type { PricingCalculationResult, PricingSnapshot } from '../../types/pricing.types';
import { PricingApplicationService } from '../../services/application/PricingApplicationService';

const applicationService = new PricingApplicationService();

export function usePriceCalculator() {
  const [calculationResult, setCalculationResult] = useState<PricingCalculationResult | null>(null);
  const [latestSnapshot, setLatestSnapshot] = useState<PricingSnapshot | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [calcError, setCalcError] = useState<string | null>(null);

  const calculate = useCallback(async (input: CalculatePriceDTO) => {
    setIsCalculating(true);
    setCalcError(null);
    try {
      const res = await applicationService.calculatePrice(input);
      setCalculationResult(res.result);
      setLatestSnapshot(res.snapshot);
      return res.result;
    } catch (err: unknown) {
      setCalcError(err instanceof Error ? err.message : 'Calculation error');
      return null;
    } finally {
      setIsCalculating(false);
    }
  }, []);

  return {
    calculationResult,
    latestSnapshot,
    isCalculating,
    calcError,
    calculate,
  };
}
