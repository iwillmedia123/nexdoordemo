import type { CreateCategoryDTO, UpdateCategoryDTO } from '../dto/category.dto';

export function validateCreateCategory(dto: CreateCategoryDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.serviceId || dto.serviceId.trim().length === 0) {
    errors.serviceId = 'Parent service assignment is required.';
  }

  if (!dto.code || dto.code.trim().length === 0) {
    errors.code = 'Category code is required.';
  } else if (!/^[A-Z0-9_-]+$/.test(dto.code)) {
    errors.code = 'Category code must be uppercase alphanumeric (e.g. CAT_KITCHEN_DEEP).';
  }

  if (!dto.name || dto.name.trim().length === 0) {
    errors.name = 'Category name is required.';
  }

  if (dto.displayOrder === undefined || isNaN(dto.displayOrder) || dto.displayOrder < 0) {
    errors.displayOrder = 'Display order must be a non-negative number.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateUpdateCategory(dto: UpdateCategoryDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.id) {
    errors.id = 'Category ID is required for update.';
  }

  if (dto.name !== undefined && dto.name.trim().length === 0) {
    errors.name = 'Category name cannot be empty.';
  }

  if (dto.displayOrder !== undefined && (isNaN(dto.displayOrder) || dto.displayOrder < 0)) {
    errors.displayOrder = 'Display order must be a non-negative number.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
