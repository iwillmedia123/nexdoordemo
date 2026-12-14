import { AttributeRepository } from '../../repositories/AttributeRepository';
import type { CreateAttributeDTO, UpdateAttributeDTO } from '../../dto/attribute.dto';
import type { ServiceAttribute } from '../../types/attribute.types';
import { validateCreateAttribute, validateUpdateAttribute } from '../../validators/attribute.validator';

export class AttributeApplicationService {
  private repository: AttributeRepository;

  constructor() {
    this.repository = AttributeRepository.getInstance();
  }

  public async createAttribute(dto: CreateAttributeDTO): Promise<ServiceAttribute> {
    const validation = validateCreateAttribute(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.create(dto);
  }

  public async updateAttribute(dto: UpdateAttributeDTO): Promise<ServiceAttribute> {
    const validation = validateUpdateAttribute(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.update(dto);
  }

  public async archiveAttributes(ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    await this.repository.updateStatus(ids, 'ARCHIVED');
  }

  public async restoreAttributes(ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    await this.repository.updateStatus(ids, 'ACTIVE');
  }

  public async deleteAttribute(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
