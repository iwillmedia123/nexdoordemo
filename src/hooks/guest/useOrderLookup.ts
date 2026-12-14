import { useState, useCallback } from 'react';
import type { GuestLookupInput, GuestTrackingDetails } from '../../types/guest-tracking.types';
import { GuestTrackingQueryService } from '../../services/query/GuestTrackingQueryService';

const queryService = new GuestTrackingQueryService();

export function useOrderLookup() {
  const [trackingDetails, setTrackingDetails] = useState<GuestTrackingDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const lookupOrder = useCallback(async (input: GuestLookupInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const details = await queryService.getOrderDetails(input);
      if (!details) {
        setError('No active booking order found matching the provided Tracking ID and registered phone number.');
        setTrackingDetails(null);
      } else {
        setTrackingDetails(details);
      }
      return details;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Lookup failed.');
      setTrackingDetails(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetLookup = useCallback(() => {
    setTrackingDetails(null);
    setError(null);
  }, []);

  return {
    trackingDetails,
    isLoading,
    error,
    lookupOrder,
    resetLookup,
  };
}
