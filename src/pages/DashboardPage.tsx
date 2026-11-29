import React, { useState, useMemo } from 'react';
import {
  DollarSign, Users, ShoppingCart, Receipt, ArrowUpRight, ArrowDownRight,
  Download, Filter, Sparkles, Plus, Package, Clock, ShieldCheck, Activity,
  Briefcase, CheckCircle2, AlertTriangle, ArrowRight, Zap, TrendingUp,
  Building2, UserPlus, Plug, Sliders, Rocket, Circle, Check
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Card } from '../components/common/Card';
import { MetricCard } from '../components/common/MetricCard';
import { Badge } from '../components/common/Badge';
import { Page, Lead, Order, OnboardingStepId } from '../types';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { formatCurrency, formatDate, exportToCSV } from '../lib/utils';

const revenueMonthlyTrend = [
  { month: 'Jan', revenue: 45000, expenses: 32000, profit: 13000 },
  { month: 'Feb', revenue: 52000, expenses: 34000, profit: 18000 },
  { month: 'Mar', revenue: 61000, expenses: 38000, profit: 23000 },
  { month: 'Apr', revenue: 58000, expenses: 35000, profit: 23000 },
  { month: 'May', revenue: 74000, expenses: 41000, profit: 33000 },
  { month: 'Jun', revenue: 89450, expenses: 45000, profit: 44450 },
];

interface DashboardPageProps {
  setPage: (p: Page) => void;
  onOpenNewLead: () => void;
  onOpenNewProduct: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  setPage,
  onOpenNewLead,
  onOpenNewProduct,
}) => {
  const { user } = useAuth();
  const {
    leads, orders, invoices, products, expenses,
    onboardingSteps, toggleOnboardingStep, completeOnboarding,
  } = useData();

  const completedCount = Object.values(onboardingSteps).filter(Boolean).length;
  const totalStepsCount = 4;
  const completionPct = Math.round((completedCount / totalStepsCount) * 100);
  const isOnboardingComplete = completedCount === totalStepsCount;

  const [viewMode, setViewMode] = useState<'onboarding' | 'dashboard'>(
    isOnboardingComplete ? 'dashboard' : 'onboarding'
  );
  const [chartView, setChartView] = useState<'revenue' | 'netProfit'>('revenue');
  const [timeRange, setTimeRange] = useState<'6M' | 'YTD'>('6M');

  const setupStepsMeta: Array<{
    id: OnboardingStepId;
    stepNum: number;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    actionLabel: string;
    targetPage: Page;
  }> = [
    {
      id: 'workspace',
      stepNum: 1,
      title: 'Create Your Workspace',
      description: 'Configure organization profile, tenant domain, and brand preferences.',
      icon: Building2,
      actionLabel: 'Workspace Settings',
      targetPage: 'settings',
    },
    {
      id: 'team',
      stepNum: 2,
      title: 'Add Your Team',
      description: 'Invite sales executives, finance leads, and operations managers.',
      icon: UserPlus,
      actionLabel: 'Manage Team',
      targetPage: 'employees',
    },
    {
      id: 'tools',
      stepNum: 3,
      title: 'Connect Business Tools',
      description: 'Link Supabase Cloud, WhatsApp, Email, and Gemini FlowAI keys.',
      icon: Plug,
      actionLabel: 'Configure Integrations',
      targetPage: 'settings',
    },
    {
      id: 'modules',
      stepNum: 4,
      title: 'Configure Your Modules',
      description: 'Activate CRM pipelines, inventory thresholds, and visual automations.',
      icon: Sliders,
      actionLabel: 'Open Automations',
      targetPage: 'automations',
    },
  ];

  const totalRevenue = useMemo(() => orders.reduce((acc, o) => acc + o.total, 0), [orders]);
  const totalExpenses = useMemo(() => expenses.reduce((acc, e) => acc + e.amount, 0), [expenses]);
  const netIncome = totalRevenue - totalExpenses;
  const activeLeads = useMemo(() => leads.filter(l => l.status !== 'Closed Lost'), [leads]);
  const totalPipeline = useMemo(() => activeLeads.reduce((s, l) => s + l.value, 0), [activeLeads]);
  const lowStockProducts = useMemo(() => products.filter(p => p.stock <= p.lowStockThreshold), [products]);
  const pendingInvoicesTotal = useMemo(() =>
    invoices.filter(i => i.status === 'Pending' || i.status === 'Overdue').reduce((acc, i) => acc + i.totalAmount, 0),
    [invoices]
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const todayDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleExportSummary = () => {
    const summaryRow = [{
      TotalRevenue: totalRevenue,
      TotalExpenses: totalExpenses,
      NetOperatingMargin: netIncome,
      ActivePipelineValue: totalPipeline,
      ActiveLeadsCount: activeLeads.length,
      LowStockAlerts: lowStockProducts.length,
      PendingReceivables: pendingInvoicesTotal,
      ExportDate: new Date().toISOString(),
    }];
    exportToCSV('NexusFlow_CommandCenter_Snapshot', summaryRow);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* 1. TOP SECTION: Welcome Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-3 border-b border-[#272437]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono text-[#A855F7] bg-[#8B5CF6]/15 px-2.5 py-0.5 rounded-md border border-[#8B5CF6]/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span>{user?.organizationName || 'NexusFlow Enterprise'}</span>
            </span>
            <span className="text-[#272437]">•</span>
            <span className="text-xs font-mono text-[#9292A5]">{todayDate}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
            {viewMode === 'onboarding' ? 'Welcome to NexusFlow 👋' : `${getGreeting()}, ${user?.name?.split(' ')[0] || 'Executive'}`}
          </h1>
          <p className="text-xs text-[#9292A5] mt-1">
            {viewMode === 'onboarding'
              ? 'Connect your business operations and start managing everything from one intelligent workspace.'
              : `Operational telemetry is active. All ${activeLeads.length} active opportunities and catalog buffers are synchronized.`}
          </p>
        </div>

        {/* Mode Switcher + Quick Create Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-1 bg-[#11111B] rounded-xl border border-[#272437] text-xs">
            <button
              onClick={() => setViewMode('onboarding')}
              className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                viewMode === 'onboarding'
                  ? 'bg-[#8B5CF6] text-white shadow-glow-primary'
                  : 'text-[#9292A5] hover:text-[#F8FAFC]'
              }`}
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Setup ({completionPct}%)</span>
            </button>
            <button
              onClick={() => setViewMode('dashboard')}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                viewMode === 'dashboard'
                  ? 'bg-[#8B5CF6] text-white shadow-glow-primary'
                  : 'text-[#9292A5] hover:text-[#F8FAFC]'
              }`}
            >
              Business Dashboard
            </button>
          </div>

          <button
            onClick={() => setPage('flow-ai')}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/25 text-[#A855F7] border border-[#8B5CF6]/30 flex items-center gap-1.5 transition active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#818CF8]" />
            <span>Ask FlowAI</span>
          </button>

          <button
            onClick={onOpenNewLead}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#171522] hover:border-[#8B5CF6]/50 text-[#F8FAFC] border border-[#272437] flex items-center gap-1.5 transition active:scale-95"
          >
            <Plus className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>New Lead</span>
          </button>

          <button
            onClick={onOpenNewProduct}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#171522] hover:border-[#8B5CF6]/50 text-[#F8FAFC] border border-[#272437] flex items-center gap-1.5 transition active:scale-95"
          >
            <Plus className="w-3.5 h-3.5 text-[#818CF8]" />
            <span>Add SKU</span>
          </button>

          <button
            onClick={handleExportSummary}
            className="p-2 rounded-xl bg-[#11111B] hover:border-[#8B5CF6]/40 text-[#9292A5] hover:text-white border border-[#272437] transition"
            title="Export Command Center Snapshot"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ONBOARDING VIEW FOR NEW ORGANIZATIONS */}
      {viewMode === 'onboarding' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Columns: Onboarding Card + Empty State Preview */}
          <div className="lg:col-span-2 space-y-5">
            <Card className="p-6" elevated>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-base font-bold text-[#F8FAFC]">Organization Onboarding Checklist</h2>
                  <p className="text-xs text-[#9292A5] mt-0.5">
                    Complete these 4 steps to unlock automated CRM, Finance, and FlowAI telemetry.
                  </p>
                </div>
                {!isOnboardingComplete && (
                  <button
                    onClick={() => {
                      completeOnboarding();
                      setViewMode('dashboard');
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary hover:opacity-95 transition shrink-0"
                  >
                    Mark All Complete
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {setupStepsMeta.map((step) => {
                  const done = onboardingSteps[step.id];
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.id}
                      className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        done
                          ? 'bg-[#22C55E]/5 border-[#22C55E]/30'
                          : 'bg-[#11111B] border-[#272437] hover:border-[#8B5CF6]/40'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <button
                          type="button"
                          onClick={() => toggleOnboardingStep(step.id)}
                          className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center border transition shrink-0 ${
                            done
                              ? 'bg-[#22C55E] border-[#22C55E] text-white'
                              : 'bg-[#171522] border-[#272437] text-[#9292A5] hover:border-[#8B5CF6]'
                          }`}
                          title={done ? 'Mark incomplete' : 'Mark complete'}
                        >
                          {done ? <Check className="w-4 h-4" /> : <span className="text-xs font-mono">{step.stepNum}</span>}
                        </button>
                        <div>
                          <div className="flex items-center gap-2">
                            <Icon className={`w-4 h-4 ${done ? 'text-[#22C55E]' : 'text-[#A855F7]'}`} />
                            <h3 className={`text-sm font-semibold ${done ? 'text-[#F8FAFC] line-through opacity-80' : 'text-[#F8FAFC]'}`}>
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-xs text-[#9292A5] mt-1">{step.description}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setPage(step.targetPage)}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/50 text-[#F8FAFC] flex items-center gap-1.5 shrink-0 self-start sm:self-center transition"
                      >
                        <span>{step.actionLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#A855F7]" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Attractive Empty State for Incomplete Onboarding */}
            <Card className="p-8 border-dashed border-[#272437] bg-[#11111B]/70 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#A855F7]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#A855F7] mb-4 shadow-glow-primary">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-[#F8FAFC]">
                {isOnboardingComplete
                  ? 'Your Workspace is Ready for Launch'
                  : 'Your Live Business Telemetry Awaits'}
              </h3>
              <p className="text-xs text-[#9292A5] max-w-md mx-auto mt-1.5 mb-5 leading-relaxed">
                {isOnboardingComplete
                  ? 'All setup steps are complete. Switch to the Business Dashboard to monitor revenue, pipeline, and live operations.'
                  : 'Once your team and modules are configured, real-time revenue charts, AI lead scores, and automation logs will populate here.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => setViewMode('dashboard')}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary hover:opacity-95 transition"
                >
                  Open Business Dashboard
                </button>
                <button
                  onClick={() => setPage('workflow-builder')}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/40 text-[#F8FAFC] transition"
                >
                  Build First Automation
                </button>
              </div>
            </Card>
          </div>

          {/* Right Column: Setup Progress Panel */}
          <div className="space-y-5">
            <Card className="p-6" elevated>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#9292A5]">Setup Progress</span>
                <Badge variant={isOnboardingComplete ? 'success' : 'purple'}>
                  {completionPct}% Complete
                </Badge>
              </div>

              <div className="text-3xl font-extrabold text-[#F8FAFC] mb-2">
                {completedCount} <span className="text-base font-normal text-[#9292A5]">of {totalStepsCount} steps</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 rounded-full bg-[#08080D] border border-[#272437] overflow-hidden mb-5">
                <div
                  className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>

              {/* Pending Steps */}
              <div className="space-y-2 mb-5">
                <div className="text-[11px] font-mono uppercase text-[#9292A5]">Pending Steps</div>
                {setupStepsMeta.filter((s) => !onboardingSteps[s.id]).length === 0 ? (
                  <div className="p-3 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/25 text-xs text-[#22C55E] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>All onboarding tasks completed!</span>
                  </div>
                ) : (
                  setupStepsMeta
                    .filter((s) => !onboardingSteps[s.id])
                    .map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#11111B] border border-[#272437] text-xs"
                      >
                        <span className="flex items-center gap-2 text-[#F8FAFC]">
                          <Circle className="w-3 h-3 text-[#F59E0B]" />
                          {s.title}
                        </span>
                        <button
                          onClick={() => toggleOnboardingStep(s.id)}
                          className="text-[11px] text-[#A855F7] hover:underline"
                        >
                          Done
                        </button>
                      </div>
                    ))
                )}
              </div>

              {/* Quick Actions */}
              <div className="space-y-2 mb-5 pt-4 border-t border-[#272437]">
                <div className="text-[11px] font-mono uppercase text-[#9292A5]">Quick Actions</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={onOpenNewLead}
                    className="p-2.5 rounded-xl bg-[#11111B] border border-[#272437] hover:border-[#8B5CF6]/50 text-xs font-medium text-[#F8FAFC] text-left transition"
                  >
                    + Add Lead
                  </button>
                  <button
                    onClick={onOpenNewProduct}
                    className="p-2.5 rounded-xl bg-[#11111B] border border-[#272437] hover:border-[#8B5CF6]/50 text-xs font-medium text-[#F8FAFC] text-left transition"
                  >
                    + Add Product
                  </button>
                  <button
                    onClick={() => setPage('automations')}
                    className="p-2.5 rounded-xl bg-[#11111B] border border-[#272437] hover:border-[#8B5CF6]/50 text-xs font-medium text-[#F8FAFC] text-left transition"
                  >
                    Automations
                  </button>
                  <button
                    onClick={() => setPage('leads')}
                    className="p-2.5 rounded-xl bg-[#11111B] border border-[#272437] hover:border-[#8B5CF6]/50 text-xs font-medium text-[#F8FAFC] text-left transition"
                  >
                    CRM Leads
                  </button>
                </div>
              </div>

              {/* Business Benefits */}
              <div className="pt-4 border-t border-[#272437] space-y-2">
                <div className="text-[11px] font-mono uppercase text-[#9292A5]">Business Benefits</div>
                <ul className="space-y-2 text-xs text-[#9292A5]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <span>Unified CRM, ERP, Finance &amp; HR data</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <span>AI-powered lead scoring &amp; forecasting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <span>Visual no-code workflow automation</span>
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <>
          {/* Low Stock Proactive Banner (from remote – useful contextual insight) */}
          {lowStockProducts.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-between gap-3 text-xs text-[#F59E0B]">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>
                  <strong>Inventory Warning:</strong> {lowStockProducts.length} hardware SKU(s) fallen below safety stock threshold buffer ({lowStockProducts.map(p => p.name).join(', ')}).
                </span>
              </div>
              <button
                onClick={() => setPage('products')}
                className="px-3 py-1 rounded-lg bg-[#F59E0B]/20 hover:bg-[#F59E0B]/30 text-[#F59E0B] font-semibold text-xs border border-[#F59E0B]/30 transition shrink-0"
              >
                Review Catalog
              </button>
            </div>
          )}

          {/* 2. REFINED KPI METRIC CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Recorded Revenue"
              value={formatCurrency(totalRevenue)}
              change="+14.2%"
              isPositive={true}
              icon={DollarSign}
              subtitle={`${orders.length} fulfilled client orders`}
              trendLabel="vs last month"
              badge="ARR Active"
            />
            <MetricCard
              title="Active Deal Pipeline"
              value={formatCurrency(totalPipeline)}
              change="+8.1%"
              isPositive={true}
              icon={Users}
              subtitle={`${activeLeads.length} prospects in active stages`}
              trendLabel="76% win rate"
            />
            <MetricCard
              title="Warehouse Buffers"
              value={`${products.length} Items`}
              change={lowStockProducts.length > 0 ? `${lowStockProducts.length} alerts` : 'Optimal'}
              isPositive={lowStockProducts.length === 0}
              icon={Package}
              subtitle={lowStockProducts.length > 0 ? 'Safety buffer alerts' : 'All buffer limits healthy'}
              trendLabel="Continuous sync"
            />
            <MetricCard
              title="Pending Receivables"
              value={formatCurrency(pendingInvoicesTotal)}
              change="+5.3%"
              isPositive={true}
              icon={Receipt}
              subtitle={`${invoices.filter(i => i.status === 'Pending').length} invoices awaiting payment`}
              trendLabel="Dunning active"
            />
          </div>

          {/* 3. ASYMMETRIC BENTO GRID: REVENUE HERO + BUSINESS HEALTH */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Hero Revenue Performance Card (2 Cols) */}
            <Card className="lg:col-span-2 p-6 flex flex-col justify-between relative overflow-hidden" elevated glowTop>
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white tracking-tight">Revenue Performance Trajectory</h3>
                      <Badge variant="purple" dot>Telemetry Live</Badge>
                    </div>
                    <p className="text-xs text-[#9292A5] mt-0.5">
                      Monthly gross billings trajectory vs reconciled operating expenditures
                    </p>
                  </div>

                  {/* View Switcher Pill */}
                  <div className="flex items-center p-1 bg-[#08080D] rounded-xl border border-[#272437] text-xs">
                    <button
                      onClick={() => setChartView('revenue')}
                      className={`px-3 py-1 rounded-lg font-medium transition ${
                        chartView === 'revenue'
                          ? 'bg-white/[0.1] text-white shadow-sm'
                          : 'text-[#9292A5] hover:text-white'
                      }`}
                    >
                      Gross Revenue
                    </button>
                    <button
                      onClick={() => setChartView('netProfit')}
                      className={`px-3 py-1 rounded-lg font-medium transition ${
                        chartView === 'netProfit'
                          ? 'bg-white/[0.1] text-white shadow-sm'
                          : 'text-[#9292A5] hover:text-white'
                      }`}
                    >
                      Operating Profit
                    </button>
                  </div>
                </div>

                {/* Area Chart Container */}
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueMonthlyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorHeroRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorHeroProfit" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22C55E" stopOpacity={0.35}/>
                          <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                      <XAxis dataKey="month" stroke="#9292A5" fontSize={11} tickLine={false} />
                      <YAxis stroke="#9292A5" fontSize={11} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#11111B',
                          borderColor: '#272437',
                          borderRadius: '12px',
                          boxShadow: '0 8px 32px rgba(0,0,0,0.7)',
                          fontSize: '12px',
                        }}
                        formatter={(value: any) => [formatCurrency(Number(value)), 'Amount']}
                      />
                      <Area
                        type="monotone"
                        dataKey={chartView === 'revenue' ? 'revenue' : 'profit'}
                        stroke={chartView === 'revenue' ? '#8B5CF6' : '#22C55E'}
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill={chartView === 'revenue' ? 'url(#colorHeroRev)' : 'url(#colorHeroProfit)'}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="pt-4 border-t border-[#272437] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#9292A5]">
                <span className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                  <span>Net Operating Margin: <strong className="text-white">{formatCurrency(netIncome)}</strong> (49.6%)</span>
                </span>
                <button
                  onClick={() => setPage('analytics')}
                  className="text-[#A855F7] hover:text-white flex items-center gap-1 font-semibold transition"
                >
                  <span>Explore Analytics Suite</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Card>

            {/* Business Health Scorecard (1 Col) */}
            <Card className="p-6 flex flex-col justify-between" elevated glowTop>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-white tracking-tight">Business Health</h3>
                  <span className="text-xs font-mono font-bold text-[#22C55E] bg-[#22C55E]/10 px-2.5 py-0.5 rounded-full border border-[#22C55E]/25">
                    98.4 Index
                  </span>
                </div>
                <p className="text-xs text-[#9292A5] mb-5">
                  Multi-dimensional telemetry across capital efficiency, deal conversion & supply buffers.
                </p>

                {/* Health Indicators */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#F8FAFC] font-medium">Operating Margin</span>
                      <span className="font-mono text-[#22C55E] font-semibold">49.6%</span>
                    </div>
                    <div className="w-full bg-[#272437] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#22C55E] h-full rounded-full transition-all duration-500" style={{ width: '85%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#F8FAFC] font-medium">Pipeline Coverage</span>
                      <span className="font-mono text-[#8B5CF6] font-semibold">3.8x Target</span>
                    </div>
                    <div className="w-full bg-[#272437] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#8B5CF6] h-full rounded-full transition-all duration-500" style={{ width: '76%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#F8FAFC] font-medium">Order Fulfillment Velocity</span>
                      <span className="font-mono text-[#22C55E] font-semibold">99.1%</span>
                    </div>
                    <div className="w-full bg-[#272437] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#22C55E] h-full rounded-full transition-all duration-500" style={{ width: '99%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#F8FAFC] font-medium">Cash Runway Safety</span>
                      <span className="font-mono text-[#F59E0B] font-semibold">36+ Months</span>
                    </div>
                    <div className="w-full bg-[#272437] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#F59E0B] h-full rounded-full transition-all duration-500" style={{ width: '92%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#272437] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#9292A5]">Audit Compliance:</span>
                  <span className="text-[#22C55E] font-medium flex items-center gap-1 font-mono text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" /> SOC2 Verified
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#171522] border border-[#272437] text-[11px] text-[#9292A5] flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
                  <span>FlowAI: Deal velocity exceeds quarterly target by 18%.</span>
                </div>
              </div>
            </Card>
          </div>

          {/* 4. MAIN OPERATIONAL SPLIT: ACTIVE OPPORTUNITIES & OPERATIONAL STATUS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Active CRM Opportunities */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight">Active Opportunities</h3>
                  <p className="text-xs text-[#9292A5]">High-probability accounts moving through pipeline</p>
                </div>
                <button
                  onClick={() => setPage('sales-pipeline')}
                  className="text-xs text-[#A855F7] hover:text-white font-semibold flex items-center gap-1 transition"
                >
                  <span>Kanban Board</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2.5">
                {leads.slice(0, 4).map((lead) => (
                  <div
                    key={lead.id}
                    className="p-3.5 rounded-xl bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/40 transition flex items-center justify-between group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white group-hover:text-[#A855F7] transition">{lead.name}</span>
                        <span className="text-xs text-[#9292A5]">({lead.company})</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[#9292A5] mt-1 font-mono">
                        <span>{lead.assignedTo || 'Unassigned'}</span>
                        <span>•</span>
                        <Badge variant={lead.status === 'Closed Won' ? 'success' : lead.status === 'Qualified' ? 'purple' : 'info'}>
                          {lead.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-extrabold text-white tabular-nums">
                        {formatCurrency(lead.value)}
                      </div>
                      <span className="text-[11px] font-mono text-[#A855F7] font-semibold">
                        AI: {lead.score}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Operational Status & Recent Orders */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight">Operational Orders & Shipments</h3>
                  <p className="text-xs text-[#9292A5]">Recent client purchase fulfillment & status telemetry</p>
                </div>
                <button
                  onClick={() => setPage('orders')}
                  className="text-xs text-[#A855F7] hover:text-white font-semibold flex items-center gap-1 transition"
                >
                  <span>All Orders ({orders.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2.5">
                {orders.slice(0, 4).map((order) => (
                  <div
                    key={order.id}
                    className="p-3.5 rounded-xl bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/40 transition flex items-center justify-between group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white group-hover:text-[#22C55E] transition">{order.customer}</span>
                        <span className="text-[11px] font-mono text-[#9292A5]">#{order.orderNumber}</span>
                      </div>
                      <p className="text-[11px] text-[#9292A5] mt-0.5 font-mono">
                        {order.items.length} line items • Placed {formatDate(order.date)}
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-extrabold text-white tabular-nums">
                        {formatCurrency(order.total)}
                      </div>
                      <Badge variant={order.status === 'Completed' ? 'success' : order.status === 'Processing' ? 'info' : 'warning'}>
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};
