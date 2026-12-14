import React, { useState } from 'react';
import { useAvailability } from '../../hooks/availability/useAvailability';
import { AvailabilityCalculator } from '../../services/application/AvailabilityCalculator';
import type { AvailabilityCheckResult } from '../../types/availability.types';
import { HealthIndicator } from '../../components/health/HealthIndicator';
import { AppButton } from '../../components/primitives/AppButton';
import { AppInput } from '../../components/primitives/AppInput';

export const AvailabilitySimulator: React.FC = () => {
  const { workingHours, blockedDates, slotCapacity } = useAvailability();
  const [simDate, setSimDate] = useState<string>('2026-08-10');
  const [result, setResult] = useState<AvailabilityCheckResult | null>(null);

  const handleSimulate = () => {
    if (!slotCapacity) return;
    const res = AvailabilityCalculator.calculate(simDate, workingHours, blockedDates, slotCapacity);
    setResult(res);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Live Availability Engine Simulator</h1>
            <HealthIndicator status="Healthy" label="Single Source of Truth Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Simulate real-time booking slot availability for any target date to verify blackout and capacity rules.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Controls Panel */}
        <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <span>⚙️</span> Select Target Booking Date
          </h3>

          <div className="space-y-3">
            <AppInput
              label="Target Date (YYYY-MM-DD)"
              placeholder="e.g. 2026-08-10"
              value={simDate}
              onChange={(e) => setSimDate(e.target.value)}
            />

            <AppButton variant="primary" size="md" className="w-full mt-2" onClick={handleSimulate}>
              ⚡ Execute Availability Calculation Pipeline
            </AppButton>
          </div>
        </div>

        {/* Output Panel */}
        <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>📊</span> Real-Time Slot Capacity Output
            </h3>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
              SLOT ENGINE
            </span>
          </div>

          {result ? (
            <div className="space-y-3">
              {!result.isDateAvailable ? (
                <div className="bg-rose-500/10 border border-rose-500/30 p-4 rounded-xl text-rose-400 text-xs font-bold">
                  ❌ Date Unavailable: {result.reasonIfNotAvailable}
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-emerald-400 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                    ✅ Date is Open for Appointments
                  </div>
                  {result.slots.map((s, idx) => (
                    <div
                      key={idx}
                      className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex justify-between items-center text-xs"
                    >
                      <span className="font-mono text-cyan-400 font-bold">{s.slotTime}</span>
                      {s.isAvailable ? (
                        <span className="text-emerald-400 font-bold">
                          {s.remainingCapacity} Slots Available
                        </span>
                      ) : (
                        <span className="text-rose-400 text-[11px] font-bold">
                          {s.unavailabilityReason}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 text-center border border-dashed border-zinc-800 rounded-xl text-xs text-zinc-500">
              Click &quot;Execute Availability Calculation Pipeline&quot; to test real-time slot generation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
