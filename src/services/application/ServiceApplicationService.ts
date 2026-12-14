import { ServiceRepository } from '../../repositories/ServiceRepository';
import type { CreateServiceDTO, UpdateServiceDTO } from '../../dto/service.dto';
import type { Service } from '../../types/service.types';
import { validateCreateService, validateUpdateService } from '../../validators/service.validator';

export class ServiceApplicationService {
  private repository: ServiceRepository;

  constructor() {
    this.repository = ServiceRepository.getInstance();
  }

  public async createService(dto: CreateServiceDTO): Promise<Service> {
    const validation = validateCreateService(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.create(dto);
  }

  public async updateService(dto: UpdateServiceDTO): Promise<Service> {
    const validation = validateUpdateService(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.update(dto);
  }

  public async archiveServices(ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    await this.repository.updateStatus(ids, 'ARCHIVED');
  }

  public async restoreServices(ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    await this.repository.updateStatus(ids, 'ACTIVE');
  }

  public async deleteService(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
