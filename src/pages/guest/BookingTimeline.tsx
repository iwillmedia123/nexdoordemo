import React from 'react';
import type { OrderStatus } from '../../types/order-lifecycle.types';

export interface BookingTimelineProps {
  currentStatus: OrderStatus;
}

const GUEST_FSM_STEPS: OrderStatus[] = [
  'BOOKING_CREATED',
  'PAYMENT_PENDING',
  'CONFIRMED',
  'TEAM_ASSIGNED',
  'ON_THE_WAY',
  'ARRIVED',
  'SERVICE_STARTED',
  'SERVICE_COMPLETED',
  'PAYMENT_PENDING_BALANCE',
  'PAYMENT_COMPLETED',
  'CLOSED',
];

export const BookingTimeline: React.FC<BookingTimelineProps> = ({ currentStatus }) => {
  const currentIndex = GUEST_FSM_STEPS.indexOf(currentStatus);

  return (
    <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-3">
      <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Live Service Progress Timeline</h3>
      <div className="flex items-center justify-between overflow-x-auto gap-2 py-2">
        {GUEST_FSM_STEPS.map((status, idx) => {
          const isPassed = idx <= currentIndex;
          const isCurrent = status === currentStatus;

          return (
            <div key={status} className="flex items-center gap-2 flex-shrink-0">
              <div
                className={`w-6 h-6 rounded-full text-[10px] flex items-center justify-center font-mono font-bold ${
                  isCurrent
                    ? 'bg-cyan-500 text-black ring-2 ring-cyan-400/50'
                    : isPassed
                    ? 'bg-emerald-500 text-black'
                    : 'bg-zinc-800 text-zinc-500'
                }`}
              >
                {idx + 1}
              </div>
              <span className={`text-[11px] font-mono ${isCurrent ? 'text-cyan-400 font-bold' : isPassed ? 'text-zinc-200' : 'text-zinc-600'}`}>
                {status}
              </span>
              {idx < GUEST_FSM_STEPS.length - 1 && <span className="text-zinc-700">→</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};
