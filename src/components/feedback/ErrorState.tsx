import React from 'react';
import { ErrorState as AdminErrorState } from '../admin/ErrorState';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title,
  message,
  onRetry,
}) => {
  return (
    <AdminErrorState
      title={title}
      description={message}
      onRetry={onRetry}
    />
  );
};
