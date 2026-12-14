import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';
import { Search, Bell, Sun, Moon, Menu, ChevronDown, User, Shield, LogOut } from 'lucide-react';
import { useTheme } from '../providers/ThemeProvider';
import { useNotification } from '../providers/NotificationProvider';
import { useAuth } from '../providers/AuthProvider';

export interface AdminHeaderProps {
  activePath?: string;
  breadcrumbs?: BreadcrumbItem[];
  onToggleMobileNav?: () => void;
  onToggleDesktopSidebar?: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  activePath = '/admin',
  breadcrumbs,
  onToggleMobileNav,
  onToggleDesktopSidebar,
}) => {
  const { theme, setTheme } = useTheme();
  const { addToast } = useNotification();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const adminEmail = user?.email || 'admin@nexdoor.in';
  const adminRoleLabel = user?.roles[0]?.replace(/_/g, ' ') || 'Super Admin';
  const adminInitials = adminEmail.slice(0, 2).toUpperCase();

  const handleSignOut = async () => {
    setUserMenuOpen(false);
    await signOut();
    addToast({
      type: 'info',
      title: 'Signed Out',
      description: 'Your admin session has been terminated.',
      duration: 3000,
    });
    navigate('/admin/login', { replace: true });
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    addToast({
      type: 'info',
      title: 'Theme Preference Updated',
      description: `Switched to ${nextTheme} mode`,
      duration: 2500,
    });
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20 shadow-xs">
      {/* Left: Mobile Nav Toggle, Sidebar Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          onClick={onToggleMobileNav}
          className="md:hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
          aria-label="Toggle Navigation Drawer"
        >
          <Menu className="h-5 w-5" />
        </button>

        {onToggleDesktopSidebar && (
          <button
            onClick={onToggleDesktopSidebar}
            className="hidden md:flex rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
            aria-label="Toggle Desktop Sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        <div className="hidden sm:flex items-center relative max-w-xs w-full">
          <Search className="absolute left-3 text-slate-400 h-4 w-4 pointer-events-none" />
          <input
            type="text"
            placeholder="Search catalog & records..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20"
          />
        </div>

        <div className="hidden lg:block border-l border-slate-200 pl-4">
          <Breadcrumbs items={breadcrumbs} activePath={activePath} />
        </div>
      </div>

      {/* Right: Environment, Theme, Notifications & User Menu */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Environment Badge */}
        <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[10px] font-semibold text-slate-700 uppercase tracking-wider">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>ENV: SUPABASE_PROD</span>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
          title={`Switch Theme (Current: ${theme})`}
          aria-label="Switch Theme"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-500" />
          ) : (
            <Moon className="h-4 w-4 text-slate-600" />
          )}
        </button>

        {/* Notification Bell */}
        <button
          onClick={() =>
            addToast({
              type: 'info',
              title: 'System Notifications',
              description: 'All system workflows are running normally',
            })
          }
          className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
          title="Notifications"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-sky-500" />
        </button>

        {/* User Profile Menu */}
        <div className="relative border-l border-slate-200 pl-3">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-slate-100 transition focus:outline-none"
          >
            <div className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              {adminInitials}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-900">Admin User</span>
              <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                {adminRoleLabel}
              </span>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 hidden sm:block" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-slate-200 shadow-lg py-1 z-30 text-xs text-slate-700 animate-in fade-in-50 zoom-in-95">
              <div className="px-3 py-2 border-b border-slate-100">
                <p className="font-semibold text-slate-900">Admin User</p>
                <p className="text-[10px] text-slate-500 truncate">{adminEmail}</p>
              </div>
              <button
                onClick={() => setUserMenuOpen(false)}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 text-slate-700"
              >
                <User className="h-3.5 w-3.5 text-slate-400" /> Profile
              </button>
              <button
                onClick={() => {
                  setUserMenuOpen(false);
                  navigate('/admin/security');
                }}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 text-slate-700"
              >
                <Shield className="h-3.5 w-3.5 text-slate-400" /> Security Settings
              </button>
              <div className="border-t border-slate-100 my-1" />
              <button
                onClick={() => {
                  void handleSignOut();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-rose-50 text-rose-600 font-medium"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
