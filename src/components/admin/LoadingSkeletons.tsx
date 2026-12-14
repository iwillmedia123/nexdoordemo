import React from 'react';
import { Loader2 } from 'lucide-react';

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animate-pulse rounded-md bg-slate-200 ${className}`} />
);

export const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-3.5 w-3.5',
    md: 'h-5 w-5',
    lg: 'h-8 w-8',
  };
  return <Loader2 className={`animate-spin text-slate-700 ${sizeClasses[size]} ${className}`} />;
};

export const CardSkeleton: React.FC = () => (
  <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
    <div className="h-3 w-24 rounded bg-slate-200" />
    <div className="mt-4 flex items-baseline justify-between">
      <div className="h-7 w-32 rounded bg-slate-200" />
      <div className="h-4 w-12 rounded bg-slate-200" />
    </div>
  </div>
);

export const TableSkeleton: React.FC<{ rows?: number; columns?: number }> = ({
  rows = 5,
  columns = 5,
}) => (
  <div className="w-full animate-pulse rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
    <div className="mb-4 h-9 w-full rounded bg-slate-200" />
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex gap-4">
          {Array.from({ length: columns }).map((_, c) => (
            <div key={c} className="h-5 flex-1 rounded bg-slate-100" />
          ))}
        </div>
      ))}
    </div>
  </div>
);

export const FormSkeleton: React.FC = () => (
  <div className="space-y-6 animate-pulse rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
    <div className="h-4 w-32 rounded bg-slate-200" />
    <div className="grid grid-cols-2 gap-4">
      <div className="h-9 rounded bg-slate-200" />
      <div className="h-9 rounded bg-slate-200" />
    </div>
    <div className="h-20 rounded bg-slate-200" />
    <div className="h-9 w-28 rounded bg-slate-200" />
  </div>
);

export const PageSkeleton: React.FC = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200" />
      <div className="h-4 w-96 animate-pulse rounded bg-slate-200" />
    </div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
    </div>
    <TableSkeleton />
  </div>
);
