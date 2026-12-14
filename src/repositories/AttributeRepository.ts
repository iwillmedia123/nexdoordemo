import type { ServiceAttribute, AttributeFilterOptions, AttributeStatus } from '../types/attribute.types';
import type { CreateAttributeDTO, UpdateAttributeDTO } from '../dto/attribute.dto';
import { INITIAL_MOCK_ATTRIBUTES } from '../constants/attribute.constants';

export class AttributeRepository {
  private static instance: AttributeRepository;
  private attributes: ServiceAttribute[] = [...INITIAL_MOCK_ATTRIBUTES];

  public static getInstance(): AttributeRepository {
    if (!AttributeRepository.instance) {
      AttributeRepository.instance = new AttributeRepository();
    }
    return AttributeRepository.instance;
  }

  public async findAll(options: AttributeFilterOptions = {}): Promise<{ data: ServiceAttribute[]; total: number }> {
    let result = [...this.attributes];

    if (options.search && options.search.trim().length > 0) {
      const query = options.search.toLowerCase().trim();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(query) ||
          a.code.toLowerCase().includes(query) ||
          (a.helpText && a.helpText.toLowerCase().includes(query))
      );
    }

    if (options.serviceId && options.serviceId !== 'ALL') {
      result = result.filter((a) => a.serviceId === options.serviceId);
    }

    if (options.type && options.type !== 'ALL') {
      result = result.filter((a) => a.type === options.type);
    }

    if (options.status && options.status !== 'ALL') {
      result = result.filter((a) => a.status === options.status);
    }

    result.sort((a, b) => a.displayOrder - b.displayOrder);

    const total = result.length;

    if (options.pageIndex !== undefined && options.pageSize !== undefined) {
      const start = options.pageIndex * options.pageSize;
      result = result.slice(start, start + options.pageSize);
    }

    return { data: result, total };
  }

  public async findById(id: string): Promise<ServiceAttribute | null> {
    const attribute = this.attributes.find((a) => a.id === id);
    return attribute || null;
  }

  public async create(dto: CreateAttributeDTO): Promise<ServiceAttribute> {
    const newAttribute: ServiceAttribute = {
      id: `attr_${Date.now()}`,
      serviceId: dto.serviceId,
      categoryId: dto.categoryId,
      code: dto.code.toUpperCase().trim(),
      name: dto.name.trim(),
      type: dto.type,
      required: dto.required,
      defaultValue: dto.defaultValue,
      placeholder: dto.placeholder,
      helpText: dto.helpText,
      displayOrder: dto.displayOrder,
      priceModifier: dto.priceModifier,
      options: dto.options || [],
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.attributes.unshift(newAttribute);
    return newAttribute;
  }

  public async update(dto: UpdateAttributeDTO): Promise<ServiceAttribute> {
    const idx = this.attributes.findIndex((a) => a.id === dto.id);
    if (idx === -1) {
      throw new Error(`Attribute with ID ${dto.id} not found.`);
    }

    const existing = this.attributes[idx];
    const updated: ServiceAttribute = {
      ...existing,
      name: dto.name !== undefined ? dto.name.trim() : existing.name,
      type: dto.type !== undefined ? dto.type : existing.type,
      required: dto.required !== undefined ? dto.required : existing.required,
      defaultValue: dto.defaultValue !== undefined ? dto.defaultValue : existing.defaultValue,
      placeholder: dto.placeholder !== undefined ? dto.placeholder : existing.placeholder,
      helpText: dto.helpText !== undefined ? dto.helpText : existing.helpText,
      displayOrder: dto.displayOrder !== undefined ? dto.displayOrder : existing.displayOrder,
      priceModifier: dto.priceModifier !== undefined ? dto.priceModifier : existing.priceModifier,
      options: dto.options !== undefined ? dto.options : existing.options,
      status: dto.status !== undefined ? dto.status : existing.status,
      updatedAt: new Date().toISOString(),
    };

    this.attributes[idx] = updated;
    return updated;
  }

  public async updateStatus(ids: string[], status: AttributeStatus): Promise<void> {
    this.attributes = this.attributes.map((a) => {
      if (ids.includes(a.id)) {
        return { ...a, status, updatedAt: new Date().toISOString() };
      }
      return a;
    });
  }

  public async delete(id: string): Promise<void> {
    this.attributes = this.attributes.filter((a) => a.id !== id);
  }
}
