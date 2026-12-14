import type { CreatePackageDTO, UpdatePackageDTO } from '../dto/package.dto';

export function validateCreatePackage(dto: CreatePackageDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.serviceId || dto.serviceId.trim().length === 0) {
    errors.serviceId = 'Parent service assignment is required.';
  }

  if (!dto.code || dto.code.trim().length === 0) {
    errors.code = 'Package code is required.';
  } else if (!/^[A-Z0-9_-]+$/.test(dto.code)) {
    errors.code = 'Package code must be uppercase alphanumeric (e.g. PKG_DEEP_PREMIUM).';
  }

  if (!dto.name || dto.name.trim().length === 0) {
    errors.name = 'Package name is required.';
  }

  if (dto.basePrice === undefined || isNaN(dto.basePrice) || dto.basePrice < 0) {
    errors.basePrice = 'Base price must be a non-negative number.';
  }

  if (dto.estimatedDurationMinutes === undefined || dto.estimatedDurationMinutes <= 0) {
    errors.estimatedDurationMinutes = 'Estimated duration must be greater than 0.';
  }

  if (dto.teamSize === undefined || dto.teamSize <= 0) {
    errors.teamSize = 'Team size must be at least 1 person.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateUpdatePackage(dto: UpdatePackageDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.id) {
    errors.id = 'Package ID is required for update.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
