export type PackageStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export interface PackageFeature {
  id: string;
  featureName: string;
  isIncluded: boolean;
}

export interface ServicePackage {
  id: string;
  serviceId: string;
  serviceName?: string;
  categoryId?: string;
  categoryName?: string;
  code: string;
  name: string;
  description: string;
  basePrice: number;
  estimatedDurationMinutes: number;
  teamSize: number;
  displayOrder: number;
  features: PackageFeature[];
  status: PackageStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PackageFilterOptions {
  search?: string;
  serviceId?: string | 'ALL';
  categoryId?: string | 'ALL';
  status?: PackageStatus | 'ALL';
  pageIndex?: number;
  pageSize?: number;
}
