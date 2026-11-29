import React, { useState } from 'react';
import {
  LayoutDashboard, Sparkles, Inbox, Users, Briefcase, Contact,
  Package, ShoppingCart, Receipt, UserCheck, Workflow, LayoutTemplate,
  BarChart3, BookOpen, CreditCard, Settings, LogOut, X, ChevronDown, Check, Building2
} from 'lucide-react';
import { Page } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { NexusLogo } from '../common/NexusLogo';

interface SidebarProps {
  activePage: Page;
  setPage: (p: Page) => void;
  isOpen: boolean;
  setIsOpen: (o: boolean) => void;
}

interface NavItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  page: Page;
  activePage: Page;
  setPage: (p: Page) => void;
  badge?: string | number;
  badgeVariant?: 'purple' | 'warning' | 'default';
}

const NavItem: React.FC<NavItemProps> = ({
  icon: Icon,
  label,
  page,
  activePage,
  setPage,
  badge,
  badgeVariant = 'default',
}) => {
  const isActive = activePage === page || (page === 'automations' && activePage === 'workflow-builder');

  return (
    <button
      onClick={() => setPage(page)}
      className={`w-full group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
        isActive
          ? 'bg-[#8B5CF6]/15 text-[#F8FAFC] border border-[#8B5CF6]/30 shadow-sm'
          : 'text-[#9292A5] hover:bg-[#171522] hover:text-[#F8FAFC] border border-transparent'
      }`}
    >
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-gradient-to-b from-[#8B5CF6] to-[#A855F7] rounded-r-full" />
      )}

      <div className="flex items-center gap-2.5 min-w-0">
        <Icon
          className={`w-4 h-4 shrink-0 transition-colors ${
            isActive ? 'text-[#A855F7]' : 'text-[#9292A5] group-hover:text-[#F8FAFC]'
          }`}
        />
        <span className="tracking-tight truncate">{label}</span>
      </div>

      {badge !== undefined && (
        <span
          className={`px-1.5 py-0.5 text-[10px] font-mono rounded-md font-semibold shrink-0 ${
            isActive || badgeVariant === 'purple'
              ? 'bg-[#8B5CF6]/20 text-[#C084FC]'
              : badgeVariant === 'warning'
              ? 'bg-[#F59E0B]/15 text-[#F59E0B]'
              : 'bg-[#171522] text-[#9292A5] border border-[#272437]'
          }`}
        >
          {badge}
        </span>
      )}
    </button>
  );
};

const WORKSPACES = [
  { id: 'ws-prod', name: 'NexusFlow HQ', plan: 'Enterprise' },
  { id: 'ws-sales', name: 'EMEA Revenue Ops', plan: 'Growth' },
  { id: 'ws-sandbox', name: 'Automation Sandbox', plan: 'Dev' },
];

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setPage, isOpen, setIsOpen }) => {
  const { logout, user } = useAuth();
  const { leads, products, flows } = useData();
  const [wsOpen, setWsOpen] = useState(false);
  const [selectedWs, setSelectedWs] = useState(WORKSPACES[0]);

  const lowStockCount = products.filter((p) => p.stock <= p.lowStockThreshold).length;
  const newLeadsCount = leads.filter((l) => l.status === 'New').length;
  const activeFlowsCount = flows.filter((f) => f.active).length;

  const handleNavClick = (page: Page) => {
    setPage(page);
    setIsOpen(false);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#0B0D16] border-r border-[#272437] flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          {/* Top: Logo + Mobile Close */}
          <div className="flex items-center justify-between px-1 pt-0.5">
            <div className="cursor-pointer" onClick={() => handleNavClick('dashboard')}>
              <NexusLogo size="sm" badge="OS" />
            </div>
            <button
              className="md:hidden text-[#9292A5] hover:text-white p-1.5 rounded-lg hover:bg-[#171522]"
              onClick={() => setIsOpen(false)}
              aria-label="Close Sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Workspace Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setWsOpen(!wsOpen)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#11111B] border border-[#272437] hover:border-[#8B5CF6]/40 flex items-center justify-between transition text-left"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#A855F7] flex items-center justify-center text-white shrink-0 shadow-glow-primary">
                  <Building2 className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#F8FAFC] truncate">
                    {user?.organizationName && selectedWs.id === 'ws-prod'
                      ? user.organizationName
                      : selectedWs.name}
                  </div>
                  <div className="text-[10px] font-mono text-[#9292A5]">{selectedWs.plan} Workspace</div>
                </div>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-[#9292A5] transition-transform ${wsOpen ? 'rotate-180' : ''}`} />
            </button>

            {wsOpen && (
              <div className="absolute left-0 right-0 mt-1.5 z-50 rounded-xl bg-[#171522] border border-[#272437] shadow-card-elevated p-1.5 space-y-0.5">
                {WORKSPACES.map((ws) => (
                  <button
                    key={ws.id}
                    type="button"
                    onClick={() => {
                      setSelectedWs(ws);
                      setWsOpen(false);
                    }}
                    className="w-full px-2.5 py-2 rounded-lg flex items-center justify-between text-xs hover:bg-[#11111B] text-[#F8FAFC] transition"
                  >
                    <div className="text-left">
                      <div className="font-medium">{ws.name}</div>
                      <div className="text-[10px] text-[#9292A5]">{ws.plan}</div>
                    </div>
                    {selectedWs.id === ws.id && <Check className="w-3.5 h-3.5 text-[#8B5CF6]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Sections */}
          <nav className="space-y-4 pt-1">
            <div>
              <div className="px-3 mb-1.5 text-[10px] font-mono font-semibold tracking-wider text-[#9292A5]/70 uppercase">
                Workspace
              </div>
              <div className="space-y-0.5">
                <NavItem icon={LayoutDashboard} label="Dashboard" page="dashboard" activePage={activePage} setPage={handleNavClick} />
                <NavItem icon={Sparkles} label="AI Workspace" page="flow-ai" activePage={activePage} setPage={handleNavClick} badge="AI" badgeVariant="purple" />
              </div>
            </div>

            <div>
              <div className="px-3 mb-1.5 text-[10px] font-mono font-semibold tracking-wider text-[#9292A5]/70 uppercase">
                Customers
              </div>
              <div className="space-y-0.5">
                <NavItem icon={Inbox} label="Inbox" page="inbox" activePage={activePage} setPage={handleNavClick} badge={3} />
                <NavItem icon={Users} label="Leads" page="leads" activePage={activePage} setPage={handleNavClick} badge={newLeadsCount > 0 ? newLeadsCount : undefined} badgeVariant="purple" />
                <NavItem icon={Briefcase} label="CRM" page="sales-pipeline" activePage={activePage} setPage={handleNavClick} />
                <NavItem icon={Contact} label="Contacts" page="customers" activePage={activePage} setPage={handleNavClick} />
              </div>
            </div>

            <div>
              <div className="px-3 mb-1.5 text-[10px] font-mono font-semibold tracking-wider text-[#9292A5]/70 uppercase">
                Operations
              </div>
              <div className="space-y-0.5">
                <NavItem icon={Package} label="Inventory" page="products" activePage={activePage} setPage={handleNavClick} badge={lowStockCount > 0 ? lowStockCount : undefined} badgeVariant="warning" />
                <NavItem icon={ShoppingCart} label="Orders" page="orders" activePage={activePage} setPage={handleNavClick} />
                <NavItem icon={Receipt} label="Finance" page="invoices" activePage={activePage} setPage={handleNavClick} />
                <NavItem icon={UserCheck} label="HR" page="employees" activePage={activePage} setPage={handleNavClick} />
              </div>
            </div>

            <div>
              <div className="px-3 mb-1.5 text-[10px] font-mono font-semibold tracking-wider text-[#9292A5]/70 uppercase">
                Automation
              </div>
              <div className="space-y-0.5">
                <NavItem icon={Workflow} label="Automations" page="automations" activePage={activePage} setPage={handleNavClick} badge={activeFlowsCount} badgeVariant="purple" />
                <NavItem icon={LayoutTemplate} label="Templates" page="templates" activePage={activePage} setPage={handleNavClick} />
              </div>
            </div>

            <div>
              <div className="px-3 mb-1.5 text-[10px] font-mono font-semibold tracking-wider text-[#9292A5]/70 uppercase">
                Intelligence
              </div>
              <div className="space-y-0.5">
                <NavItem icon={BarChart3} label="Analytics" page="analytics" activePage={activePage} setPage={handleNavClick} />
                <NavItem icon={Sparkles} label="FlowAI" page="flow-ai" activePage={activePage} setPage={handleNavClick} />
                <NavItem icon={BookOpen} label="Knowledge Base" page="knowledge-base" activePage={activePage} setPage={handleNavClick} />
              </div>
            </div>

            <div>
              <div className="px-3 mb-1.5 text-[10px] font-mono font-semibold tracking-wider text-[#9292A5]/70 uppercase">
                System
              </div>
              <div className="space-y-0.5">
                <NavItem icon={CreditCard} label="Billing" page="billing" activePage={activePage} setPage={handleNavClick} />
                <NavItem icon={Settings} label="Settings" page="settings" activePage={activePage} setPage={handleNavClick} />
              </div>
            </div>
          </nav>
        </div>

        {/* User Info & Sign Out Footer */}
        <div className="p-3 border-t border-[#272437] bg-[#0B0D16] space-y-2">
          <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-[#11111B] border border-[#272437]">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user?.name || 'User'}
                className="w-8 h-8 rounded-lg object-cover border border-[#8B5CF6]/30 shrink-0 shadow-sm"
              />
            ) : (
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#8B5CF6] to-[#A855F7] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-glow-primary">
                {user?.name?.charAt(0) || 'A'}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-[#F8FAFC] truncate">{user?.name || 'Sanjeev'}</div>
              <div className="text-[10px] text-[#9292A5] truncate">{user?.email || 'nexusflow@gmail.com'}</div>
            </div>
          </div>

          <button
            onClick={() => {
              logout();
              setPage('login');
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#9292A5] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-all"
          >
            <div className="flex items-center gap-2.5">
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </div>
            <span className="text-[10px] font-mono text-[#9292A5]/70 capitalize">{user?.role || 'admin'}</span>
          </button>
        </div>
      </aside>
    </>
  );
};
