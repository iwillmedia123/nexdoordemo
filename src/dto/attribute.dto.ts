import type { AttributeType, AttributeOption, AttributeStatus } from '../types/attribute.types';

export interface CreateAttributeDTO {
  serviceId?: string;
  categoryId?: string;
  code: string;
  name: string;
  type: AttributeType;
  required: boolean;
  defaultValue?: string | number | boolean;
  placeholder?: string;
  helpText?: string;
  displayOrder: number;
  priceModifier: number;
  options?: AttributeOption[];
}

export interface UpdateAttributeDTO {
  id: string;
  name?: string;
  type?: AttributeType;
  required?: boolean;
  defaultValue?: string | number | boolean;
  placeholder?: string;
  helpText?: string;
  displayOrder?: number;
  priceModifier?: number;
  options?: AttributeOption[];
  status?: AttributeStatus;
}
