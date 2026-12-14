import React, { useState } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { PageContainer } from './PageContainer';
import { LayoutProvider } from './LayoutContext';
import type { BreadcrumbItem } from './Breadcrumbs';

export interface AdminLayoutProps {
  children: React.ReactNode;
  activePath?: string;
  breadcrumbs?: BreadcrumbItem[];
  isLoading?: boolean;
  onNavigate?: (path: string) => void;
}

export const AdminLayoutContent: React.FC<AdminLayoutProps> = ({
  children,
  activePath = '/admin',
  breadcrumbs,
  isLoading = false,
  onNavigate,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex bg-[#0F172A] border-r border-slate-800 z-30">
        <AdminSidebar
          collapsed={collapsed}
          activePath={activePath}
          onNavigate={onNavigate}
          onToggleCollapse={() => setCollapsed(!collapsed)}
        />
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-50 w-64 bg-[#0F172A] border-r border-slate-800 h-full shadow-2xl">
            <AdminSidebar
              collapsed={false}
              activePath={activePath}
              onNavigate={(path) => {
                setMobileOpen(false);
                if (onNavigate) onNavigate(path);
              }}
              onToggleCollapse={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Content Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50">
        <AdminHeader
          activePath={activePath}
          breadcrumbs={breadcrumbs}
          onToggleMobileNav={() => setMobileOpen(true)}
          onToggleDesktopSidebar={() => setCollapsed(!collapsed)}
        />
        <main className="flex-1 overflow-y-auto bg-slate-50">
          <PageContainer isLoading={isLoading}>{children}</PageContainer>
        </main>
      </div>
    </div>
  );
};

export const AdminLayout: React.FC<AdminLayoutProps> = (props) => {
  return (
    <LayoutProvider>
      <AdminLayoutContent {...props} />
    </LayoutProvider>
  );
};
