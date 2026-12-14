import type { UserSession } from '../../types/security.types';

export class SessionManager {
  private static instance: SessionManager;
  private activeSessions: UserSession[] = [];

  private constructor() {
    this.activeSessions = [
      {
        id: 'sess_101',
        userId: 'u_admin_1',
        userEmail: 'admin@nexdoor.in',
        userRole: 'SUPER_ADMIN',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0',
        deviceType: 'DESKTOP',
        location: 'Bengaluru, India',
        loginTime: new Date(Date.now() - 7200000).toISOString(),
        lastActiveTime: new Date(Date.now() - 300000).toISOString(),
        status: 'ACTIVE',
        mfaVerified: true,
      },
      {
        id: 'sess_102',
        userId: 'u_ops_1',
        userEmail: 'ops.lead@nexdoor.in',
        userRole: 'OPERATIONS_MANAGER',
        ipAddress: '192.168.1.105',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
        deviceType: 'DESKTOP',
        location: 'Bengaluru, India',
        loginTime: new Date(Date.now() - 3600000).toISOString(),
        lastActiveTime: new Date(Date.now() - 120000).toISOString(),
        status: 'ACTIVE',
        mfaVerified: true,
      },
      {
        id: 'sess_103',
        userId: 'u_field_1',
        userEmail: 'tech.alpha@nexdoor.in',
        userRole: 'FIELD_STAFF',
        ipAddress: '49.207.210.45',
        userAgent: 'NEXDOOR-Mobile-App/2.4 (Android 14)',
        deviceType: 'MOBILE',
        location: 'Bengaluru, India',
        loginTime: new Date(Date.now() - 1800000).toISOString(),
        lastActiveTime: new Date(Date.now() - 60000).toISOString(),
        status: 'ACTIVE',
        mfaVerified: false,
      },
    ];
  }

  public static getInstance(): SessionManager {
    if (!SessionManager.instance) {
      SessionManager.instance = new SessionManager();
    }
    return SessionManager.instance;
  }

  public async getActiveSessions(): Promise<UserSession[]> {
    return JSON.parse(JSON.stringify(this.activeSessions));
  }

  public async forceTerminateSession(sessionId: string): Promise<UserSession> {
    const session = this.activeSessions.find((s) => s.id === sessionId);
    if (!session) throw new Error(`Session '${sessionId}' not found.`);
    session.status = 'TERMINATED';
    return JSON.parse(JSON.stringify(session));
  }
}
