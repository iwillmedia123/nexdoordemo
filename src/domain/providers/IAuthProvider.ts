/**
 * @file IAuthProvider.ts
 * @description Vendor-agnostic authentication provider interface (e.g. Supabase Auth, Firebase, Auth0).
 * @module domain/providers
 */

import type { Permission } from '../../shared/enums';
import type { UserRole } from '../../types/security.types';
import type { Nullable } from '../../shared/types';

export interface AuthUser {
  id: string;
  email: string;
  phone?: string;
  roles: UserRole[];
  permissions: Permission[];
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export interface IAuthProvider {
  signIn(emailOrPhone: string, passwordOrOtp: string): Promise<AuthSession>;
  signOut(): Promise<boolean>;
  refreshSession(refreshToken: string): Promise<AuthSession>;
  getCurrentUser(): Promise<Nullable<AuthUser>>;
  changePassword(oldPassword: string, newPassword: string): Promise<boolean>;
  forgotPassword(emailOrPhone: string): Promise<boolean>;
  verifyEmail(token: string): Promise<boolean>;
  getPermissions(userId: string): Promise<Permission[]>;
}
