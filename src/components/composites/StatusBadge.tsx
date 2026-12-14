import React from 'react';
import { StatusBadge as AdminStatusBadge } from '../admin/StatusBadge';

export interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return <AdminStatusBadge status={status} size="sm" />;
};
