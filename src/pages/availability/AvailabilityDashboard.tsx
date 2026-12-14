import React from 'react';
import { useAvailability } from '../../hooks/availability/useAvailability';
import { HealthIndicator } from '../../components/health/HealthIndicator';
import { MetricCard } from '../../components/composites/MetricCard';
import { AppButton } from '../../components/primitives/AppButton';
import { useNavigate } from 'react-router-dom';

export const AvailabilityDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { workingHours, blockedDates, slotCapacity } = useAvailability();

  const openDaysCount = workingHours.filter((w) => w.isOpen).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Availability Operations Center</h1>
            <HealthIndicator status="Healthy" label="Single Source of Truth Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Manage store business hours, blackout dates, max concurrent team capacity, and slot availability.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AppButton variant="secondary" onClick={() => navigate('/admin/availability-simulator')}>
            ⚡ Launch Availability Simulator
          </AppButton>
          <AppButton variant="primary" onClick={() => navigate('/admin/availability-calendar')}>
            📅 View Availability Calendar
          </AppButton>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          title="Active Business Days"
          value={`${openDaysCount} Days / Wk`}
          subtitle="Open Monday through Sunday"
          change="100% Operational"
          trend="up"
        />
        <MetricCard
          title="Blocked Blackout Dates"
          value={`${blockedDates.length} Dates`}
          subtitle="Public holidays & maintenance"
        />
        <MetricCard
          title="Max Concurrent Capacity"
          value={`${slotCapacity?.maxConcurrentBookings || 5} Teams`}
          subtitle="Max simultaneous bookings per slot"
        />
      </div>

      {/* Quick Links Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div
          onClick={() => navigate('/admin/working-hours')}
          className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 hover:border-cyan-500/50 cursor-pointer transition-all space-y-2 group"
        >
          <div className="text-xl">⏰</div>
          <h3 className="text-sm font-bold text-white group-hover:text-cyan-400">Working Hours Schedule</h3>
          <p className="text-xs text-zinc-400">Configure weekly open/close hours and lunch breaks.</p>
        </div>

        <div
          onClick={() => navigate('/admin/blocked-dates')}
          className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 hover:border-cyan-500/50 cursor-pointer transition-all space-y-2 group"
        >
          <div className="text-xl">🚫</div>
          <h3 className="text-sm font-bold text-white group-hover:text-cyan-400">Blocked Dates & Holidays</h3>
          <p className="text-xs text-zinc-400">Block public holidays, staff retreats, or store closures.</p>
        </div>

        <div
          onClick={() => navigate('/admin/availability-calendar')}
          className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 hover:border-cyan-500/50 cursor-pointer transition-all space-y-2 group"
        >
          <div className="text-xl">📆</div>
          <h3 className="text-sm font-bold text-white group-hover:text-cyan-400">Availability Calendar</h3>
          <p className="text-xs text-zinc-400">Visual monthly calendar showing booking slot density.</p>
        </div>
      </div>
    </div>
  );
};
