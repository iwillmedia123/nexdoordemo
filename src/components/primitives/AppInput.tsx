import React from 'react';

export interface AppInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  helperText,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || (label ? `input_${label.toLowerCase().replace(/\s+/g, '_')}` : undefined);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-zinc-300">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-lg border bg-zinc-900 px-3.5 py-2 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 transition ${
          error
            ? 'border-rose-500/50 focus:ring-rose-500/30'
            : 'border-zinc-800 focus:border-cyan-500 focus:ring-cyan-500/20'
        } ${className}`}
        {...props}
      />
      {error && <span className="text-[11px] font-medium text-rose-400">{error}</span>}
      {!error && helperText && <span className="text-[11px] text-zinc-500">{helperText}</span>}
    </div>
  );
};
