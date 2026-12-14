import React from 'react';

export type SortDirection = 'asc' | 'desc' | null;

export interface ColumnDef<T> {
  id: string;
  header: string;
  accessorKey?: keyof T;
  cell?: (row: T) => React.ReactNode;
  sortable?: boolean;
  visible?: boolean;
  width?: string;
}

export interface PaginationState {
  pageIndex: number;
  pageSize: number;
  totalRecords: number;
}

export interface SortState {
  columnId: string | null;
  direction: SortDirection;
}

export interface AdminDataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  keyExtractor: (item: T) => string;
  isLoading?: boolean;
  error?: string | null;
  
  // Pagination
  pagination?: PaginationState;
  onPageChange?: (pageIndex: number) => void;
  onPageSizeChange?: (pageSize: number) => void;

  // Sorting
  sortState?: SortState;
  onSort?: (columnId: string, direction: SortDirection) => void;

  // Search & Filtering
  searchValue?: string;
  onSearchChange?: (value: string) => void;

  // Callbacks
  onRowClick?: (row: T) => void;
  onRowView?: (row: T) => void;
  onRowEdit?: (row: T) => void;
  onRowDelete?: (row: T) => void;
  onRefresh?: () => void;
  onBulkDelete?: (selectedIds: string[]) => void;

  // Selection
  enableSelection?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (selectedIds: string[]) => void;
}
