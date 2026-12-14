import type { CreateAttributeDTO, UpdateAttributeDTO } from '../dto/attribute.dto';

export function validateCreateAttribute(dto: CreateAttributeDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.code || dto.code.trim().length === 0) {
    errors.code = 'Attribute code is required.';
  } else if (!/^[A-Z0-9_-]+$/.test(dto.code)) {
    errors.code = 'Attribute code must be uppercase alphanumeric (e.g. ATTR_BEDROOM_COUNT).';
  }

  if (!dto.name || dto.name.trim().length === 0) {
    errors.name = 'Attribute name is required.';
  }

  if (!dto.type) {
    errors.type = 'Attribute control type is required.';
  }

  if (dto.displayOrder === undefined || isNaN(dto.displayOrder) || dto.displayOrder < 0) {
    errors.displayOrder = 'Display order must be a non-negative number.';
  }

  if (dto.priceModifier === undefined || isNaN(dto.priceModifier)) {
    errors.priceModifier = 'Price modifier must be a valid number.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateUpdateAttribute(dto: UpdateAttributeDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.id) {
    errors.id = 'Attribute ID is required for update.';
  }

  if (dto.name !== undefined && dto.name.trim().length === 0) {
    errors.name = 'Attribute name cannot be empty.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
