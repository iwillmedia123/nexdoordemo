import React from 'react';

export interface SelectOption {
  label: string;
  value: string;
}

export interface AppSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

export const AppSelect: React.FC<AppSelectProps> = ({
  label,
  options,
  error,
  className = '',
  id,
  ...props
}) => {
  const selectId = id || (label ? `select_${label.toLowerCase().replace(/\s+/g, '_')}` : undefined);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={selectId} className="text-xs font-semibold text-zinc-300">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`w-full rounded-lg border bg-zinc-900 px-3.5 py-2 text-xs text-zinc-100 focus:outline-none focus:ring-2 transition ${
          error
            ? 'border-rose-500/50 focus:ring-rose-500/30'
            : 'border-zinc-800 focus:border-cyan-500 focus:ring-cyan-500/20'
        } ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-zinc-900 text-zinc-100">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-[11px] font-medium text-rose-400">{error}</span>}
    </div>
  );
};
