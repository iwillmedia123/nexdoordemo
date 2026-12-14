import React from 'react';
import type { PaginationState } from './datatable.types';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

export interface PaginationProps {
  pagination?: PaginationState;
  onPageChange?: (pageIndex: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  pagination,
  onPageChange,
  onPageSizeChange,
}) => {
  if (!pagination) return null;

  const { pageIndex, pageSize, totalRecords } = pagination;
  const totalPages = Math.ceil(totalRecords / pageSize) || 1;
  const startRecord = pageIndex * pageSize + 1;
  const endRecord = Math.min((pageIndex + 1) * pageSize, totalRecords);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-500">
      <div className="flex items-center gap-2">
        <span>Show</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange && onPageSizeChange(Number(e.target.value))}
          className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 focus:outline-none cursor-pointer"
        >
          {[10, 25, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size} rows
            </option>
          ))}
        </select>
        <span>
          Showing <strong className="text-slate-900">{totalRecords > 0 ? startRecord : 0}</strong> to{' '}
          <strong className="text-slate-900">{endRecord}</strong> of{' '}
          <strong className="text-slate-900">{totalRecords}</strong> entries
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPageChange && onPageChange(0)}
          disabled={pageIndex === 0}
          className="rounded-lg p-1.5 border border-slate-200 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition shadow-xs"
          title="First Page"
        >
          <ChevronsLeft className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onPageChange && onPageChange(pageIndex - 1)}
          disabled={pageIndex === 0}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 border border-slate-200 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition shadow-xs"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Previous
        </button>
        <span className="px-2 font-semibold text-slate-700">
          Page {pageIndex + 1} of {totalPages}
        </span>
        <button
          onClick={() => onPageChange && onPageChange(pageIndex + 1)}
          disabled={pageIndex >= totalPages - 1}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 border border-slate-200 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition shadow-xs"
        >
          Next <ChevronRight className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onPageChange && onPageChange(totalPages - 1)}
          disabled={pageIndex >= totalPages - 1}
          className="rounded-lg p-1.5 border border-slate-200 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition shadow-xs"
          title="Last Page"
        >
          <ChevronsRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
