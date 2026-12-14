/**
 * @file MockServiceRepository.ts
 * @description Infrastructure Mock Repository implementing IServiceRepository reading from src/mock/services.ts.
 * @module infrastructure/repositories/mock
 */

import type { IServiceRepository } from '../../../domain/repositories/IServiceRepository';
import type { ServiceEntity } from '../../../domain/entities/Service';
import type { ServiceCategoryEntity } from '../../../domain/entities/ServiceCategory';
import type { PaginationResult } from '../../../shared/types';
import { FEATURED_HOUSE_SERVICES } from '../../../mock/services';
import { HOUSE_CATEGORIES } from '../../../mock/categories';
import { Money } from '../../../domain/value-objects/Money';

export class MockServiceRepository implements IServiceRepository {
  private mapServiceToEntity(raw: (typeof FEATURED_HOUSE_SERVICES)[0]): ServiceEntity {
    return {
      id: raw.id,
      slug: raw.id,
      name: raw.title,
      tagline: raw.subtitle,
      description: raw.overview,
      iconName: raw.id,
      bannerImage: '',
      startingPrice: Money.create(parseFloat(raw.startingPrice.replace(/[^0-9.]/g, '') || '1499')),
      estimatedDuration: '3-4 hours',
      isPopular: true,
      categoryIds: [],
      attributeIds: [],
      packageIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
  }

  public async findById(id: string): Promise<ServiceEntity | null> {
    const raw = FEATURED_HOUSE_SERVICES.find((s) => s.id === id);
    return raw ? this.mapServiceToEntity(raw) : null;
  }

  public async findBySlug(slug: string): Promise<ServiceEntity | null> {
    return this.findById(slug);
  }

  public async findMany(ids: string[]): Promise<ServiceEntity[]> {
    return FEATURED_HOUSE_SERVICES.filter((s) => ids.includes(s.id)).map((s) => this.mapServiceToEntity(s));
  }

  public async findAll(): Promise<ServiceEntity[]> {
    return FEATURED_HOUSE_SERVICES.map((s) => this.mapServiceToEntity(s));
  }

  public async findFeatured(): Promise<ServiceEntity[]> {
    return this.findAll();
  }

  public async findCategoriesByServiceId(serviceId: string): Promise<ServiceCategoryEntity[]> {
    if (serviceId === 'deep-home-cleaning' || serviceId === 'house-cleaning') {
      return HOUSE_CATEGORIES.map((cat, idx) => ({
        id: cat.id,
        serviceId,
        key: cat.id,
        name: cat.label,
        description: cat.description,
        displayOrder: idx + 1,
        sqftRange: cat.sqftRange,
        startingPrice: Money.create(cat.standard.priceNumeric || 1499),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        deletedAt: null,
        createdBy: 'system',
        updatedBy: 'system',
        version: 1,
        isActive: true
      }));
    }
    return [];
  }

  public async create(data: unknown): Promise<ServiceEntity> {
    const all = await this.findAll();
    return (data as ServiceEntity) || all[0];
  }

  public async update(id: string, data: unknown): Promise<ServiceEntity> {
    const item = await this.findById(id);
    if (!item) throw new Error(`Service ${id} not found`);
    return { ...item, ...(data as Partial<ServiceEntity>) };
  }

  public async delete(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async exists(id: string): Promise<boolean> {
    return FEATURED_HOUSE_SERVICES.some((s) => s.id === id);
  }

  public async count(): Promise<number> {
    return FEATURED_HOUSE_SERVICES.length;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<ServiceEntity>> {
    const items = await this.findAll();
    const startIndex = (page - 1) * limit;
    const paginatedItems = items.slice(startIndex, startIndex + limit);
    return {
      items: paginatedItems,
      totalItems: items.length,
      currentPage: page,
      totalPages: Math.ceil(items.length / limit),
      pageSize: limit,
      hasNextPage: startIndex + limit < items.length,
      hasPreviousPage: page > 1
    };
  }
}
