/**
 * @file Result.ts
 * @description Enterprise Result Pattern implementation for domain & application workflows.
 * Avoids throwing uncaught exceptions for expected business failures.
 * @module shared/core
 */

import type { Nullable, Optional } from '../types/base.types';

export class Result<T, E = string> {
  public readonly isSuccess: boolean;
  public readonly isFailure: boolean;
  private readonly _value: Nullable<T>;
  private readonly _error: Nullable<E>;

  private constructor(isSuccess: boolean, value?: Nullable<T>, error?: Nullable<E>) {
    this.isSuccess = isSuccess;
    this.isFailure = !isSuccess;
    this._value = value ?? null;
    this._error = error ?? null;
  }

  public getValue(): T {
    if (!this.isSuccess || this._value === null) {
      throw new Error('Cannot retrieve value from a failed Result instance.');
    }
    return this._value;
  }

  public getError(): E {
    if (this.isSuccess || this._error === null) {
      throw new Error('Cannot retrieve error from a successful Result instance.');
    }
    return this._error;
  }

  public static ok<T, E = string>(value?: T): Result<T, E> {
    return new Result<T, E>(true, value, null);
  }

  public static fail<T, E = string>(error: E): Result<T, E> {
    return new Result<T, E>(false, null, error);
  }

  public static combine(results: Result<unknown>[]): Result<void> {
    for (const result of results) {
      if (result.isFailure) {
        return Result.fail<void>(String(result.getError()));
      }
    }
    return Result.ok<void>();
  }
}

/** Explicit Success wrapper */
export type Success<T> = Result<T, never>;

/** Explicit Failure wrapper */
export type Failure<E = string> = Result<never, E>;

/** Standard Operation Result alias */
export interface OperationResult<T = void> {
  success: boolean;
  message: string;
  data: Optional<T>;
  errorCode: Optional<string>;
}
