import { PackageRepository } from '../../repositories/PackageRepository';
import type { CreatePackageDTO, UpdatePackageDTO, DuplicatePackageDTO } from '../../dto/package.dto';
import type { ServicePackage } from '../../types/package.types';
import { validateCreatePackage, validateUpdatePackage } from '../../validators/package.validator';

export class PackageApplicationService {
  private repository: PackageRepository;

  constructor() {
    this.repository = PackageRepository.getInstance();
  }

  public async createPackage(dto: CreatePackageDTO): Promise<ServicePackage> {
    const validation = validateCreatePackage(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.create(dto);
  }

  public async updatePackage(dto: UpdatePackageDTO): Promise<ServicePackage> {
    const validation = validateUpdatePackage(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.update(dto);
  }

  public async duplicatePackage(dto: DuplicatePackageDTO): Promise<ServicePackage> {
    return this.repository.duplicate(dto);
  }

  public async archivePackages(ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    await this.repository.updateStatus(ids, 'ARCHIVED');
  }

  public async restorePackages(ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    await this.repository.updateStatus(ids, 'PUBLISHED');
  }

  public async deletePackage(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
