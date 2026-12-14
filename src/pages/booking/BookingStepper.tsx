import React from 'react';
import type { BookingStep } from '../../types/booking.types';
import { BOOKING_STEPS_META } from '../../constants/booking.constants';

export interface BookingStepperProps {
  currentStep: BookingStep;
  onStepClick: (step: BookingStep) => void;
}

export const BookingStepper: React.FC<BookingStepperProps> = ({ currentStep, onStepClick }) => {
  return (
    <div className="flex items-center justify-between border-b border-zinc-800 pb-4 overflow-x-auto gap-2">
      {BOOKING_STEPS_META.map((s) => {
        const isCurrent = s.step === currentStep;
        const isCompleted = s.step < currentStep;

        return (
          <button
            key={s.step}
            onClick={() => onStepClick(s.step as BookingStep)}
            className={`flex items-center gap-2 text-xs font-bold transition-all px-3 py-1.5 rounded-lg whitespace-nowrap ${
              isCurrent
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                : isCompleted
                ? 'text-emerald-400 hover:text-emerald-300'
                : 'text-zinc-500 hover:text-zinc-400'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-mono ${
                isCurrent
                  ? 'bg-cyan-500 text-black'
                  : isCompleted
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-800 text-zinc-400'
              }`}
            >
              {s.step}
            </span>
            <span>{s.title}</span>
          </button>
        );
      })}
    </div>
  );
};
