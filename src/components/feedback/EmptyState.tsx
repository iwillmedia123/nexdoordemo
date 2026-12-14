import React from 'react';
import { EmptyState as AdminEmptyState } from '../admin/EmptyState';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}) => {
  const primaryAction = actionLabel && onAction ? { label: actionLabel, onClick: onAction } : undefined;

  return (
    <AdminEmptyState
      title={title}
      description={description}
      icon={icon}
      primaryAction={primaryAction}
    />
  );
};
