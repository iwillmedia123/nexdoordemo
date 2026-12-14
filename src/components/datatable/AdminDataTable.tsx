import React, { useState } from 'react';
import type { AdminDataTableProps } from './datatable.types';
import { TableHeader } from './TableHeader';
import { RowActionMenu } from './RowActionMenu';
import { Pagination } from './Pagination';
import { EmptyState } from '../feedback/EmptyState';
import { ErrorState } from '../feedback/ErrorState';
import { AppInput } from '../primitives/AppInput';
import { AppButton } from '../primitives/AppButton';
import { Trash2, RefreshCw } from 'lucide-react';

export function AdminDataTable<T>({
  data,
  columns,
  keyExtractor,
  isLoading = false,
  error = null,
  pagination,
  onPageChange,
  onPageSizeChange,
  sortState,
  onSort,
  searchValue = '',
  onSearchChange,
  onRowClick,
  onRowView,
  onRowEdit,
  onRowDelete,
  onRefresh,
  onBulkDelete,
  enableSelection = false,
  selectedIds = [],
  onSelectionChange,
}: AdminDataTableProps<T>) {
  const [internalSelected, setInternalSelected] = useState<string[]>(selectedIds);

  const activeSelected = onSelectionChange ? selectedIds : internalSelected;

  const updateSelection = (ids: string[]) => {
    setInternalSelected(ids);
    if (onSelectionChange) onSelectionChange(ids);
  };

  const allSelected = data.length > 0 && data.every((item) => activeSelected.includes(keyExtractor(item)));

  const handleToggleSelectAll = () => {
    if (allSelected) {
      updateSelection([]);
    } else {
      updateSelection(data.map(keyExtractor));
    }
  };

  const handleToggleSelectRow = (id: string) => {
    if (activeSelected.includes(id)) {
      updateSelection(activeSelected.filter((item) => item !== id));
    } else {
      updateSelection([...activeSelected, id]);
    }
  };

  if (error) {
    return <ErrorState message={error} onRetry={onRefresh} />;
  }

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden space-y-0">
      {/* Table Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-3.5 sm:p-4 border-b border-slate-200 gap-3 bg-slate-50/70">
        <div className="w-full sm:w-72">
          <AppInput
            placeholder="Search records..."
            value={searchValue}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {activeSelected.length > 0 && onBulkDelete && (
            <AppButton
              variant="danger"
              size="sm"
              leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              onClick={() => onBulkDelete(activeSelected)}
            >
              Delete ({activeSelected.length})
            </AppButton>
          )}
          {onRefresh && (
            <AppButton
              variant="secondary"
              size="sm"
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              onClick={onRefresh}
            >
              Refresh
            </AppButton>
          )}
        </div>
      </div>

      {/* Main Table Body Container */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs text-slate-700">
          <TableHeader
            columns={columns}
            sortState={sortState}
            onSort={(colId) => {
              if (onSort) {
                const nextDir =
                  sortState?.columnId === colId && sortState.direction === 'asc' ? 'desc' : 'asc';
                onSort(colId, nextDir);
              }
            }}
            enableSelection={enableSelection}
            allSelected={allSelected}
            onToggleSelectAll={handleToggleSelectAll}
          />
          <tbody className="divide-y divide-slate-100 bg-white font-medium">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={idx} className="animate-pulse">
                  {enableSelection && <td className="p-4 text-center">⏳</td>}
                  {columns.map((c) => (
                    <td key={c.id} className="p-4">
                      <div className="h-3.5 bg-slate-200 rounded w-3/4" />
                    </td>
                  ))}
                  <td className="p-4 text-right">
                    <div className="h-3.5 bg-slate-200 rounded w-1/2 ml-auto" />
                  </td>
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (enableSelection ? 2 : 1)} className="p-8">
                  <EmptyState />
                </td>
              </tr>
            ) : (
              data.map((row) => {
                const key = keyExtractor(row);
                const isSelected = activeSelected.includes(key);

                return (
                  <tr
                    key={key}
                    onClick={() => onRowClick && onRowClick(row)}
                    className={`transition hover:bg-slate-50/80 ${
                      isSelected ? 'bg-sky-50/50' : ''
                    } ${onRowClick ? 'cursor-pointer' : ''}`}
                  >
                    {enableSelection && (
                      <td className="px-4 py-3 text-center" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelectRow(key)}
                          className="h-3.5 w-3.5 rounded border-slate-300 text-slate-900 focus:ring-slate-900/10 cursor-pointer"
                        />
                      </td>
                    )}
                    {columns
                      .filter((col) => col.visible !== false)
                      .map((col) => (
                        <td key={col.id} className="px-4 py-3 text-slate-800 font-medium">
                          {col.cell ? col.cell(row) : (row as Record<string, unknown>)[col.accessorKey as string] as React.ReactNode}
                        </td>
                      ))}
                    <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <RowActionMenu
                        row={row}
                        onView={onRowView}
                        onEdit={onRowEdit}
                        onDelete={onRowDelete}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      <Pagination
        pagination={pagination}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </div>
  );
}
