import type { CategoryStatus } from '../types/category.types';

export interface CreateCategoryDTO {
  serviceId: string;
  code: string;
  name: string;
  description: string;
  displayOrder: number;
}

export interface UpdateCategoryDTO {
  id: string;
  serviceId?: string;
  name?: string;
  description?: string;
  displayOrder?: number;
  status?: CategoryStatus;
}
