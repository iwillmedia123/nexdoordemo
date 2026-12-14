import type {
  CreateRoleDTO,
  GenerateApiKeyDTO,
  RegisterWebhookDTO,
  UpdateSecurityPolicyDTO,
} from '../dto/security.dto';

export const validateRoleData = (dto: CreateRoleDTO): string[] => {
  const errors: string[] = [];
  if (!dto.name || dto.name.trim().length < 3) {
    errors.push('Role name must be at least 3 characters long');
  }
  if (!dto.code) {
    errors.push('Role code is required');
  }
  if (dto.level < 1 || dto.level > 7) {
    errors.push('Role level must be between 1 (highest) and 7 (lowest)');
  }
  return errors;
};

export const validateApiKeyDTO = (dto: GenerateApiKeyDTO): string[] => {
  const errors: string[] = [];
  if (!dto.name || dto.name.trim().length < 3) {
    errors.push('API key name must be at least 3 characters long');
  }
  if (dto.expirationDays < 1 || dto.expirationDays > 365) {
    errors.push('Expiration duration must be between 1 and 365 days');
  }
  return errors;
};

export const validateWebhookDTO = (dto: RegisterWebhookDTO): string[] => {
  const errors: string[] = [];
  if (!dto.name || dto.name.trim().length < 3) {
    errors.push('Webhook name must be at least 3 characters long');
  }
  if (!dto.endpointUrl || !/^https?:\/\/.+/.test(dto.endpointUrl)) {
    errors.push('Endpoint URL must be a valid HTTP/HTTPS URL');
  }
  if (!dto.subscribedEvents || dto.subscribedEvents.length === 0) {
    errors.push('At least one subscribed event is required');
  }
  return errors;
};

export const validateSecurityPolicyDTO = (dto: UpdateSecurityPolicyDTO): string[] => {
  const errors: string[] = [];
  const { policy } = dto;

  if (policy.sessionTimeoutMinutes !== undefined && policy.sessionTimeoutMinutes < 5) {
    errors.push('Session timeout must be at least 5 minutes');
  }
  if (policy.failedLoginLockoutThreshold !== undefined && policy.failedLoginLockoutThreshold < 3) {
    errors.push('Failed login threshold must be at least 3 attempts');
  }
  if (policy.apiKeyMaxDurationDays !== undefined && policy.apiKeyMaxDurationDays > 365) {
    errors.push('Max API key duration cannot exceed 365 days');
  }

  return errors;
};
