// Enterprise Admin Design Token System
// Target Aesthetic: Premium Enterprise SaaS Admin Panel (Stripe, Linear, Vercel, Supabase, Shopify)

export type AdminStatusVariant =
  | 'active'
  | 'inactive'
  | 'draft'
  | 'published'
  | 'archived'
  | 'pending'
  | 'confirmed'
  | 'completed'
  | 'cancelled'
  | 'failed'
  | 'blocked'
  | 'processing'
  | 'scheduled'
  | 'requires_action'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

export interface StatusStyle {
  label: string;
  bg: string;
  text: string;
  border: string;
  dot: string;
}

export const statusVariantMap: Record<AdminStatusVariant, StatusStyle> = {
  active: {
    label: 'Active',
    bg: 'bg-emerald-50 text-emerald-700',
    text: 'text-emerald-700',
    border: 'border-emerald-200/80',
    dot: 'bg-emerald-500',
  },
  success: {
    label: 'Success',
    bg: 'bg-emerald-50 text-emerald-700',
    text: 'text-emerald-700',
    border: 'border-emerald-200/80',
    dot: 'bg-emerald-500',
  },
  confirmed: {
    label: 'Confirmed',
    bg: 'bg-emerald-50 text-emerald-700',
    text: 'text-emerald-700',
    border: 'border-emerald-200/80',
    dot: 'bg-emerald-500',
  },
  completed: {
    label: 'Completed',
    bg: 'bg-emerald-50 text-emerald-700',
    text: 'text-emerald-700',
    border: 'border-emerald-200/80',
    dot: 'bg-emerald-500',
  },
  published: {
    label: 'Published',
    bg: 'bg-sky-50 text-sky-700',
    text: 'text-sky-700',
    border: 'border-sky-200/80',
    dot: 'bg-sky-500',
  },
  info: {
    label: 'Info',
    bg: 'bg-sky-50 text-sky-700',
    text: 'text-sky-700',
    border: 'border-sky-200/80',
    dot: 'bg-sky-500',
  },
  processing: {
    label: 'Processing',
    bg: 'bg-sky-50 text-sky-700',
    text: 'text-sky-700',
    border: 'border-sky-200/80',
    dot: 'bg-sky-500',
  },
  scheduled: {
    label: 'Scheduled',
    bg: 'bg-sky-50 text-sky-700',
    text: 'text-sky-700',
    border: 'border-sky-200/80',
    dot: 'bg-sky-500',
  },
  pending: {
    label: 'Pending',
    bg: 'bg-amber-50 text-amber-700',
    text: 'text-amber-700',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
  },
  warning: {
    label: 'Warning',
    bg: 'bg-amber-50 text-amber-700',
    text: 'text-amber-700',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
  },
  requires_action: {
    label: 'Requires Action',
    bg: 'bg-amber-50 text-amber-700',
    text: 'text-amber-700',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
  },
  draft: {
    label: 'Draft',
    bg: 'bg-slate-100 text-slate-700',
    text: 'text-slate-700',
    border: 'border-slate-200',
    dot: 'bg-slate-400',
  },
  inactive: {
    label: 'Inactive',
    bg: 'bg-slate-100 text-slate-600',
    text: 'text-slate-600',
    border: 'border-slate-200',
    dot: 'bg-slate-400',
  },
  archived: {
    label: 'Archived',
    bg: 'bg-slate-100 text-slate-600',
    text: 'text-slate-600',
    border: 'border-slate-200',
    dot: 'bg-slate-400',
  },
  cancelled: {
    label: 'Cancelled',
    bg: 'bg-rose-50 text-rose-700',
    text: 'text-rose-700',
    border: 'border-rose-200/80',
    dot: 'bg-rose-500',
  },
  failed: {
    label: 'Failed',
    bg: 'bg-rose-50 text-rose-700',
    text: 'text-rose-700',
    border: 'border-rose-200/80',
    dot: 'bg-rose-500',
  },
  error: {
    label: 'Error',
    bg: 'bg-rose-50 text-rose-700',
    text: 'text-rose-700',
    border: 'border-rose-200/80',
    dot: 'bg-rose-500',
  },
  blocked: {
    label: 'Blocked',
    bg: 'bg-rose-50 text-rose-700',
    text: 'text-rose-700',
    border: 'border-rose-200/80',
    dot: 'bg-rose-500',
  },
};

export const adminTokens = {
  colors: {
    primary: {
      default: '#0F172A',
      hover: '#1E293B',
      accent: '#0284C7',
    },
    background: {
      page: 'bg-slate-50',
      surface: 'bg-white',
      elevated: 'bg-white shadow-xs border border-slate-200',
      sidebar: 'bg-[#0F172A]',
      header: 'bg-white border-b border-slate-200',
    },
    text: {
      primary: 'text-slate-900',
      secondary: 'text-slate-600',
      muted: 'text-slate-400',
      inverse: 'text-white',
    },
    border: {
      default: 'border-slate-200',
      strong: 'border-slate-300',
      dark: 'border-slate-800',
    },
  },
  shadows: {
    xs: 'shadow-xs',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
  },
  radius: {
    sm: 'rounded-md',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
  },
};
