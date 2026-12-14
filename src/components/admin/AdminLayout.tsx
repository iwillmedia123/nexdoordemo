import React, { useState } from 'react';

export interface AdminLayoutProps {
  children: React.ReactNode;
  activePath?: string;
  onNavigate?: (path: string) => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  children,
  activePath = '/admin',
  onNavigate,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
    { label: 'Services Catalog', path: '/admin/services', icon: '🧹' },
    { label: 'Pricing Matrix', path: '/admin/pricing', icon: '💰' },
    { label: 'Promotions', path: '/admin/promotions', icon: '🎁' },
    { label: 'Availability', path: '/admin/availability', icon: '⏰' },
    { label: 'Bookings', path: '/admin/bookings', icon: '📅' },
    { label: 'Customers', path: '/admin/customers', icon: '👥' },
    { label: 'Settings', path: '/admin/settings', icon: '⚙️' },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-950 text-zinc-100 font-sans">
      {/* Sidebar */}
      <aside
        className={`flex flex-col border-r border-zinc-800 bg-zinc-900/90 transition-all duration-300 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-zinc-800 px-4">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center font-bold text-zinc-950 text-xs">
                NX
              </div>
              <span className="font-bold text-sm tracking-wide bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                NEXDOOR Admin
              </span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition"
          >
            {collapsed ? '➡️' : '⬅️'}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activePath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => onNavigate && onNavigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-lg shadow-cyan-500/5'
                    : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200'
                }`}
              >
                <span className="text-sm">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div className="border-t border-zinc-800 p-3 text-xs text-zinc-500 flex items-center justify-between">
          {!collapsed && <span>v2.5.0-FROZEN</span>}
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Sticky Top Header */}
        <header className="h-16 border-b border-zinc-800 bg-zinc-900/60 backdrop-blur-md px-6 flex items-center justify-between">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span>Admin</span>
            <span>/</span>
            <span className="text-zinc-200 font-semibold uppercase tracking-wider">
              {activePath.split('/').pop() || 'Dashboard'}
            </span>
          </div>

          {/* User Profile Action */}
          <div className="flex items-center gap-4">
            <span className="text-xs text-zinc-400">Environment: <strong className="text-emerald-400 font-mono">SUPABASE_PROD</strong></span>
            <div className="h-8 w-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-xs text-zinc-300">
              AD
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 bg-zinc-950">
          {children}
        </main>
      </div>
    </div>
  );
};
