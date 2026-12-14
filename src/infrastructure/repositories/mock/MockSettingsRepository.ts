/**
 * @file MockSettingsRepository.ts
 * @description Infrastructure Mock Repository implementing ISettingsRepository.
 * @module infrastructure/repositories/mock
 */

import type { ISettingsRepository } from '../../../domain/repositories/ISettingsRepository';
import type { ApplicationSettingEntity } from '../../../domain/entities/ApplicationSetting';
import type { PaginationResult } from '../../../shared/types';

export class MockSettingsRepository implements ISettingsRepository {
  private settings: Map<string, ApplicationSettingEntity> = new Map([
    ['SITE_NAME', { id: 's-1', key: 'SITE_NAME', value: 'NEXDOOR Cleaning Solutions', group: 'general', isPublic: true, createdAt: '', updatedAt: '', deletedAt: null, createdBy: 'system', updatedBy: 'system', version: 1, isActive: true }],
    ['SUPPORT_PHONE', { id: 's-2', key: 'SUPPORT_PHONE', value: '0484 290 0000', group: 'general', isPublic: true, createdAt: '', updatedAt: '', deletedAt: null, createdBy: 'system', updatedBy: 'system', version: 1, isActive: true }]
  ]);

  public async findByKey(key: string): Promise<ApplicationSettingEntity | null> {
    return this.settings.get(key) || null;
  }

  public async findByGroup(group: string): Promise<ApplicationSettingEntity[]> {
    return Array.from(this.settings.values()).filter((s) => s.group === group);
  }

  public async updateKey(key: string, value: string): Promise<boolean> {
    const setting = this.settings.get(key);
    if (!setting) return false;
    this.settings.set(key, { ...setting, value });
    return true;
  }

  public async findById(id: string): Promise<ApplicationSettingEntity | null> {
    return Array.from(this.settings.values()).find((s) => s.id === id) || null;
  }

  public async findMany(ids: string[]): Promise<ApplicationSettingEntity[]> {
    return Array.from(this.settings.values()).filter((s) => ids.includes(s.id));
  }

  public async findAll(): Promise<ApplicationSettingEntity[]> {
    return Array.from(this.settings.values());
  }

  public async create(data: unknown): Promise<ApplicationSettingEntity> {
    const setting = data as ApplicationSettingEntity;
    this.settings.set(setting.key, setting);
    return setting;
  }

  public async update(id: string, data: unknown): Promise<ApplicationSettingEntity> {
    const item = await this.findById(id);
    if (!item) throw new Error(`Setting ${id} not found`);
    return { ...item, ...(data as Partial<ApplicationSettingEntity>) };
  }

  public async delete(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async exists(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async count(): Promise<number> {
    return this.settings.size;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<ApplicationSettingEntity>> {
    const items = Array.from(this.settings.values());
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
