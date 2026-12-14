import type { CheckAvailabilityDTO, CreateBlockedDateDTO } from '../dto/availability.dto';

export function validateCheckAvailabilityInput(dto: CheckAvailabilityDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.date || !/^\d{4}-\d{2}-\d{2}$/.test(dto.date)) {
    errors.date = 'Date is required in YYYY-MM-DD format.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCreateBlockedDate(dto: CreateBlockedDateDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.date || !/^\d{4}-\d{2}-\d{2}$/.test(dto.date)) {
    errors.date = 'Date is required in YYYY-MM-DD format.';
  }

  if (!dto.reason || dto.reason.trim().length === 0) {
    errors.reason = 'Reason for blocking date is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
