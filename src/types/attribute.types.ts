export type AttributeType =
  | 'Text'
  | 'Textarea'
  | 'Number'
  | 'Checkbox'
  | 'Switch'
  | 'Radio'
  | 'Select'
  | 'MultiSelect'
  | 'Date'
  | 'Time'
  | 'FileUpload';

export type AttributeStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

export interface AttributeOption {
  id: string;
  label: string;
  value: string;
  priceModifier: number;
  isDefault?: boolean;
}

export interface ServiceAttribute {
  id: string;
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
  status: AttributeStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AttributeFilterOptions {
  search?: string;
  serviceId?: string | 'ALL';
  categoryId?: string | 'ALL';
  type?: AttributeType | 'ALL';
  status?: AttributeStatus | 'ALL';
  pageIndex?: number;
  pageSize?: number;
}
