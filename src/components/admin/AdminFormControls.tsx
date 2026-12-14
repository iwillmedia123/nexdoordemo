import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface FormFieldProps {
  label?: string;
  error?: string;
  helpText?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  helpText,
  required = false,
  children,
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
          <span>{label}</span>
          {required && <span className="text-rose-500 font-bold">*</span>}
        </label>
      )}
      {children}
      {error && <span className="text-xs text-rose-600 font-medium">{error}</span>}
      {helpText && !error && <span className="text-xs text-slate-500">{helpText}</span>}
    </div>
  );
};

export const ValidationMessage: React.FC<{ message?: string; type?: 'error' | 'warning' | 'info' }> = ({
  message,
  type = 'error',
}) => {
  if (!message) return null;
  const color =
    type === 'error'
      ? 'text-rose-600'
      : type === 'warning'
      ? 'text-amber-600'
      : 'text-sky-600';
  return <span className={`text-xs font-medium ${color}`}>{message}</span>;
};

export const FormSection: React.FC<{
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ title, description, children, className = '' }) => {
  return (
    <div className={`space-y-4 border-b border-slate-200 pb-6 mb-6 ${className}`}>
      <div>
        <h3 className="text-sm font-bold text-slate-900">{title}</h3>
        {description && <p className="text-xs text-slate-500">{description}</p>}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
};

export const AdminInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className = '', disabled, ...props }, ref) => {
  return (
    <input
      ref={ref}
      disabled={disabled}
      className={`w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20 focus:outline-none transition disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed ${className}`}
      {...props}
    />
  );
});
AdminInput.displayName = 'AdminInput';

export const Input = AdminInput;

export const AdminSelect = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className = '', children, disabled, ...props }, ref) => {
  return (
    <div className="relative w-full">
      <select
        ref={ref}
        disabled={disabled}
        className={`w-full appearance-none bg-white border border-slate-200 rounded-lg pl-3 pr-8 py-2 text-xs text-slate-900 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20 focus:outline-none transition disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer ${className}`}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
    </div>
  );
});
AdminSelect.displayName = 'AdminSelect';

export const Select = AdminSelect;

export const AdminTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className = '', rows = 3, disabled, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      rows={rows}
      disabled={disabled}
      className={`w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20 focus:outline-none transition disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed ${className}`}
      {...props}
    />
  );
});
AdminTextarea.displayName = 'AdminTextarea';

export const Textarea = AdminTextarea;

export interface AdminSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export const AdminSwitch: React.FC<AdminSwitchProps> = ({ checked, onChange, label, disabled = false }) => {
  return (
    <label className={`inline-flex items-center gap-2.5 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/20 ${
          checked ? 'bg-slate-900' : 'bg-slate-300'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
            checked ? 'translate-x-4.5' : 'translate-x-0.5'
          }`}
        />
      </button>
      {label && <span className="text-xs font-medium text-slate-700">{label}</span>}
    </label>
  );
};

export const Switch = AdminSwitch;

export const Checkbox: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}> = ({ checked, onChange, label, disabled = false }) => {
  return (
    <label className={`inline-flex items-center gap-2 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => !disabled && onChange(e.target.checked)}
        className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900/10 cursor-pointer"
      />
      {label && <span className="text-xs font-medium text-slate-700">{label}</span>}
    </label>
  );
};

export const Radio: React.FC<{
  checked: boolean;
  onChange: () => void;
  label?: string;
  name?: string;
  disabled?: boolean;
}> = ({ checked, onChange, label, name, disabled = false }) => {
  return (
    <label className={`inline-flex items-center gap-2 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <input
        type="radio"
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={() => !disabled && onChange()}
        className="h-4 w-4 border-slate-300 text-slate-900 focus:ring-slate-900/10 cursor-pointer"
      />
      {label && <span className="text-xs font-medium text-slate-700">{label}</span>}
    </label>
  );
};

export const DatePicker: React.FC<{
  value?: string;
  onChange?: (dateStr: string) => void;
  placeholder?: string;
  disabled?: boolean;
}> = ({ value, onChange, placeholder = 'YYYY-MM-DD', disabled = false }) => {
  return (
    <AdminInput
      type="date"
      value={value}
      placeholder={placeholder}
      disabled={disabled}
      onChange={(e) => onChange && onChange(e.target.value)}
    />
  );
};

export const TimePicker: React.FC<{
  value?: string;
  onChange?: (timeStr: string) => void;
  disabled?: boolean;
}> = ({ value, onChange, disabled = false }) => {
  return (
    <AdminInput
      type="time"
      value={value}
      disabled={disabled}
      onChange={(e) => onChange && onChange(e.target.value)}
    />
  );
};

export const MultiSelect: React.FC<{
  options: { label: string; value: string }[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}> = ({ options, selectedValues, onChange, placeholder = 'Select options...' }) => {
  const toggleOption = (val: string) => {
    if (selectedValues.includes(val)) {
      onChange(selectedValues.filter((v) => v !== val));
    } else {
      onChange([...selectedValues, val]);
    }
  };

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap gap-1 p-2 bg-white border border-slate-200 rounded-lg min-h-[38px]">
        {selectedValues.length === 0 ? (
          <span className="text-xs text-slate-400 p-0.5">{placeholder}</span>
        ) : (
          selectedValues.map((val) => {
            const opt = options.find((o) => o.value === val);
            return (
              <span
                key={val}
                className="inline-flex items-center gap-1 bg-slate-100 border border-slate-200 text-slate-700 text-xs px-2 py-0.5 rounded-md font-medium"
              >
                {opt?.label || val}
                <button
                  type="button"
                  onClick={() => toggleOption(val)}
                  className="text-slate-400 hover:text-slate-600 font-bold"
                >
                  ×
                </button>
              </span>
            );
          })
        )}
      </div>
      <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto p-1 border border-slate-100 rounded-md bg-slate-50">
        {options.map((opt) => {
          const isSelected = selectedValues.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggleOption(opt.value)}
              className={`text-xs px-2 py-1 rounded-md text-left transition ${
                isSelected
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
