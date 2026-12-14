/**
 * @file MockServiceAreaRepository.ts
 * @description Infrastructure Mock Repository implementing IServiceAreaRepository reading from src/mock/serviceAreas.ts.
 * @module infrastructure/repositories/mock
 */

import type { IServiceAreaRepository } from '../../../domain/repositories/IServiceAreaRepository';
import type { ServiceAreaEntity } from '../../../domain/entities/ServiceArea';
import type { PaginationResult } from '../../../shared/types';
import { PRIMARY_SERVICE_AREAS, COMING_SOON_AREAS } from '../../../mock/serviceAreas';

export class MockServiceAreaRepository implements IServiceAreaRepository {
  private mapToEntity(raw: (typeof PRIMARY_SERVICE_AREAS)[0]): ServiceAreaEntity {
    return {
      id: raw.id,
      name: raw.name,
      district: raw.district,
      pincode: raw.pincode,
      status: raw.status,
      description: raw.description,
      landmarks: raw.landmarks,
      estimatedArrival: raw.estimatedArrival,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
  }

  public async findById(id: string): Promise<ServiceAreaEntity | null> {
    const all = [...PRIMARY_SERVICE_AREAS, ...COMING_SOON_AREAS];
    const raw = all.find((a) => a.id === id);
    return raw ? this.mapToEntity(raw) : null;
  }

  public async findByPincode(pincode: string): Promise<ServiceAreaEntity | null> {
    const all = [...PRIMARY_SERVICE_AREAS, ...COMING_SOON_AREAS];
    const raw = all.find((a) => a.pincode === pincode);
    return raw ? this.mapToEntity(raw) : null;
  }

  public async findMany(ids: string[]): Promise<ServiceAreaEntity[]> {
    const all = [...PRIMARY_SERVICE_AREAS, ...COMING_SOON_AREAS];
    return all.filter((a) => ids.includes(a.id)).map((a) => this.mapToEntity(a));
  }

  public async findAll(): Promise<ServiceAreaEntity[]> {
    const all = [...PRIMARY_SERVICE_AREAS, ...COMING_SOON_AREAS];
    return all.map((a) => this.mapToEntity(a));
  }

  public async findAllActive(): Promise<ServiceAreaEntity[]> {
    return PRIMARY_SERVICE_AREAS.map((a) => this.mapToEntity(a));
  }

  public async findAllComingSoon(): Promise<ServiceAreaEntity[]> {
    return COMING_SOON_AREAS.map((a) => this.mapToEntity(a));
  }

  public async isPincodeServiceable(pincode: string): Promise<boolean> {
    return PRIMARY_SERVICE_AREAS.some((a) => a.pincode === pincode);
  }

  public async create(data: unknown): Promise<ServiceAreaEntity> {
    const all = await this.findAll();
    return (data as ServiceAreaEntity) || all[0];
  }

  public async update(id: string, data: unknown): Promise<ServiceAreaEntity> {
    const item = await this.findById(id);
    if (!item) throw new Error(`ServiceArea ${id} not found`);
    return { ...item, ...(data as Partial<ServiceAreaEntity>) };
  }

  public async delete(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async exists(id: string): Promise<boolean> {
    const all = [...PRIMARY_SERVICE_AREAS, ...COMING_SOON_AREAS];
    return all.some((a) => a.id === id);
  }

  public async count(): Promise<number> {
    return PRIMARY_SERVICE_AREAS.length + COMING_SOON_AREAS.length;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<ServiceAreaEntity>> {
    const items = await this.findAll();
    const startIndex = (page - 1) * limit;
    return {
      items: items.slice(startIndex, startIndex + limit),
      totalItems: items.length,
      currentPage: page,
      totalPages: Math.ceil(items.length / limit),
      pageSize: limit,
      hasNextPage: startIndex + limit < items.length,
      hasPreviousPage: page > 1
    };
  }
}
