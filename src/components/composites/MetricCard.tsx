import React from 'react';
import { MetricCard as AdminMetricCard } from '../admin/MetricCard';

export interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  change,
  trend = 'neutral',
  icon,
}) => {
  const changeType = trend === 'up' ? 'positive' : trend === 'down' ? 'negative' : 'neutral';

  return (
    <AdminMetricCard
      title={title}
      value={value}
      description={subtitle}
      change={change}
      changeType={changeType}
      icon={icon}
    />
  );
};
