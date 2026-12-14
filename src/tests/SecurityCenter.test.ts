import { PermissionEngine } from '../services/application/PermissionEngine';
import { SecurityPolicyEngine } from '../services/application/SecurityPolicyEngine';
import { AuditService } from '../services/application/AuditService';
import { SessionManager } from '../services/application/SessionManager';
import { ApiKeyRepository } from '../repositories/ApiKeyRepository';
import { WebhookRepository } from '../repositories/WebhookRepository';

export const runSecurityCenterTests = async (): Promise<{ passed: boolean; testResults: string[] }> => {
  const results: string[] = [];

  try {
    // Test 1: PermissionEngine Hierarchical Role Inheritance
    const permEngine = new PermissionEngine();
    const isSuperAdminAllowed = await permEngine.hasPermission('SUPER_ADMIN', 'security', 'delete');
    const isOpsManagerAllowedView = await permEngine.hasPermission('OPERATIONS_MANAGER', 'orders', 'view');
    const isReadOnlyDeniedDelete = await permEngine.hasPermission('READ_ONLY', 'pricing', 'delete');

    if (isSuperAdminAllowed && isOpsManagerAllowedView && !isReadOnlyDeniedDelete) {
      results.push('✅ Test 1 Passed: PermissionEngine correctly enforces RBAC with hierarchical inheritance');
    } else {
      throw new Error('Test 1 Failed: PermissionEngine RBAC evaluation error');
    }

    // Test 2: SecurityPolicyEngine Session Timeout Calculation
    const policyEngine = new SecurityPolicyEngine();
    const oldTimestamp = new Date(Date.now() - 60 * 60 * 1000).toISOString(); // 60 mins ago
    const isExpired = await policyEngine.isSessionExpired(oldTimestamp);

    if (isExpired) {
      results.push('✅ Test 2 Passed: SecurityPolicyEngine accurately detects expired sessions');
    } else {
      throw new Error('Test 2 Failed: SecurityPolicyEngine failed to flag expired session');
    }

    // Test 3: AuditService Domain-Categorized Event Logging
    const auditService = new AuditService();
    const loggedEntry = await auditService.logEvent({
      user: 'sec_auditor@nexdoor.in',
      userRole: 'SUPER_ADMIN',
      action: 'UPDATE_RATE_LIMITS',
      affectedModule: 'security',
      domainCategory: 'security',
      targetResource: 'Admin Limit -> 1000/min',
      result: 'SUCCESS',
    });

    if (loggedEntry.id && loggedEntry.domainCategory === 'security') {
      results.push('✅ Test 3 Passed: AuditService records domain-categorized audit events');
    } else {
      throw new Error('Test 3 Failed: AuditService event logging failed');
    }

    // Test 4: SessionManager Force Logout Capability
    const sessionMgr = SessionManager.getInstance();
    const sessions = await sessionMgr.getActiveSessions();
    if (sessions.length > 0) {
      const terminated = await sessionMgr.forceTerminateSession(sessions[0].id);
      if (terminated.status === 'TERMINATED') {
        results.push('✅ Test 4 Passed: SessionManager successfully force-logged out active session');
      } else {
        throw new Error('Test 4 Failed: Session status was not set to TERMINATED');
      }
    }

    // Test 5: ApiKeyRepository Key Lifecycle & Revocation
    const apiKeyRepo = ApiKeyRepository.getInstance();
    const keys = await apiKeyRepo.getApiKeys();
    if (keys.length > 0) {
      const revoked = await apiKeyRepo.revokeApiKey(keys[0].id);
      if (revoked.status === 'REVOKED') {
        results.push('✅ Test 5 Passed: ApiKeyRepository successfully revoked API key');
      } else {
        throw new Error('Test 5 Failed: API key status was not set to REVOKED');
      }
    }

    // Test 6: WebhookRepository Delivery Logging
    const webhookRepo = WebhookRepository.getInstance();
    const delivery = await webhookRepo.recordDelivery({
      id: `del_${Date.now()}`,
      webhookId: 'whk_1',
      event: 'order.completed',
      timestamp: new Date().toISOString(),
      statusCode: 200,
      responseMs: 85,
      status: 'SUCCESS',
    });

    if (delivery.status === 'SUCCESS') {
      results.push('✅ Test 6 Passed: WebhookRepository successfully recorded delivery log');
    } else {
      throw new Error('Test 6 Failed: Webhook delivery logging failed');
    }

    return { passed: true, testResults: results };
  } catch (err: any) {
    results.push(`❌ Test Failure: ${err.message}`);
    return { passed: false, testResults: results };
  }
};
