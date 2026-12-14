import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  FolderTree,
  Sliders,
  Package,
  Tag,
  Calendar,
  Wand2,
  RefreshCw,
  ClipboardList,
  Settings,
  ShieldCheck,
  Megaphone,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface AdminSidebarProps {
  collapsed?: boolean;
  activePath?: string;
  onNavigate?: (path: string) => void;
  onToggleCollapse?: () => void;
}

export const adminNavGroups: NavGroup[] = [
  {
    title: 'EXECUTIVE',
    items: [{ label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard }],
  },
  {
    title: 'MASTERS',
    items: [
      { label: 'Services Catalog', path: '/admin/services', icon: Layers },
      { label: 'Categories', path: '/admin/categories', icon: FolderTree },
      { label: 'Dynamic Attributes', path: '/admin/attributes', icon: Sliders },
      { label: 'Packages Engine', path: '/admin/packages', icon: Package },
      { label: 'Pricing Matrix', path: '/admin/pricing', icon: Tag },
      { label: 'Availability', path: '/admin/availability', icon: Calendar },
    ],
  },
  {
    title: 'OPERATIONS',
    items: [
      { label: 'Booking Wizard', path: '/admin/booking-wizard', icon: Wand2 },
      { label: 'Order Lifecycle', path: '/admin/orders', icon: RefreshCw },
      { label: 'Operations Queue', path: '/admin/bookings', icon: ClipboardList },
    ],
  },
  {
    title: 'PLATFORM',
    items: [
      { label: 'System Config', path: '/admin/configuration', icon: Settings },
      { label: 'Security & Audit', path: '/admin/security', icon: ShieldCheck },
      { label: 'Communication', path: '/admin/communication', icon: Megaphone },
    ],
  },
];

// Flat list for legacy support
export const adminNavItems: NavItem[] = adminNavGroups.flatMap((group) => group.items);

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  collapsed = false,
  activePath = '/admin',
  onNavigate,
  onToggleCollapse,
}) => {
  const navigate = useNavigate();

  const handleNav = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      navigate(path);
    }
  };

  return (
    <aside
      className={`flex flex-col h-full bg-[#0F172A] border-r border-slate-800 text-slate-300 transition-all duration-300 select-none ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-4">
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center font-bold text-sky-400 text-sm shadow-xs">
              NX
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-wider text-white uppercase text-xs">
                NEXDOOR
              </span>
              <span className="text-[10px] font-semibold tracking-widest uppercase text-slate-400">
                ADMIN PORTAL
              </span>
            </div>
          </div>
        ) : (
          <div className="h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center font-bold text-sky-400 text-sm mx-auto shadow-xs">
            NX
          </div>
        )}

        {!collapsed && (
          <button
            onClick={onToggleCollapse}
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
            title="Collapse Sidebar"
            aria-label="Collapse Sidebar"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5 custom-scrollbar">
        {adminNavGroups.map((group) => (
          <div key={group.title} className="space-y-1">
            {!collapsed && (
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {group.title}
              </div>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                activePath === item.path ||
                (item.path !== '/admin/dashboard' && activePath.startsWith(item.path));
              return (
                <button
                  key={item.path}
                  onClick={() => handleNav(item.path)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-slate-800 text-sky-400 font-semibold border-l-2 border-sky-400 shadow-xs'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom Area: System Status */}
      <div className="border-t border-slate-800/80 p-3.5 bg-[#0B0F19]">
        {!collapsed ? (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-medium text-slate-300">All Systems Operational</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span>v3.0.0-FROZEN</span>
              <span className="text-emerald-400/90 font-semibold">SUPABASE</span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center" title="All Systems Operational — v3.0.0-FROZEN">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
        )}
      </div>

      {/* Expand Button for Collapsed Mode */}
      {collapsed && (
        <div className="border-t border-slate-800 p-2 flex justify-center">
          <button
            onClick={onToggleCollapse}
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
            title="Expand Sidebar"
            aria-label="Expand Sidebar"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}
    </aside>
  );
};
