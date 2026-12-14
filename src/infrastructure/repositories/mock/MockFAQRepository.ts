/**
 * @file MockFAQRepository.ts
 * @description Infrastructure Mock Repository implementing IFaqRepository reading from src/mock/faqs.ts.
 * @module infrastructure/repositories/mock
 */

import type { IFaqRepository } from '../../../domain/repositories/IFaqRepository';
import type { FAQEntity } from '../../../domain/entities/FAQ';
import type { FAQCategoryEntity } from '../../../domain/entities/FAQCategory';
import type { PaginationResult } from '../../../shared/types';
import { FAQS } from '../../../mock/faqs';

export class MockFAQRepository implements IFaqRepository {
  private mapToEntity(raw: (typeof FAQS)[0], idx: number): FAQEntity {
    return {
      id: raw.id,
      categoryId: raw.category,
      question: raw.question,
      answer: raw.answer,
      displayOrder: idx + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
  }

  public async findById(id: string): Promise<FAQEntity | null> {
    const raw = FAQS.find((f) => f.id === id);
    return raw ? this.mapToEntity(raw, 0) : null;
  }

  public async findMany(ids: string[]): Promise<FAQEntity[]> {
    return FAQS.filter((f) => ids.includes(f.id)).map((f, idx) => this.mapToEntity(f, idx));
  }

  public async findAll(): Promise<FAQEntity[]> {
    return FAQS.map((f, idx) => this.mapToEntity(f, idx));
  }

  public async findByCategory(categoryCode: string): Promise<FAQEntity[]> {
    return FAQS.filter((f) => f.category === categoryCode).map((f, idx) => this.mapToEntity(f, idx));
  }

  public async findAllCategories(): Promise<FAQCategoryEntity[]> {
    const uniqueCats = Array.from(new Set(FAQS.map((f) => f.category)));
    return uniqueCats.map((code, idx) => ({
      id: `faq-cat-${idx + 1}`,
      code,
      name: code.toUpperCase(),
      displayOrder: idx + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    }));
  }

  public async create(data: unknown): Promise<FAQEntity> {
    const all = await this.findAll();
    return (data as FAQEntity) || all[0];
  }

  public async update(id: string, data: unknown): Promise<FAQEntity> {
    const item = await this.findById(id);
    if (!item) throw new Error(`FAQ ${id} not found`);
    return { ...item, ...(data as Partial<FAQEntity>) };
  }

  public async delete(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async exists(id: string): Promise<boolean> {
    return FAQS.some((f) => f.id === id);
  }

  public async count(): Promise<number> {
    return FAQS.length;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<FAQEntity>> {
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
