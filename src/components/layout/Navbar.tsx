import React, { useState } from 'react';
import {
  Menu, Search, Bell, Clock, ChevronDown, Settings, CreditCard, LogOut, Sparkles, AlertTriangle, Users,
} from 'lucide-react';
import { Page } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

interface NavbarProps {
  toggleSidebar: () => void;
  setPage?: (p: Page) => void;
  onOpenCommandPalette?: () => void;
  theme?: 'light' | 'dark';
  setTheme?: (t: 'light' | 'dark') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  toggleSidebar,
  setPage,
  onOpenCommandPalette,
  theme,
  setTheme,
}) => {
  const { user, logout } = useAuth();
  const { currentAttendance, toggleCheckIn, products, leads, flows } = useData();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isCheckedIn = !!currentAttendance?.checkIn && !currentAttendance?.checkOut;
  const lowStockCount = products.filter((p) => p.stock <= p.lowStockThreshold).length;
  const newLeadsCount = leads.filter((l) => l.status === 'New').length;
  const activeFlowsCount = flows.filter((f) => f.active).length;

  const userAvatar = user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80';

  return (
    <header className="sticky top-0 z-30 bg-[#08080D]/85 backdrop-blur-md border-b border-[#272437] px-4 md:px-8 py-2.5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 text-[#9292A5] hover:text-white rounded-xl hover:bg-[#171522] transition"
          aria-label="Toggle Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Input */}
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="relative hidden sm:flex items-center w-72 lg:w-96 px-3.5 py-2 bg-[#11111B] border border-[#272437] rounded-xl text-xs text-[#9292A5] hover:border-[#8B5CF6]/50 transition-all shadow-card-subtle group text-left"
        >
          <Search className="w-3.5 h-3.5 text-[#9292A5] mr-2.5 group-hover:text-[#A855F7] transition-colors" />
          <span className="flex-1 truncate">Search leads, automations, inventory, invoices...</span>
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-[#9292A5] bg-[#171522] border border-[#272437] rounded">⌘K</kbd>
        </button>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Attendance Punch */}
        <button
          onClick={toggleCheckIn}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-2 transition active:scale-95 ${
            isCheckedIn
              ? 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/30 hover:bg-[#22C55E]/20'
              : 'bg-[#171522] hover:border-[#8B5CF6]/40 text-[#F8FAFC] border border-[#272437]'
          }`}
          title={isCheckedIn ? 'Click to Clock Out' : 'Click to Clock In for today'}
        >
          <span className={`w-2 h-2 rounded-full ${isCheckedIn ? 'bg-[#22C55E] animate-ping' : 'bg-[#9292A5]'}`} />
          <Clock className="w-3.5 h-3.5 text-[#9292A5]" />
          <span className="hidden sm:inline">{isCheckedIn ? `In: ${currentAttendance.checkIn}` : 'Clock In'}</span>
        </button>

        <div className="h-4 w-[1px] bg-[#272437] mx-1" />

        {/* Notification Panel */}
        <div className="relative">
          <button
            onClick={() => {
              setNotifOpen(!notifOpen);
              setProfileOpen(false);
            }}
            className="relative p-2 text-[#9292A5] hover:text-white rounded-xl hover:bg-[#171522] border border-transparent hover:border-[#272437] transition"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {(lowStockCount > 0 || newLeadsCount > 0) && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#8B5CF6] rounded-full ring-2 ring-[#08080D]" />
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#11111B] border border-[#272437] shadow-card-elevated p-3 z-50 space-y-2">
              <div className="flex items-center justify-between px-1 pb-2 border-b border-[#272437]">
                <span className="text-xs font-semibold text-[#F8FAFC]">Notifications</span>
                <span className="text-[10px] font-mono text-[#A855F7]">Live Workspace</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <button
                  onClick={() => {
                    setPage?.('leads');
                    setNotifOpen(false);
                  }}
                  className="w-full p-2.5 rounded-xl bg-[#171522] hover:border-[#8B5CF6]/40 border border-transparent flex items-start gap-2.5 text-left transition"
                >
                  <Users className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-[#F8FAFC]">{newLeadsCount} New CRM Lead(s)</div>
                    <div className="text-[11px] text-[#9292A5]">Ready for qualification &amp; assignment.</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setPage?.('products');
                    setNotifOpen(false);
                  }}
                  className="w-full p-2.5 rounded-xl bg-[#171522] hover:border-[#F59E0B]/40 border border-transparent flex items-start gap-2.5 text-left transition"
                >
                  <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-[#F8FAFC]">{lowStockCount} Low Stock Alert(s)</div>
                    <div className="text-[11px] text-[#9292A5]">Inventory SKUs below buffer threshold.</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setPage?.('automations');
                    setNotifOpen(false);
                  }}
                  className="w-full p-2.5 rounded-xl bg-[#171522] hover:border-[#22C55E]/40 border border-transparent flex items-start gap-2.5 text-left transition"
                >
                  <Sparkles className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-[#F8FAFC]">{activeFlowsCount} Active Automations</div>
                    <div className="text-[11px] text-[#9292A5]">Workflow definitions enabled in workspace.</div>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Pill with Photo & Fallback */}
        <div className="flex items-center gap-2 pl-1 py-1 pr-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition">
          {!imgError && userAvatar ? (
            <img
              src={userAvatar}
              alt={user?.name || 'User'}
              onError={() => setImgError(true)}
              className="w-7 h-7 rounded-lg object-cover border border-[#8B5CF6]/30 shadow-sm"
            />
          ) : (
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#8B5CF6] to-[#A855F7] text-white flex items-center justify-center font-bold text-xs shadow-sm">
              {user?.name?.charAt(0) || 'A'}
            </div>
          )}
          <div className="hidden lg:block text-left pr-1">
            <div className="text-xs font-semibold text-[#F8FAFC] leading-tight">{user?.name || 'Sanjeev'}</div>
            {user?.role && <div className="text-[10px] font-mono text-[#9292A5] capitalize">{user?.role}</div>}
          </div>
        </div>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 pl-1.5 py-1 pr-2.5 rounded-xl bg-[#11111B] border border-[#272437] hover:border-[#8B5CF6]/40 transition"
          >
            {!imgError && userAvatar ? (
              <img
                src={userAvatar}
                alt={user?.name || 'User'}
                className="w-7 h-7 rounded-lg object-cover border border-[#8B5CF6]/40 shadow-glow-primary"
              />
            ) : (
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#8B5CF6] to-[#A855F7] text-white flex items-center justify-center font-bold text-xs shadow-glow-primary">
                {user?.name?.charAt(0) || 'A'}
              </div>
            )}
            <div className="hidden lg:block text-left pr-1">
              <div className="text-xs font-semibold text-[#F8FAFC] leading-tight">{user?.name || 'Sanjeev'}</div>
              <div className="text-[10px] text-[#9292A5] font-mono capitalize">{user?.role || 'Admin'}</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#9292A5] hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#11111B] border border-[#272437] shadow-card-elevated p-1.5 z-50 space-y-0.5 text-xs">
              <button
                onClick={() => {
                  setPage?.('settings');
                  setProfileOpen(false);
                }}
                className="w-full px-3 py-2 rounded-xl flex items-center gap-2 text-[#F8FAFC] hover:bg-[#171522] transition"
              >
                <Settings className="w-3.5 h-3.5 text-[#9292A5]" />
                <span>Workspace Settings</span>
              </button>
              <button
                onClick={() => {
                  setPage?.('billing');
                  setProfileOpen(false);
                }}
                className="w-full px-3 py-2 rounded-xl flex items-center gap-2 text-[#F8FAFC] hover:bg-[#171522] transition"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#9292A5]" />
                <span>Billing &amp; Flow Quota</span>
              </button>
              <div className="h-[1px] bg-[#272437] my-1" />
              <button
                onClick={() => {
                  logout();
                  setPage?.('login');
                  setProfileOpen(false);
                }}
                className="w-full px-3 py-2 rounded-xl flex items-center gap-2 text-[#EF4444] hover:bg-[#EF4444]/10 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
