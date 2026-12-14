import React, { useState } from 'react';
import { useAvailability } from '../../hooks/availability/useAvailability';
import { HealthIndicator } from '../../components/health/HealthIndicator';
import { AppButton } from '../../components/primitives/AppButton';
import { AppInput } from '../../components/primitives/AppInput';
import { ModalDialog } from '../../components/dialog/ModalDialog';
import { StatusBadge } from '../../components/composites/StatusBadge';

export const BlockedDatesPage: React.FC = () => {
  const { blockedDates, createBlockedDate, deleteBlockedDate } = useAvailability();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    date: '2026-09-05',
    reason: 'Staff Training & Inventory Count',
    isFullDay: true,
  });

  const handleCreate = async () => {
    try {
      await createBlockedDate(formData);
      setIsModalOpen(false);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Create blocked date failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Blocked Dates & Holidays</h1>
            <HealthIndicator status="Healthy" label="Blackout Rules Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Prevent customer bookings on public holidays, emergency closures, or scheduled staff retreats.
          </p>
        </div>

        <AppButton variant="primary" onClick={() => setIsModalOpen(true)}>
          ➕ Block New Date
        </AppButton>
      </div>

      <div className="space-y-3">
        {blockedDates.map((b) => (
          <div
            key={b.id}
            className="flex items-center justify-between bg-zinc-900/60 p-4 rounded-xl border border-zinc-800"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-cyan-400">{b.date}</span>
                <StatusBadge status="ARCHIVED" />
              </div>
              <p className="text-xs text-zinc-300 mt-1">{b.reason}</p>
            </div>

            <AppButton variant="danger" size="sm" onClick={() => deleteBlockedDate(b.id)}>
              Unblock Date
            </AppButton>
          </div>
        ))}
      </div>

      <ModalDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Block Booking Date"
        subtitle="Prevent customer bookings for specific dates"
        footer={
          <>
            <AppButton variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </AppButton>
            <AppButton variant="primary" size="sm" onClick={handleCreate}>
              Save Blocked Date
            </AppButton>
          </>
        }
      >
        <div className="space-y-3.5">
          <AppInput
            label="Date to Block (YYYY-MM-DD)"
            placeholder="e.g. 2026-09-05"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
          <AppInput
            label="Reason for Closure"
            placeholder="e.g. Staff Training & Equipment Maintenance"
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          />
        </div>
      </ModalDialog>
    </div>
  );
};
