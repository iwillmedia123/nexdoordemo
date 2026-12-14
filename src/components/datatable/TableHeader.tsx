import type { ColumnDef, SortState } from './datatable.types';
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

export interface TableHeaderProps<T> {
  columns: ColumnDef<T>[];
  sortState?: SortState;
  onSort?: (columnId: string) => void;
  enableSelection?: boolean;
  allSelected?: boolean;
  onToggleSelectAll?: () => void;
}

export function TableHeader<T>({
  columns,
  sortState,
  onSort,
  enableSelection,
  allSelected,
  onToggleSelectAll,
}: TableHeaderProps<T>) {
  return (
    <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider sticky top-0 z-10">
      <tr>
        {enableSelection && (
          <th className="px-4 py-3.5 w-10 text-center">
            <input
              type="checkbox"
              checked={allSelected || false}
              onChange={onToggleSelectAll}
              className="h-3.5 w-3.5 rounded border-slate-300 text-slate-900 focus:ring-slate-900/10 cursor-pointer"
            />
          </th>
        )}
        {columns
          .filter((col) => col.visible !== false)
          .map((col) => {
            const isSorted = sortState?.columnId === col.id;
            const direction = isSorted ? sortState.direction : null;

            return (
              <th
                key={col.id}
                style={{ width: col.width }}
                className={`px-4 py-3.5 text-left transition select-none ${
                  col.sortable ? 'cursor-pointer hover:text-slate-900' : ''
                }`}
                onClick={() => col.sortable && onSort && onSort(col.id)}
              >
                <div className="flex items-center gap-1.5">
                  <span>{col.header}</span>
                  {col.sortable && (
                    <span className="text-slate-400">
                      {direction === 'asc' ? (
                        <ArrowUp className="h-3 w-3 text-slate-900" />
                      ) : direction === 'desc' ? (
                        <ArrowDown className="h-3 w-3 text-slate-900" />
                      ) : (
                        <ArrowUpDown className="h-3 w-3 opacity-50" />
                      )}
                    </span>
                  )}
                </div>
              </th>
            );
          })}
        <th className="px-4 py-3.5 text-right w-24">Actions</th>
      </tr>
    </thead>
  );
}
