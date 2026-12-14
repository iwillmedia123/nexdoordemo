import { useState } from 'react';
import { MoreHorizontal, Eye, Edit3, Trash2 } from 'lucide-react';

export interface RowActionMenuProps<T> {
  row: T;
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
}

export function RowActionMenu<T>({ row, onView, onEdit, onDelete }: RowActionMenuProps<T>) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
        aria-label="Row Actions"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-1 w-36 rounded-lg border border-slate-200 bg-white shadow-lg z-30 p-1 space-y-0.5 text-xs text-slate-700 animate-in fade-in-50 zoom-in-95"
          onClick={(e) => e.stopPropagation()}
        >
          {onView && (
            <button
              onClick={() => {
                setOpen(false);
                onView(row);
              }}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-slate-700 hover:bg-slate-100 transition"
            >
              <Eye className="h-3.5 w-3.5 text-slate-500" /> View
            </button>
          )}
          {onEdit && (
            <button
              onClick={() => {
                setOpen(false);
                onEdit(row);
              }}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-slate-700 hover:bg-slate-100 transition"
            >
              <Edit3 className="h-3.5 w-3.5 text-slate-500" /> Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => {
                setOpen(false);
                onDelete(row);
              }}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-rose-600 hover:bg-rose-50 transition"
            >
              <Trash2 className="h-3.5 w-3.5 text-rose-600" /> Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
}
