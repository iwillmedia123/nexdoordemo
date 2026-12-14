import type { AvailabilityCheckInput } from '../types/availability.types';

export interface CheckAvailabilityDTO extends AvailabilityCheckInput {}

export interface CreateBlockedDateDTO {
  date: string;
  reason: string;
  isFullDay: boolean;
}

export interface UpdateWorkingHoursDTO {
  id: string;
  startTime?: string;
  endTime?: string;
  isOpen?: boolean;
}
