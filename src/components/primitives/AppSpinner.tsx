import React from 'react';

export interface AppSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AppSpinner: React.FC<AppSpinnerProps> = ({ size = 'md', className = '' }) => {
  const sizeStyles = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-3',
    lg: 'h-10 w-10 border-4',
  };

  return (
    <div
      className={`animate-spin rounded-full border-cyan-500 border-t-transparent ${sizeStyles[size]} ${className}`}
      aria-label="Loading"
    />
  );
};
