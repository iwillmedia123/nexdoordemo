import React from 'react';
import { useAvailability } from '../../hooks/availability/useAvailability';
import { HealthIndicator } from '../../components/health/HealthIndicator';
import { StatusBadge } from '../../components/composites/StatusBadge';
import { AppButton } from '../../components/primitives/AppButton';

export const WorkingHoursPage: React.FC = () => {
  const { workingHours, updateWorkingHours } = useAvailability();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Working Hours & Schedule Engine</h1>
            <HealthIndicator status="Healthy" label="Schedule Rules Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Configure weekly business operating hours for customer appointment booking windows.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
        <h3 className="text-sm font-bold text-white">Weekly Operating Hours</h3>

        <div className="space-y-3">
          {workingHours.map((wh) => (
            <div
              key={wh.id}
              className="flex items-center justify-between bg-zinc-950 p-4 rounded-xl border border-zinc-800"
            >
              <div className="flex items-center gap-4">
                <span className="font-bold text-white w-32">{wh.dayOfWeek}</span>
                <StatusBadge status={wh.isOpen ? 'ACTIVE' : 'INACTIVE'} />
              </div>

              <div className="flex items-center gap-3 font-mono text-xs text-zinc-300">
                <span>{wh.startTime} AM</span>
                <span>to</span>
                <span>{wh.endTime} PM</span>
              </div>

              <AppButton
                variant="secondary"
                size="sm"
                onClick={async () => {
                  await updateWorkingHours({ id: wh.id, isOpen: !wh.isOpen });
                }}
              >
                Toggle {wh.isOpen ? 'Close' : 'Open'}
              </AppButton>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
