/**
 * @file MockEmployeeRepository.ts
 * @description Infrastructure Mock Repository implementing IEmployeeRepository.
 * @module infrastructure/repositories/mock
 */

import type { IEmployeeRepository } from '../../../domain/repositories/IEmployeeRepository';
import type { EmployeeEntity } from '../../../domain/entities/Employee';
import type { PaginationResult } from '../../../shared/types';
import { TEAM_MEMBERS } from '../../../mock/team';
import { PhoneNumber } from '../../../domain/value-objects/PhoneNumber';

export class MockEmployeeRepository implements IEmployeeRepository {
  private mapToEntity(raw: (typeof TEAM_MEMBERS)[0]): EmployeeEntity {
    return {
      id: raw.id,
      employeeCode: `EMP-${raw.id}`,
      fullName: raw.name,
      phone: new PhoneNumber('9876543210'),
      roleIds: [raw.role],
      isAvailable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
  }

  public async findById(id: string): Promise<EmployeeEntity | null> {
    const raw = TEAM_MEMBERS.find((t) => t.id === id);
    return raw ? this.mapToEntity(raw) : null;
  }

  public async findByCode(code: string): Promise<EmployeeEntity | null> {
    return this.findById(code.replace('EMP-', ''));
  }

  public async findMany(ids: string[]): Promise<EmployeeEntity[]> {
    return TEAM_MEMBERS.filter((t) => ids.includes(t.id)).map((t) => this.mapToEntity(t));
  }

  public async findAll(): Promise<EmployeeEntity[]> {
    return TEAM_MEMBERS.map((t) => this.mapToEntity(t));
  }

  public async findAvailable(): Promise<EmployeeEntity[]> {
    return this.findAll();
  }

  public async create(data: unknown): Promise<EmployeeEntity> {
    const all = await this.findAll();
    return (data as EmployeeEntity) || all[0];
  }

  public async update(id: string, data: unknown): Promise<EmployeeEntity> {
    const item = await this.findById(id);
    if (!item) throw new Error(`Employee ${id} not found`);
    return { ...item, ...(data as Partial<EmployeeEntity>) };
  }

  public async delete(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async exists(id: string): Promise<boolean> {
    return TEAM_MEMBERS.some((t) => t.id === id);
  }

  public async count(): Promise<number> {
    return TEAM_MEMBERS.length;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<EmployeeEntity>> {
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
