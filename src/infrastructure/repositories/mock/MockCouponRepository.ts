/**
 * @file MockCouponRepository.ts
 * @description Infrastructure Mock Repository implementing ICouponRepository.
 * @module infrastructure/repositories/mock
 */

import type { ICouponRepository } from '../../../domain/repositories/ICouponRepository';
import type { CouponEntity } from '../../../domain/entities/Coupon';
import type { PaginationResult } from '../../../shared/types';
import { Money } from '../../../domain/value-objects/Money';

export class MockCouponRepository implements ICouponRepository {
  private coupons: Map<string, CouponEntity> = new Map([
    ['WELCOME20', {
      id: 'coup-1',
      code: 'WELCOME20',
      description: '20% off on your first deep cleaning service',
      discountType: 'PERCENTAGE' as any,
      discountValue: 20,
      minOrderAmount: Money.create(1000),
      maxDiscountAmount: Money.create(500),
      validFrom: new Date().toISOString(),
      validUntil: new Date(Date.now() + 30 * 86400000).toISOString(),
      usageCount: 15,
      maxUsageLimit: 100,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    }]
  ]);

  public async findById(id: string): Promise<CouponEntity | null> {
    for (const c of this.coupons.values()) {
      if (c.id === id) return c;
    }
    return null;
  }

  public async findByCode(code: string): Promise<CouponEntity | null> {
    return this.coupons.get(code.toUpperCase()) || null;
  }

  public async findValid(): Promise<CouponEntity[]> {
    return Array.from(this.coupons.values()).filter((c) => c.isActive);
  }

  public async incrementUsage(id: string): Promise<boolean> {
    const coupon = await this.findById(id);
    if (!coupon) return false;
    this.coupons.set(coupon.code, { ...coupon, usageCount: coupon.usageCount + 1 });
    return true;
  }

  public async findMany(ids: string[]): Promise<CouponEntity[]> {
    return Array.from(this.coupons.values()).filter((c) => ids.includes(c.id));
  }

  public async findAll(): Promise<CouponEntity[]> {
    return Array.from(this.coupons.values());
  }

  public async create(data: unknown): Promise<CouponEntity> {
    const coupon = data as CouponEntity;
    this.coupons.set(coupon.code, coupon);
    return coupon;
  }

  public async update(id: string, data: unknown): Promise<CouponEntity> {
    const item = await this.findById(id);
    if (!item) throw new Error(`Coupon ${id} not found`);
    return { ...item, ...(data as Partial<CouponEntity>) };
  }

  public async delete(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async exists(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async count(): Promise<number> {
    return this.coupons.size;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<CouponEntity>> {
    const items = Array.from(this.coupons.values());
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
