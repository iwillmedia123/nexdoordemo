import type { CreateServiceDTO, UpdateServiceDTO } from '../dto/service.dto';

export function validateCreateService(dto: CreateServiceDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.code || dto.code.trim().length === 0) {
    errors.code = 'Service code is required.';
  } else if (!/^[A-Z0-9_-]+$/.test(dto.code)) {
    errors.code = 'Service code must be uppercase alphanumeric (e.g. SVC_DEEP_CLEAN).';
  }

  if (!dto.name || dto.name.trim().length === 0) {
    errors.name = 'Service name is required.';
  }

  if (dto.basePrice === undefined || dto.basePrice < 0) {
    errors.basePrice = 'Base price must be a non-negative number.';
  }

  if (dto.estimatedDurationMinutes === undefined || dto.estimatedDurationMinutes <= 0) {
    errors.estimatedDurationMinutes = 'Estimated duration must be greater than 0 minutes.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateUpdateService(dto: UpdateServiceDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.id) {
    errors.id = 'Service ID is required for update.';
  }

  if (dto.name !== undefined && dto.name.trim().length === 0) {
    errors.name = 'Service name cannot be empty.';
  }

  if (dto.basePrice !== undefined && dto.basePrice < 0) {
    errors.basePrice = 'Base price must be a non-negative number.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
