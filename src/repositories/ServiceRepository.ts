import type { Service, ServiceFilterOptions, ServiceStatus } from '../types/service.types';
import type { CreateServiceDTO, UpdateServiceDTO } from '../dto/service.dto';
import { INITIAL_MOCK_SERVICES } from '../constants/service.constants';

export class ServiceRepository {
  private static instance: ServiceRepository;
  private services: Service[] = [...INITIAL_MOCK_SERVICES];

  public static getInstance(): ServiceRepository {
    if (!ServiceRepository.instance) {
      ServiceRepository.instance = new ServiceRepository();
    }
    return ServiceRepository.instance;
  }

  public async findAll(options: ServiceFilterOptions = {}): Promise<{ data: Service[]; total: number }> {
    let result = [...this.services];

    if (options.search && options.search.trim().length > 0) {
      const query = options.search.toLowerCase().trim();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.code.toLowerCase().includes(query) ||
          s.description.toLowerCase().includes(query)
      );
    }

    if (options.status && options.status !== 'ALL') {
      result = result.filter((s) => s.status === options.status);
    }

    const total = result.length;

    if (options.pageIndex !== undefined && options.pageSize !== undefined) {
      const start = options.pageIndex * options.pageSize;
      result = result.slice(start, start + options.pageSize);
    }

    return { data: result, total };
  }

  public async findById(id: string): Promise<Service | null> {
    const service = this.services.find((s) => s.id === id);
    return service || null;
  }

  public async create(dto: CreateServiceDTO): Promise<Service> {
    const newService: Service = {
      id: `svc_${Date.now()}`,
      code: dto.code.toUpperCase().trim(),
      name: dto.name.trim(),
      description: dto.description.trim(),
      basePrice: dto.basePrice,
      estimatedDurationMinutes: dto.estimatedDurationMinutes,
      status: 'ACTIVE',
      categoryId: dto.categoryId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.services.unshift(newService);
    return newService;
  }

  public async update(dto: UpdateServiceDTO): Promise<Service> {
    const idx = this.services.findIndex((s) => s.id === dto.id);
    if (idx === -1) {
      throw new Error(`Service with ID ${dto.id} not found.`);
    }

    const existing = this.services[idx];
    const updated: Service = {
      ...existing,
      name: dto.name !== undefined ? dto.name.trim() : existing.name,
      description: dto.description !== undefined ? dto.description.trim() : existing.description,
      basePrice: dto.basePrice !== undefined ? dto.basePrice : existing.basePrice,
      estimatedDurationMinutes:
        dto.estimatedDurationMinutes !== undefined
          ? dto.estimatedDurationMinutes
          : existing.estimatedDurationMinutes,
      status: dto.status !== undefined ? dto.status : existing.status,
      categoryId: dto.categoryId !== undefined ? dto.categoryId : existing.categoryId,
      updatedAt: new Date().toISOString(),
    };

    this.services[idx] = updated;
    return updated;
  }

  public async updateStatus(ids: string[], status: ServiceStatus): Promise<void> {
    this.services = this.services.map((s) => {
      if (ids.includes(s.id)) {
        return { ...s, status, updatedAt: new Date().toISOString() };
      }
      return s;
    });
  }

  public async delete(id: string): Promise<void> {
    this.services = this.services.filter((s) => s.id !== id);
  }
}
