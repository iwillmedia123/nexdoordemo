/**
 * @file MockLogger.ts
 * @description Enterprise console Logger provider implementation.
 * @module infrastructure/providers/mock
 */

import type { ILogger } from '../../../domain/providers/ILogger';

export class MockLogger implements ILogger {
  public info(message: string, context?: Record<string, unknown>): void {
    console.log(`[INFO] ${message}`, context || '');
  }

  public warn(message: string, context?: Record<string, unknown>): void {
    console.warn(`[WARN] ${message}`, context || '');
  }

  public error(message: string, error?: Error | unknown, context?: Record<string, unknown>): void {
    console.error(`[ERROR] ${message}`, error || '', context || '');
  }

  public debug(message: string, context?: Record<string, unknown>): void {
    console.log(`[DEBUG] ${message}`, context || '');
  }

  public audit(action: string, actorId: string, details?: Record<string, unknown>): void {
    console.log(`[AUDIT] Action: ${action} | Actor: ${actorId}`, details || '');
  }
}
