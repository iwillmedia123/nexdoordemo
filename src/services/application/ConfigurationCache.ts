import type { PlatformConfigState } from '../../types/configuration.types';

export class ConfigurationCache {
  private static instance: ConfigurationCache;
  private cachedState: PlatformConfigState | null = null;
  private lastFetchTime: number = 0;
  private ttlMs: number = 300000; // 5 minutes TTL for Vercel/Supabase Free tier optimization

  private constructor() {}

  public static getInstance(): ConfigurationCache {
    if (!ConfigurationCache.instance) {
      ConfigurationCache.instance = new ConfigurationCache();
    }
    return ConfigurationCache.instance;
  }

  public get(): PlatformConfigState | null {
    const now = Date.now();
    if (this.cachedState && now - this.lastFetchTime < this.ttlMs) {
      return JSON.parse(JSON.stringify(this.cachedState));
    }
    return null;
  }

  public set(state: PlatformConfigState): void {
    this.cachedState = JSON.parse(JSON.stringify(state));
    this.lastFetchTime = Date.now();
  }

  public invalidate(): void {
    this.cachedState = null;
    this.lastFetchTime = 0;
  }

  public setOptimistic(statePartial: Partial<PlatformConfigState>): void {
    if (this.cachedState) {
      this.cachedState = {
        ...this.cachedState,
        ...statePartial,
      };
    }
  }
}
