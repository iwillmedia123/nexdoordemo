import React, { useEffect } from 'react';
import type { DrawerPanelProps } from './drawer.types';
import { StatusBadge } from '../admin/StatusBadge';
import { X } from 'lucide-react';

export const DrawerHeader: React.FC<{
  title: string;
  subtitle?: string;
  onClose: () => void;
  badge?: React.ReactNode;
}> = ({ title, subtitle, onClose, badge }) => (
  <div className="flex flex-col border-b border-slate-200 p-4 sm:p-5 bg-white gap-2">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 min-w-0">
        <h3 className="text-base font-bold text-slate-900 truncate">{title}</h3>
        {badge}
      </div>
      <button
        onClick={onClose}
        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
        aria-label="Close Drawer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
    {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
  </div>
);

export const DrawerTabs: React.FC<{
  tabs: { id: string; label: string; badge?: string | number }[];
  activeTabId?: string;
  onTabChange?: (id: string) => void;
}> = ({ tabs, activeTabId, onTabChange }) => (
  <div className="flex items-center gap-1 border-b border-slate-200 px-4 pt-1 bg-white overflow-x-auto">
    {tabs.map((tab) => {
      const isActive = activeTabId === tab.id;
      return (
        <button
          key={tab.id}
          onClick={() => onTabChange && onTabChange(tab.id)}
          className={`px-3 py-2 text-xs font-semibold whitespace-nowrap border-b-2 transition ${
            isActive
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {tab.label}
          {tab.badge !== undefined && (
            <span className="ml-1.5 rounded-full bg-slate-100 border border-slate-200 px-1.5 py-0.5 text-[10px] text-slate-600">
              {tab.badge}
            </span>
          )}
        </button>
      );
    })}
  </div>
);

export const DrawerContent: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => <div className={`flex-1 overflow-y-auto p-4 sm:p-5 text-xs text-slate-700 ${className}`}>{children}</div>;

export const DrawerFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div className={`border-t border-slate-200 p-4 bg-slate-50 flex items-center justify-end gap-2.5 sticky bottom-0 ${className}`}>
    {children}
  </div>
);

export const DrawerPanel: React.FC<DrawerPanelProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  mode = 'view',
  tabs,
  activeTabId,
  onTabChange,
  children,
  footerActions,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs animate-in fade-in"
        onClick={onClose}
      />

      {/* Sliding Drawer Panel */}
      <div className="relative z-50 w-full sm:max-w-xl bg-white border-l border-slate-200 shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
        <DrawerHeader
          title={title}
          subtitle={subtitle}
          onClose={onClose}
          badge={<StatusBadge status={mode === 'view' ? 'info' : mode === 'edit' ? 'warning' : 'active'} customLabel={mode.toUpperCase()} size="xs" />}
        />

        {tabs && tabs.length > 0 && (
          <DrawerTabs tabs={tabs} activeTabId={activeTabId} onTabChange={onTabChange} />
        )}

        <DrawerContent>{children}</DrawerContent>

        {footerActions && <DrawerFooter>{footerActions}</DrawerFooter>}
      </div>
    </div>
  );
};
