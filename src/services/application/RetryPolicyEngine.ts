export class RetryPolicyEngine {
  private baseBackoffMs: number;
  private maxRetries: number;

  constructor(baseBackoffMs: number = 1000, maxRetries: number = 3) {
    this.baseBackoffMs = baseBackoffMs;
    this.maxRetries = maxRetries;
  }

  public shouldRetry(currentRetryCount: number): boolean {
    return currentRetryCount < this.maxRetries;
  }

  public calculateNextRetryTimestamp(currentRetryCount: number): string {
    const delayMs = this.baseBackoffMs * Math.pow(2, currentRetryCount);
    return new Date(Date.now() + delayMs).toISOString();
  }
}
