import React from 'react';
import { AppSpinner } from '../components/primitives/AppSpinner';

export interface PageContainerProps {
  children: React.ReactNode;
  isLoading?: boolean;
  className?: string;
}

export const PageWorkspace: React.FC<PageContainerProps> = ({ children, className = '' }) => {
  return (
    <div className={`w-full max-w-[1600px] mx-auto space-y-6 ${className}`}>
      {children}
    </div>
  );
};

export const PageContainer: React.FC<PageContainerProps> = ({ children, isLoading = false, className = '' }) => {
  if (isLoading) {
    return (
      <div className="flex-1 p-6 sm:p-8 bg-slate-50 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <AppSpinner size="lg" />
          <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
            Loading Workspace Data...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex-1 p-4 sm:p-6 lg:p-8 bg-slate-50 min-h-full text-slate-900 ${className}`}>
      <PageWorkspace>{children}</PageWorkspace>
    </div>
  );
};
