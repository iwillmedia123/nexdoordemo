import type { ServiceStatus } from '../types/service.types';

export interface CreateServiceDTO {
  code: string;
  name: string;
  description: string;
  basePrice: number;
  estimatedDurationMinutes: number;
  categoryId?: string;
}

export interface UpdateServiceDTO {
  id: string;
  name?: string;
  description?: string;
  basePrice?: number;
  estimatedDurationMinutes?: number;
  status?: ServiceStatus;
  categoryId?: string;
}
