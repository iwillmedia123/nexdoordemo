import type { ApiKeyRecord } from '../types/security.types';

export class ApiKeyRepository {
  private static instance: ApiKeyRepository;
  private keys: ApiKeyRecord[] = [];

  private constructor() {
    this.keys = [
      {
        id: 'key_prod_01',
        name: 'Mobile App Gateway Token',
        keyPrefix: 'nxd_live_8a92',
        keyHash: 'hash_8a92b3c4',
        scope: 'full_access',
        createdDate: '2026-01-15T00:00:00.000Z',
        expirationDate: '2026-12-31T23:59:59.000Z',
        lastUsedDate: new Date().toISOString(),
        status: 'ACTIVE',
        usageCount: 14200,
      },
      {
        id: 'key_webhook_02',
        name: 'Payment Partner Webhook Token',
        keyPrefix: 'nxd_whk_3f11',
        keyHash: 'hash_3f11d9e2',
        scope: 'webhook_receiver',
        createdDate: '2026-02-01T00:00:00.000Z',
        expirationDate: '2026-11-30T23:59:59.000Z',
        lastUsedDate: new Date().toISOString(),
        status: 'ACTIVE',
        usageCount: 3890,
      },
    ];
  }

  public static getInstance(): ApiKeyRepository {
    if (!ApiKeyRepository.instance) {
      ApiKeyRepository.instance = new ApiKeyRepository();
    }
    return ApiKeyRepository.instance;
  }

  public async getApiKeys(): Promise<ApiKeyRecord[]> {
    return JSON.parse(JSON.stringify(this.keys));
  }

  public async addApiKey(record: ApiKeyRecord): Promise<ApiKeyRecord> {
    this.keys.unshift(JSON.parse(JSON.stringify(record)));
    return record;
  }

  public async revokeApiKey(keyId: string): Promise<ApiKeyRecord> {
    const key = this.keys.find((k) => k.id === keyId);
    if (!key) throw new Error(`API key '${keyId}' not found.`);
    key.status = 'REVOKED';
    return JSON.parse(JSON.stringify(key));
  }

  public async rotateApiKey(keyId: string, newPrefix: string, newHash: string): Promise<ApiKeyRecord> {
    const key = this.keys.find((k) => k.id === keyId);
    if (!key) throw new Error(`API key '${keyId}' not found.`);
    key.keyPrefix = newPrefix;
    key.keyHash = newHash;
    key.createdDate = new Date().toISOString();
    return JSON.parse(JSON.stringify(key));
  }
}
