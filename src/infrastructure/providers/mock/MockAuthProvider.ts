/**
 * @file MockAuthProvider.ts
 * @description Mock Authentication Provider simulating Supabase Auth.
 * @module infrastructure/providers/mock
 */

import type { IAuthProvider, AuthUser, AuthSession } from '../../../domain/providers/IAuthProvider';

export class MockAuthProvider implements IAuthProvider {
  private currentUser: AuthUser | null = {
    id: 'user-demo-1',
    email: 'admin@nexdoor.in',
    phone: '9876543210',
    roles: ['ADMIN' as any],
    permissions: ['VIEW_BOOKINGS' as any, 'MANAGE_SERVICES' as any]
  };

  public async signIn(_emailOrPhone: string, _passwordOrOtp: string): Promise<AuthSession> {
    return {
      accessToken: `mock_access_token_${Date.now()}`,
      refreshToken: `mock_refresh_token_${Date.now()}`,
      user: this.currentUser!
    };
  }

  public async signOut(): Promise<boolean> {
    this.currentUser = null;
    return true;
  }

  public async refreshSession(_refreshToken: string): Promise<AuthSession> {
    return this.signIn('demo', 'demo');
  }

  public async getCurrentUser(): Promise<AuthUser | null> {
    return this.currentUser;
  }

  public async changePassword(_oldPassword: string, _newPassword: string): Promise<boolean> {
    return true;
  }

  public async forgotPassword(_emailOrPhone: string): Promise<boolean> {
    return true;
  }

  public async verifyEmail(_token: string): Promise<boolean> {
    return true;
  }

  public async getPermissions(_userId: string): Promise<any[]> {
    return this.currentUser?.permissions || [];
  }
}
