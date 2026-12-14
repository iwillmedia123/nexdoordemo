/**
 * @file SupabaseAuthProvider.ts
 * @description Production Supabase Authentication Provider enforcing server-side admin app_metadata roles.
 * @module infrastructure/providers/supabase
 */

import type { User } from '@supabase/supabase-js';
import type { IAuthProvider, AuthUser, AuthSession } from '../../../domain/providers/IAuthProvider';
import { Permission } from '../../../shared/enums';
import type { UserRole } from '../../../types/security.types';
import { supabase } from '../../supabase/supabaseClient';

const ADMIN_ROLE_MAP: Record<string, UserRole> = {
  super_admin: 'SUPER_ADMIN',
  admin: 'ADMINISTRATOR',
  administrator: 'ADMINISTRATOR',
  operations_manager: 'OPERATIONS_MANAGER',
  operations_executive: 'OPERATIONS_EXECUTIVE',
};

const ALL_PERMISSIONS: Permission[] = Object.values(Permission);

/**
 * Checks whether a Supabase Auth user has verified admin privileges in `app_metadata`.
 * Only `app_metadata` (server-controlled JWT claim) is trusted — never `user_metadata`.
 */
export function isSupabaseAdminUser(user: User | null | undefined): boolean {
  if (!user) return false;
  const appMeta = user.app_metadata ?? {};
  if (appMeta.is_admin === true) return true;
  const role = typeof appMeta.role === 'string' ? appMeta.role.toLowerCase() : '';
  return role in ADMIN_ROLE_MAP;
}

/**
 * Maps a Supabase Auth user object into the domain AuthUser shape.
 */
export function mapSupabaseUser(user: User): AuthUser {
  const appMeta = user.app_metadata ?? {};
  const rawRole = typeof appMeta.role === 'string' ? appMeta.role.toLowerCase() : '';
  const mappedRole: UserRole =
    ADMIN_ROLE_MAP[rawRole] ?? (appMeta.is_admin === true ? 'ADMINISTRATOR' : 'READ_ONLY');

  return {
    id: user.id,
    email: user.email ?? '',
    phone: user.phone ?? undefined,
    roles: [mappedRole],
    permissions: isSupabaseAdminUser(user) ? ALL_PERMISSIONS : [],
  };
}

export class SupabaseAuthProvider implements IAuthProvider {
  private requireClient() {
    if (!supabase) {
      throw new Error(
        'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local.'
      );
    }
    return supabase;
  }

  public async signIn(emailOrPhone: string, passwordOrOtp: string): Promise<AuthSession> {
    const client = this.requireClient();
    const { data, error } = await client.auth.signInWithPassword({
      email: emailOrPhone.trim(),
      password: passwordOrOtp,
    });

    if (error) {
      throw new Error(error.message);
    }

    if (!data.session || !data.user) {
      throw new Error('Authentication failed: no active session returned.');
    }

    if (!isSupabaseAdminUser(data.user)) {
      await client.auth.signOut();
      throw new Error('Access denied: this account does not have administrator privileges.');
    }

    return {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      user: mapSupabaseUser(data.user),
    };
  }

  public async signOut(): Promise<boolean> {
    const client = this.requireClient();
    const { error } = await client.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
    return true;
  }

  public async refreshSession(_refreshToken: string): Promise<AuthSession> {
    const client = this.requireClient();
    const { data, error } = await client.auth.refreshSession();
    if (error || !data.session || !data.user) {
      throw new Error(error?.message ?? 'Failed to refresh session.');
    }
    if (!isSupabaseAdminUser(data.user)) {
      await client.auth.signOut();
      throw new Error('Access denied: administrator privileges revoked.');
    }
    return {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      user: mapSupabaseUser(data.user),
    };
  }

  public async getCurrentUser(): Promise<AuthUser | null> {
    if (!supabase) return null;
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user || !isSupabaseAdminUser(data.user)) {
      return null;
    }
    return mapSupabaseUser(data.user);
  }

  public async changePassword(_oldPassword: string, newPassword: string): Promise<boolean> {
    const client = this.requireClient();
    const { error } = await client.auth.updateUser({ password: newPassword });
    if (error) {
      throw new Error(error.message);
    }
    return true;
  }

  public async forgotPassword(emailOrPhone: string): Promise<boolean> {
    const client = this.requireClient();
    const redirectTo =
      typeof window !== 'undefined' ? `${window.location.origin}/admin/login` : undefined;
    const { error } = await client.auth.resetPasswordForEmail(emailOrPhone.trim(), {
      redirectTo,
    });
    if (error) {
      throw new Error(error.message);
    }
    return true;
  }

  public async verifyEmail(_token: string): Promise<boolean> {
    return true;
  }

  public async getPermissions(_userId: string): Promise<Permission[]> {
    const current = await this.getCurrentUser();
    return current?.permissions ?? [];
  }
}
