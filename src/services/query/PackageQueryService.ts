import { PackageRepository } from '../../repositories/PackageRepository';
import type { ServicePackage, PackageFilterOptions } from '../../types/package.types';

export class PackageQueryService {
  private repository: PackageRepository;

  constructor() {
    this.repository = PackageRepository.getInstance();
  }

  public async getPackages(options: PackageFilterOptions = {}): Promise<{ data: ServicePackage[]; total: number }> {
    return this.repository.findAll(options);
  }

  public async getPackageById(id: string): Promise<ServicePackage | null> {
    return this.repository.findById(id);
  }
}
