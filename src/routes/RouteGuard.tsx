import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../providers/AuthProvider';
import { AppSpinner } from '../components/primitives/AppSpinner';
import type { Permission } from '../shared/enums';

export interface RouteGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requiredPermission?: Permission | string;
  featureFlag?: string;
}

export const RouteGuard: React.FC<RouteGuardProps> = ({
  children,
  requireAuth = false,
  requiredPermission,
  featureFlag: _featureFlag,
}) => {
  const location = useLocation();
  const { user, isAuthenticated, isAdmin, isLoading } = useAuth();

  if (requireAuth) {
    if (isLoading) {
      return (
        <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 text-slate-200">
          <div className="flex flex-col items-center gap-3">
            <AppSpinner size="md" />
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Verifying Admin Session...
            </span>
          </div>
        </div>
      );
    }

    if (!isAuthenticated || !isAdmin) {
      return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }
  }

  if (requiredPermission && user) {
    const isSuperAdmin = user.roles.includes('SUPER_ADMIN');
    const hasPermission =
      isSuperAdmin || user.permissions.includes(requiredPermission as Permission);

    if (!hasPermission) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-white border border-rose-200 shadow-sm p-6 text-center space-y-3">
            <div className="mx-auto h-12 w-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h2 className="text-base font-bold text-slate-900">Insufficient Permissions</h2>
            <p className="text-xs text-slate-600">
              Your account does not have the required permission ({requiredPermission}) to view this
              module.
            </p>
          </div>
        </div>
      );
    }
  }

  return <>{children}</>;
};
