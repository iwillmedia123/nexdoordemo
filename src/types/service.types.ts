export type ServiceStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

export interface Service {
  id: string;
  code: string;
  name: string;
  description: string;
  basePrice: number;
  estimatedDurationMinutes: number;
  status: ServiceStatus;
  categoryId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceFilterOptions {
  search?: string;
  status?: ServiceStatus | 'ALL';
  pageIndex?: number;
  pageSize?: number;
}
