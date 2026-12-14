import type { ServiceCategory, CategoryFilterOptions, CategoryStatus } from '../types/category.types';
import type { CreateCategoryDTO, UpdateCategoryDTO } from '../dto/category.dto';
import { INITIAL_MOCK_CATEGORIES } from '../constants/category.constants';

export class CategoryRepository {
  private static instance: CategoryRepository;
  private categories: ServiceCategory[] = [...INITIAL_MOCK_CATEGORIES];

  public static getInstance(): CategoryRepository {
    if (!CategoryRepository.instance) {
      CategoryRepository.instance = new CategoryRepository();
    }
    return CategoryRepository.instance;
  }

  public async findAll(options: CategoryFilterOptions = {}): Promise<{ data: ServiceCategory[]; total: number }> {
    let result = [...this.categories];

    if (options.search && options.search.trim().length > 0) {
      const query = options.search.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.code.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query)
      );
    }

    if (options.serviceId && options.serviceId !== 'ALL') {
      result = result.filter((c) => c.serviceId === options.serviceId);
    }

    if (options.status && options.status !== 'ALL') {
      result = result.filter((c) => c.status === options.status);
    }

    // Sort by displayOrder
    result.sort((a, b) => a.displayOrder - b.displayOrder);

    const total = result.length;

    if (options.pageIndex !== undefined && options.pageSize !== undefined) {
      const start = options.pageIndex * options.pageSize;
      result = result.slice(start, start + options.pageSize);
    }

    return { data: result, total };
  }

  public async findById(id: string): Promise<ServiceCategory | null> {
    const category = this.categories.find((c) => c.id === id);
    return category || null;
  }

  public async create(dto: CreateCategoryDTO): Promise<ServiceCategory> {
    const newCategory: ServiceCategory = {
      id: `cat_${Date.now()}`,
      serviceId: dto.serviceId,
      code: dto.code.toUpperCase().trim(),
      name: dto.name.trim(),
      description: dto.description.trim(),
      displayOrder: dto.displayOrder,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.categories.unshift(newCategory);
    return newCategory;
  }

  public async update(dto: UpdateCategoryDTO): Promise<ServiceCategory> {
    const idx = this.categories.findIndex((c) => c.id === dto.id);
    if (idx === -1) {
      throw new Error(`Category with ID ${dto.id} not found.`);
    }

    const existing = this.categories[idx];
    const updated: ServiceCategory = {
      ...existing,
      serviceId: dto.serviceId !== undefined ? dto.serviceId : existing.serviceId,
      name: dto.name !== undefined ? dto.name.trim() : existing.name,
      description: dto.description !== undefined ? dto.description.trim() : existing.description,
      displayOrder: dto.displayOrder !== undefined ? dto.displayOrder : existing.displayOrder,
      status: dto.status !== undefined ? dto.status : existing.status,
      updatedAt: new Date().toISOString(),
    };

    this.categories[idx] = updated;
    return updated;
  }

  public async updateStatus(ids: string[], status: CategoryStatus): Promise<void> {
    this.categories = this.categories.map((c) => {
      if (ids.includes(c.id)) {
        return { ...c, status, updatedAt: new Date().toISOString() };
      }
      return c;
    });
  }

  public async delete(id: string): Promise<void> {
    this.categories = this.categories.filter((c) => c.id !== id);
  }
}
