export type CommunicationChannel =
  | 'IN_APP'
  | 'EMAIL'
  | 'WHATSAPP'
  | 'SMS'
  | 'PUSH'
  | 'WEBHOOK'
  | 'INTERNAL_ADMIN';

export type CommunicationEventCode =
  | 'BOOKING_CREATED'
  | 'BOOKING_CONFIRMED'
  | 'BOOKING_REMINDER'
  | 'TEAM_ASSIGNED'
  | 'TEAM_ON_THE_WAY'
  | 'SERVICE_STARTED'
  | 'SERVICE_COMPLETED'
  | 'BALANCE_PAYMENT_PENDING'
  | 'PAYMENT_COMPLETED'
  | 'BOOKING_CANCELLED'
  | 'CONFIGURATION_PUBLISHED'
  | 'CONFIGURATION_RESTORED'
  | 'SECURITY_ALERT'
  | 'API_KEY_GENERATED'
  | 'WEBHOOK_FAILED'
  | 'SESSION_TERMINATED'
  | 'CUSTOM';

export type CommunicationPriority = 'HIGH' | 'NORMAL' | 'LOW';

export type DeliveryStatus = 'QUEUED' | 'SENDING' | 'SENT' | 'FAILED' | 'RETRYING' | 'CANCELLED';

export type ProviderHealthStatus = 'HEALTHY' | 'DEGRADED' | 'OFFLINE' | 'MAINTENANCE' | 'DISABLED';

export interface NotificationTemplate {
  id: string;
  eventCode: CommunicationEventCode;
  channel: CommunicationChannel;
  name: string;
  subject?: string;
  bodyPattern: string;
  placeholders: string[];
  version: number;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  createdAt: string;
  updatedAt: string;
}

export interface CommunicationMessage {
  id: string;
  eventCode: CommunicationEventCode;
  channel: CommunicationChannel;
  recipient: string;
  subject?: string;
  body: string;
  metadata: Record<string, any>;
  priority: CommunicationPriority;
  status: DeliveryStatus;
  retryCount: number;
  maxRetries: number;
  nextRetryAt?: string;
  queuedAt: string;
  sentAt?: string;
  latencyMs?: number;
  error?: string;
}

export interface RecipientPreference {
  recipientId: string;
  recipientEmail: string;
  recipientPhone: string;
  optedInChannels: Record<CommunicationChannel, boolean>;
}

export interface ChannelProviderConfig {
  id: string;
  channel: CommunicationChannel;
  providerName: string;
  status: ProviderHealthStatus;
  latencyMs: number;
  successRate24h: number;
  config: Record<string, any>;
}

export interface CommunicationHealthMetrics {
  todayMessagesCount: number;
  successRate: number;
  failedCount: number;
  queueDepth: number;
  activeChannelsCount: number;
  templatesCount: number;
  avgLatencyMs: number;
}
