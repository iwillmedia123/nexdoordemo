/**
 * @file ICouponRepository.ts
 * @description Abstract repository interface for Coupon entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { CouponEntity } from '../entities/Coupon';

export interface ICouponRepository extends IRepository<CouponEntity> {
  findByCode(code: string): Promise<CouponEntity | null>;
  findValid(): Promise<CouponEntity[]>;
  incrementUsage(id: string): Promise<boolean>;
}
