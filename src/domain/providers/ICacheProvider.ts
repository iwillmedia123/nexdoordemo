/**
 * @file ICacheProvider.ts
 * @description Vendor-agnostic cache provider interface (e.g. Redis, Memory, Memcached).
 * @module domain/providers
 */

import type { Nullable } from '../../shared/types';

export interface ICacheProvider {
  get<T>(key: string): Promise<Nullable<T>>;
  set<T>(key: string, value: T, ttlSeconds?: number): Promise<boolean>;
  delete(key: string): Promise<boolean>;
  exists(key: string): Promise<boolean>;
  increment(key: string, value?: number): Promise<number>;
  decrement(key: string, value?: number): Promise<number>;
  clear(): Promise<boolean>;
  expire(key: string, ttlSeconds: number): Promise<boolean>;
}
