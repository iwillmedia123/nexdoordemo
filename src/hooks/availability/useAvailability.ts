import { useState, useCallback, useEffect } from 'react';
import type { WorkingHours, BlockedDate, SlotCapacity } from '../../types/availability.types';
import type { CreateBlockedDateDTO, UpdateWorkingHoursDTO } from '../../dto/availability.dto';
import { AvailabilityQueryService } from '../../services/query/AvailabilityQueryService';
import { AvailabilityApplicationService } from '../../services/application/AvailabilityApplicationService';

const queryService = new AvailabilityQueryService();
const applicationService = new AvailabilityApplicationService();

export function useAvailability() {
  const [workingHours, setWorkingHours] = useState<WorkingHours[]>([]);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  const [slotCapacity, setSlotCapacity] = useState<SlotCapacity | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAvailabilityData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [wh, bd, cap] = await Promise.all([
        queryService.getWorkingHours(),
        queryService.getBlockedDates(),
        queryService.getSlotCapacity(),
      ]);
      setWorkingHours(wh);
      setBlockedDates(bd);
      setSlotCapacity(cap);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load availability engine.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAvailabilityData();
  }, [fetchAvailabilityData]);

  const createBlockedDate = async (dto: CreateBlockedDateDTO) => {
    await applicationService.createBlockedDate(dto);
    await fetchAvailabilityData();
  };

  const updateWorkingHours = async (dto: UpdateWorkingHoursDTO) => {
    await applicationService.updateWorkingHours(dto);
    await fetchAvailabilityData();
  };

  const deleteBlockedDate = async (id: string) => {
    await applicationService.deleteBlockedDate(id);
    await fetchAvailabilityData();
  };

  return {
    workingHours,
    blockedDates,
    slotCapacity,
    isLoading,
    error,
    fetchAvailabilityData,
    createBlockedDate,
    updateWorkingHours,
    deleteBlockedDate,
  };
}
