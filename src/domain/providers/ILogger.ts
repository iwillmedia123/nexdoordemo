/**
 * @file ILogger.ts
 * @description Vendor-agnostic logging provider interface.
 * @module domain/providers
 */

export interface ILogger {
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, error?: Error | unknown, context?: Record<string, unknown>): void;
  debug(message: string, context?: Record<string, unknown>): void;
  audit(action: string, actorId: string, details?: Record<string, unknown>): void;
}
