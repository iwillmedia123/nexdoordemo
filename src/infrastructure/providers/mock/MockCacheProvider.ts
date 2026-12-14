/**
 * @file MockCacheProvider.ts
 * @description In-memory Map cache provider simulating Redis.
 * @module infrastructure/providers/mock
 */

import type { ICacheProvider } from '../../../domain/providers/ICacheProvider';

export class MockCacheProvider implements ICacheProvider {
  private cache: Map<string, { value: unknown; expiresAt?: number }> = new Map();

  public async get<T>(key: string): Promise<T | null> {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (entry.expiresAt && Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    return entry.value as T;
  }

  public async set<T>(key: string, value: T, ttlSeconds?: number): Promise<boolean> {
    const expiresAt = ttlSeconds ? Date.now() + ttlSeconds * 1000 : undefined;
    this.cache.set(key, { value, expiresAt });
    return true;
  }

  public async delete(key: string): Promise<boolean> {
    return this.cache.delete(key);
  }

  public async exists(key: string): Promise<boolean> {
    const val = await this.get(key);
    return val !== null;
  }

  public async increment(key: string, value = 1): Promise<number> {
    const current = (await this.get<number>(key)) || 0;
    const next = current + value;
    await this.set(key, next);
    return next;
  }

  public async decrement(key: string, value = 1): Promise<number> {
    return this.increment(key, -value);
  }

  public async clear(): Promise<boolean> {
    this.cache.clear();
    return true;
  }

  public async expire(key: string, ttlSeconds: number): Promise<boolean> {
    const entry = this.cache.get(key);
    if (!entry) return false;
    entry.expiresAt = Date.now() + ttlSeconds * 1000;
    return true;
  }
}
