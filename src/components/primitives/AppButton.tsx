import React from 'react';

export interface AppButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost' | 'icon' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const AppButton = React.forwardRef<HTMLButtonElement, AppButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      className = '',
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-slate-900/10 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 select-none';

    const sizeStyles = {
      sm: 'px-2.5 py-1.5 text-xs gap-1.5',
      md: 'px-3.5 py-2 text-xs gap-2',
      lg: 'px-4.5 py-2.5 text-sm gap-2 font-semibold',
    };

    const variantStyles = {
      primary: 'bg-slate-900 text-white font-semibold hover:bg-slate-800 shadow-xs border border-slate-900',
      secondary: 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-xs hover:text-slate-900',
      danger: 'bg-rose-600 text-white font-semibold hover:bg-rose-700 shadow-xs border border-rose-600',
      success: 'bg-emerald-600 text-white font-semibold hover:bg-emerald-700 shadow-xs border border-emerald-600',
      ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
      icon: 'p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 rounded-lg',
      outline: 'bg-transparent text-slate-700 border border-slate-300 hover:bg-slate-50',
    };

    return (
      <button
        ref={ref}
        type={type}
        className={`${baseStyles} ${variant === 'icon' ? '' : sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent shrink-0" />
            <span>Loading...</span>
          </span>
        ) : (
          <>
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

AppButton.displayName = 'AppButton';
