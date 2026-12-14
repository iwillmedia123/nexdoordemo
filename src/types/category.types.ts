export type CategoryStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

export interface ServiceCategory {
  id: string;
  serviceId: string; // Foreign Key to Parent Service
  serviceName?: string;
  code: string;
  name: string;
  description: string;
  displayOrder: number;
  status: CategoryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryFilterOptions {
  search?: string;
  serviceId?: string | 'ALL';
  status?: CategoryStatus | 'ALL';
  pageIndex?: number;
  pageSize?: number;
}
