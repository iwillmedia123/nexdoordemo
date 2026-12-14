import { ServiceRepository } from '../../repositories/ServiceRepository';
import type { Service, ServiceFilterOptions } from '../../types/service.types';

export class ServiceQueryService {
  private repository: ServiceRepository;

  constructor() {
    this.repository = ServiceRepository.getInstance();
  }

  public async getServices(options: ServiceFilterOptions = {}): Promise<{ data: Service[]; total: number }> {
    return this.repository.findAll(options);
  }

  public async getServiceById(id: string): Promise<Service | null> {
    return this.repository.findById(id);
  }
}
