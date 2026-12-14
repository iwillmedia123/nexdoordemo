import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  activePath?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, activePath = '/admin' }) => {
  const formattedSegment = (seg: string) =>
    seg
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

  const resolvedItems: BreadcrumbItem[] =
    items && items.length > 0
      ? items
      : [
          { label: 'Admin', path: '/admin' },
          { label: formattedSegment(activePath.split('/').pop() || 'Dashboard') },
        ];

  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500" aria-label="Breadcrumb">
      <Home className="h-3.5 w-3.5 text-slate-400 shrink-0" />
      {resolvedItems.map((item, idx) => {
        const isLast = idx === resolvedItems.length - 1;
        return (
          <React.Fragment key={idx}>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 shrink-0" />
            {isLast ? (
              <span className="font-semibold text-slate-900 truncate max-w-[200px]">
                {item.label}
              </span>
            ) : (
              <span className="text-slate-500 hover:text-slate-900 transition truncate max-w-[150px]">
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
