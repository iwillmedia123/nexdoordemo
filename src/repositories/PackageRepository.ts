import type { ServicePackage, PackageFilterOptions, PackageStatus } from '../types/package.types';
import type { CreatePackageDTO, UpdatePackageDTO, DuplicatePackageDTO } from '../dto/package.dto';
import { INITIAL_MOCK_PACKAGES } from '../constants/package.constants';

export class PackageRepository {
  private static instance: PackageRepository;
  private packages: ServicePackage[] = [...INITIAL_MOCK_PACKAGES];

  public static getInstance(): PackageRepository {
    if (!PackageRepository.instance) {
      PackageRepository.instance = new PackageRepository();
    }
    return PackageRepository.instance;
  }

  public async findAll(options: PackageFilterOptions = {}): Promise<{ data: ServicePackage[]; total: number }> {
    let result = [...this.packages];

    if (options.search && options.search.trim().length > 0) {
      const query = options.search.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.code.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    if (options.serviceId && options.serviceId !== 'ALL') {
      result = result.filter((p) => p.serviceId === options.serviceId);
    }

    if (options.status && options.status !== 'ALL') {
      result = result.filter((p) => p.status === options.status);
    }

    result.sort((a, b) => a.displayOrder - b.displayOrder);

    const total = result.length;

    if (options.pageIndex !== undefined && options.pageSize !== undefined) {
      const start = options.pageIndex * options.pageSize;
      result = result.slice(start, start + options.pageSize);
    }

    return { data: result, total };
  }

  public async findById(id: string): Promise<ServicePackage | null> {
    const pkg = this.packages.find((p) => p.id === id);
    return pkg || null;
  }

  public async create(dto: CreatePackageDTO): Promise<ServicePackage> {
    const newPackage: ServicePackage = {
      id: `pkg_${Date.now()}`,
      serviceId: dto.serviceId,
      categoryId: dto.categoryId,
      code: dto.code.toUpperCase().trim(),
      name: dto.name.trim(),
      description: dto.description.trim(),
      basePrice: dto.basePrice,
      estimatedDurationMinutes: dto.estimatedDurationMinutes,
      teamSize: dto.teamSize,
      displayOrder: dto.displayOrder,
      features: dto.features || [],
      status: 'PUBLISHED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.packages.unshift(newPackage);
    return newPackage;
  }

  public async update(dto: UpdatePackageDTO): Promise<ServicePackage> {
    const idx = this.packages.findIndex((p) => p.id === dto.id);
    if (idx === -1) {
      throw new Error(`Package with ID ${dto.id} not found.`);
    }

    const existing = this.packages[idx];
    const updated: ServicePackage = {
      ...existing,
      name: dto.name !== undefined ? dto.name.trim() : existing.name,
      description: dto.description !== undefined ? dto.description.trim() : existing.description,
      basePrice: dto.basePrice !== undefined ? dto.basePrice : existing.basePrice,
      estimatedDurationMinutes:
        dto.estimatedDurationMinutes !== undefined
          ? dto.estimatedDurationMinutes
          : existing.estimatedDurationMinutes,
      teamSize: dto.teamSize !== undefined ? dto.teamSize : existing.teamSize,
      displayOrder: dto.displayOrder !== undefined ? dto.displayOrder : existing.displayOrder,
      status: dto.status !== undefined ? dto.status : existing.status,
      features: dto.features !== undefined ? dto.features : existing.features,
      updatedAt: new Date().toISOString(),
    };

    this.packages[idx] = updated;
    return updated;
  }

  public async duplicate(dto: DuplicatePackageDTO): Promise<ServicePackage> {
    const source = await this.findById(dto.sourcePackageId);
    if (!source) {
      throw new Error(`Source package ${dto.sourcePackageId} not found.`);
    }

    const duplicated: ServicePackage = {
      ...source,
      id: `pkg_${Date.now()}`,
      code: dto.newCode.toUpperCase().trim(),
      name: dto.newName.trim(),
      status: 'DRAFT',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.packages.unshift(duplicated);
    return duplicated;
  }

  public async updateStatus(ids: string[], status: PackageStatus): Promise<void> {
    this.packages = this.packages.map((p) => {
      if (ids.includes(p.id)) {
        return { ...p, status, updatedAt: new Date().toISOString() };
      }
      return p;
    });
  }

  public async delete(id: string): Promise<void> {
    this.packages = this.packages.filter((p) => p.id !== id);
  }
}
