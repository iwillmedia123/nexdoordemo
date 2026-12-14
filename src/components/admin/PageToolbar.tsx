import React, { useState } from 'react';
import { Search, RefreshCw, Download, Filter, Calendar, ArrowUpDown, Plus } from 'lucide-react';

export interface FilterOption {
  key: string;
  label: string;
  options: { label: string; value: string }[];
}

export interface SortOption {
  label: string;
  value: string;
}

export interface PageToolbarProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  searchPlaceholder?: string;
  filters?: FilterOption[];
  onFilterChange?: (filterKey: string, value: string) => void;
  sortOptions?: SortOption[];
  onSortChange?: (sortValue: string) => void;
  dateRange?: string;
  onDateRangeClick?: () => void;
  selectedCount?: number;
  bulkActions?: { label: string; onClick: () => void; danger?: boolean }[];
  onRefresh?: () => void;
  onExportPlaceholder?: () => void;
  primaryCTA?: { label: string; onClick: () => void; icon?: React.ReactNode };
  className?: string;
}

export const PageToolbar: React.FC<PageToolbarProps> = ({
  searchQuery = '',
  onSearchChange,
  searchPlaceholder = 'Search records...',
  filters,
  onFilterChange,
  sortOptions,
  onSortChange,
  dateRange,
  onDateRangeClick,
  selectedCount = 0,
  bulkActions,
  onRefresh,
  onExportPlaceholder,
  primaryCTA,
  className = '',
}) => {
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [activeSort, setActiveSort] = useState<string>('');

  const handleFilterSelect = (key: string, value: string) => {
    setActiveFilters((prev) => ({ ...prev, [key]: value }));
    if (onFilterChange) onFilterChange(key, value);
  };

  const handleSortSelect = (value: string) => {
    setActiveSort(value);
    if (onSortChange) onSortChange(value);
  };

  return (
    <div
      className={`flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between mb-5 ${className}`}
    >
      {/* Left: Search & Select Filters */}
      <div className="flex flex-1 flex-wrap items-center gap-2.5 min-w-0">
        {onSearchChange && (
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20 focus:outline-none transition"
            />
          </div>
        )}

        {filters?.map((filter) => (
          <div key={filter.key} className="relative">
            <select
              value={activeFilters[filter.key] || ''}
              onChange={(e) => handleFilterSelect(filter.key, e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-200 rounded-lg pl-3 pr-8 py-2 text-xs text-slate-700 font-medium hover:bg-slate-100/80 focus:bg-white focus:border-sky-500 focus:outline-none cursor-pointer"
            >
              <option value="">All {filter.label}</option>
              {filter.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <Filter className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
          </div>
        ))}

        {sortOptions && sortOptions.length > 0 && (
          <div className="relative">
            <select
              value={activeSort}
              onChange={(e) => handleSortSelect(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-200 rounded-lg pl-3 pr-8 py-2 text-xs text-slate-700 font-medium hover:bg-slate-100/80 focus:bg-white focus:border-sky-500 focus:outline-none cursor-pointer"
            >
              <option value="">Sort By</option>
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ArrowUpDown className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
          </div>
        )}

        {dateRange !== undefined && (
          <button
            onClick={onDateRangeClick}
            className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 font-medium hover:bg-slate-100 transition"
          >
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <span>{dateRange || 'Date Range'}</span>
          </button>
        )}
      </div>

      {/* Right: Bulk actions, Refresh, Export & Primary CTA */}
      <div className="flex items-center gap-2 flex-wrap justify-end">
        {selectedCount > 0 && bulkActions && (
          <div className="flex items-center gap-2 border-r border-slate-200 pr-3">
            <span className="text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-1 rounded-md">
              {selectedCount} selected
            </span>
            {bulkActions.map((action, idx) => (
              <button
                key={idx}
                onClick={action.onClick}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition shadow-xs ${
                  action.danger
                    ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}

        {onRefresh && (
          <button
            onClick={onRefresh}
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition shadow-xs"
            title="Refresh Data"
            aria-label="Refresh Data"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        )}

        {onExportPlaceholder && (
          <button
            onClick={onExportPlaceholder}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition shadow-xs"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            <span>Export CSV</span>
          </button>
        )}

        {primaryCTA && (
          <button
            onClick={primaryCTA.onClick}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition shadow-xs"
          >
            {primaryCTA.icon || <Plus className="h-3.5 w-3.5" />}
            <span>{primaryCTA.label}</span>
          </button>
        )}
      </div>
    </div>
  );
};
