/**
 * @file AppError.ts
 * @description Enterprise Error Class Hierarchy inheriting from base AppError.
 * @module shared/errors
 */

export class AppError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly details: unknown;
  public readonly timestamp: string;

  constructor(message: string, code = 'INTERNAL_ERROR', statusCode = 500, details?: unknown) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
    this.timestamp = new Date().toISOString();
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Invalid payload or entity validation failure', details?: unknown) {
    super(message, 'VALIDATION_ERROR', 400, details);
  }
}

export class NotFoundError extends AppError {
  constructor(entityName = 'Resource', id?: string) {
    const msg = id ? `${entityName} with ID '${id}' was not found.` : `${entityName} not found.`;
    super(msg, 'NOT_FOUND_ERROR', 404);
  }
}

export class AuthenticationError extends AppError {
  constructor(message = 'Authentication credentials invalid or expired') {
    super(message, 'AUTHENTICATION_ERROR', 401);
  }
}

export class AuthorizationError extends AppError {
  constructor(message = 'Access forbidden: Insufficient permissions') {
    super(message, 'AUTHORIZATION_ERROR', 403);
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Resource state conflict encountered') {
    super(message, 'CONFLICT_ERROR', 409);
  }
}

export class PaymentError extends AppError {
  constructor(message = 'Payment processing transaction failure', details?: unknown) {
    super(message, 'PAYMENT_ERROR', 402, details);
  }
}

export class BookingError extends AppError {
  constructor(message = 'Booking operation or slot reservation failure', details?: unknown) {
    super(message, 'BOOKING_ERROR', 422, details);
  }
}

export class StorageError extends AppError {
  constructor(message = 'Storage or file operation error', details?: unknown) {
    super(message, 'STORAGE_ERROR', 500, details);
  }
}

export class ConfigurationError extends AppError {
  constructor(message = 'Missing or invalid environment configuration') {
    super(message, 'CONFIG_ERROR', 500);
  }
}
