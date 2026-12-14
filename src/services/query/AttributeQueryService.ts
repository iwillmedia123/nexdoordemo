import { AttributeRepository } from '../../repositories/AttributeRepository';
import type { ServiceAttribute, AttributeFilterOptions } from '../../types/attribute.types';

export class AttributeQueryService {
  private repository: AttributeRepository;

  constructor() {
    this.repository = AttributeRepository.getInstance();
  }

  public async getAttributes(options: AttributeFilterOptions = {}): Promise<{ data: ServiceAttribute[]; total: number }> {
    return this.repository.findAll(options);
  }

  public async getAttributeById(id: string): Promise<ServiceAttribute | null> {
    return this.repository.findById(id);
  }
}
