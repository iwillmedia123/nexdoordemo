import type { PackageStatus, PackageFeature } from '../types/package.types';

export interface CreatePackageDTO {
  serviceId: string;
  categoryId?: string;
  code: string;
  name: string;
  description: string;
  basePrice: number;
  estimatedDurationMinutes: number;
  teamSize: number;
  displayOrder: number;
  features?: PackageFeature[];
}

export interface UpdatePackageDTO {
  id: string;
  serviceId?: string;
  categoryId?: string;
  name?: string;
  description?: string;
  basePrice?: number;
  estimatedDurationMinutes?: number;
  teamSize?: number;
  displayOrder?: number;
  features?: PackageFeature[];
  status?: PackageStatus;
}

export interface DuplicatePackageDTO {
  sourcePackageId: string;
  newCode: string;
  newName: string;
}
