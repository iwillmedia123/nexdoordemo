import React, { createContext, useContext, useState, useCallback } from 'react';

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
}

export interface NotificationContextType {
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => string;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const MAX_TOASTS = 5;

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>): string => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const newToast: ToastMessage = { ...toast, id };

      setToasts((prev) => {
        const updated = [...prev, newToast];
        if (updated.length > MAX_TOASTS) {
          return updated.slice(updated.length - MAX_TOASTS);
        }
        return updated;
      });

      const autoDismissDuration =
        toast.duration !== undefined
          ? toast.duration
          : toast.type === 'error'
          ? 0 // Error requires manual dismissal
          : toast.type === 'warning'
          ? 7000
          : toast.type === 'info'
          ? 5000
          : 4000;

      if (autoDismissDuration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, autoDismissDuration);
      }

      return id;
    },
    [removeToast]
  );

  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  return (
    <NotificationContext.Provider value={{ toasts, addToast, removeToast, clearToasts }}>
      {children}
      {/* Toast Renderer Container */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start justify-between rounded-xl border p-3.5 shadow-xl backdrop-blur-md text-xs transition-all animate-in slide-in-from-bottom-2 ${
              toast.type === 'success'
                ? 'border-emerald-500/30 bg-emerald-950/80 text-emerald-200'
                : toast.type === 'error'
                ? 'border-rose-500/30 bg-rose-950/80 text-rose-200'
                : toast.type === 'warning'
                ? 'border-amber-500/30 bg-amber-950/80 text-amber-200'
                : toast.type === 'loading'
                ? 'border-cyan-500/30 bg-cyan-950/80 text-cyan-200'
                : 'border-zinc-700 bg-zinc-900/90 text-zinc-200'
            }`}
          >
            <div className="space-y-0.5">
              <div className="font-bold flex items-center gap-1.5">
                <span>
                  {toast.type === 'success'
                    ? '✅'
                    : toast.type === 'error'
                    ? '❌'
                    : toast.type === 'warning'
                    ? '⚠️'
                    : toast.type === 'loading'
                    ? '⏳'
                    : 'ℹ️'}
                </span>
                {toast.title}
              </div>
              {toast.description && <p className="text-[11px] opacity-80">{toast.description}</p>}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-2 rounded p-1 text-zinc-400 hover:text-white transition"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
