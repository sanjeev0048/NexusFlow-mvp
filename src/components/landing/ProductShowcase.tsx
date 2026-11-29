import React, { useState } from 'react';
import { 
  Users, DollarSign, Package, Clock, BarChart3, Bot, GitBranch, 
  Sparkles, CheckCircle2, TrendingUp, AlertTriangle, ArrowRight, 
  Terminal, ShieldCheck, Download, Search, ChevronRight, Activity, Receipt
} from 'lucide-react';
import { Page } from '../../types';
import { Badge } from '../common/Badge';

interface ProductShowcaseProps {
  setPage: (p: Page) => void;
}

type ShowcaseTab = 'overview' | 'crm' | 'analytics' | 'inventory' | 'finance' | 'hr' | 'flowai';

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({ setPage }) => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('overview');

  const tabs = [
    { id: 'overview' as const, label: 'Business Overview', icon: Activity },
    { id: 'crm' as const, label: 'CRM Pipeline', icon: Users },
    { id: 'analytics' as const, label: 'Revenue Analytics', icon: BarChart3 },
    { id: 'inventory' as const, label: 'Inventory (ERP)', icon: Package },
    { id: 'finance' as const, label: 'Finance & Ledger', icon: Receipt },
    { id: 'hr' as const, label: 'HR & Attendance', icon: Clock },
    { id: 'flowai' as const, label: 'FlowAI Insights', icon: Bot },
  ];

  return (
    <section id="product-showcase" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <Badge variant="purple" dot>Operating Canvas</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            See NexusFlow in Action
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8]">
            One unified canvas for your entire enterprise operation. Zero fragmented dashboards, zero context switching.
          </p>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-[#818CF8] text-[#080B14] font-bold shadow-glow-primary scale-105'
                    : 'bg-[#101827] text-[#94A3B8] hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Realistic Browser Mockup Shell */}
        <div className="relative rounded-3xl bg-[#101827] border border-white/15 shadow-card-elevated overflow-hidden transition-all duration-300">
          {/* Browser Window Chrome Topbar */}
          <div className="px-5 py-3.5 border-b border-white/[0.08] bg-[#151F32]/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <div className="ml-4 px-3 py-1 rounded-lg bg-[#080B14] border border-white/[0.06] text-[11px] font-mono text-[#94A3B8] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>nexusflow.app/workspace/{activeTab}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#2DD4BF]/10 text-[#2DD4BF] border border-[#2DD4BF]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-ping" />
                POSTGRES RLS ACTIVE
              </span>
              <button
                onClick={() => setPage('dashboard')}
                className="px-3 py-1 rounded-lg bg-[#818CF8]/15 hover:bg-[#818CF8]/25 text-[#818CF8] border border-[#818CF8]/30 text-xs font-semibold flex items-center gap-1 transition"
              >
                <span>Launch Viewport</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Screen Body */}
          <div className="p-6 sm:p-8 bg-[#080B14]/90 min-h-[480px]">
            {/* 1. Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Recorded Revenue (Q2)</div>
                    <div className="text-2xl font-extrabold text-white mt-1 tabular-nums">$89,450.00</div>
                    <div className="text-[11px] text-[#2DD4BF] font-semibold mt-1 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> +14.2% MoM growth
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Active Pipeline</div>
                    <div className="text-2xl font-extrabold text-white mt-1 tabular-nums">$412,000.00</div>
                    <div className="text-[11px] text-[#818CF8] font-semibold mt-1">
                      24 Qualified Accounts
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Warehouse Buffers</div>
                    <div className="text-2xl font-extrabold text-[#2DD4BF] mt-1 tabular-nums">98.4% Health</div>
                    <div className="text-[11px] text-[#94A3B8] mt-1">14 SKUs monitored</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Pending Receivables</div>
                    <div className="text-2xl font-extrabold text-white mt-1 tabular-nums">$24,000.00</div>
                    <div className="text-[11px] text-amber-400 mt-1">Dunning automation live</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2 p-5 rounded-2xl bg-[#101827] border border-white/[0.08] space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">Gross Revenue vs Operating Profit</h4>
                        <p className="text-xs text-[#94A3B8]">Monthly reconciled financial run trajectory</p>
                      </div>
                      <Badge variant="purple">Live Reconciled</Badge>
                    </div>
                    {/* Simulated SVG Bar chart */}
                    <div className="h-44 w-full flex items-end gap-3 pt-4 px-2">
                      {[
                        { month: 'Jan', rev: 45, pr: 13 },
                        { month: 'Feb', rev: 52, pr: 18 },
                        { month: 'Mar', rev: 61, pr: 23 },
                        { month: 'Apr', rev: 58, pr: 23 },
                        { month: 'May', rev: 74, pr: 33 },
                        { month: 'Jun', rev: 89, pr: 44 }
                      ].map((item) => (
                        <div key={item.month} className="flex-1 flex flex-col items-center gap-1.5 group cursor-pointer">
                          <span className="text-[10px] font-mono text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity">
                            ${item.rev}K
                          </span>
                          <div className="w-full flex items-end justify-center gap-1">
                            <div className="w-1/2 bg-[#818CF8] rounded-t-md transition-all group-hover:brightness-110" style={{ height: `${item.rev * 1.5}px` }} />
                            <div className="w-1/2 bg-[#2DD4BF] rounded-t-md transition-all group-hover:brightness-110" style={{ height: `${item.pr * 1.5}px` }} />
                          </div>
                          <span className="text-[11px] font-mono text-slate-400">{item.month}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#101827] border border-white/[0.08] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase font-mono text-white">Operational Feeds</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                        <div className="font-semibold text-white">Deal Closed: $110,000</div>
                        <div className="text-[11px] text-[#2DD4BF]">Apex FinTech enterprise license</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                        <div className="font-semibold text-white">WhatsApp Agent Activated</div>
                        <div className="text-[11px] text-[#94A3B8]">Inbound lead scored 94%</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                        <div className="font-semibold text-white">Stock Buffer Balanced</div>
                        <div className="text-[11px] text-[#94A3B8]">142 units Neural Edge verified</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. CRM Pipeline Tab */}
            {activeTab === 'crm' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Visual Sales Pipeline & Opportunity Kanban</h4>
                    <p className="text-xs text-[#94A3B8]">Automated AI deal win probability, deal stages, and sales rep allocation</p>
                  </div>
                  <Badge variant="accent">24 Active Accounts</Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3.5 rounded-2xl bg-[#101827] border border-white/[0.08] space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-sky-400">
                      <span>QUALIFIED STAGE</span>
                      <span className="text-white">$142,000</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#151F32] border border-white/10 space-y-1">
                      <div className="font-bold text-white text-xs">NovaTech Robotics</div>
                      <div className="text-[11px] text-[#94A3B8]">Contact: Sneha Nair • Rep: Karthik Raj</div>
                      <div className="flex items-center justify-between text-[11px] pt-1">
                        <span className="text-emerald-400 font-mono font-bold">$42,000</span>
                        <span className="text-[#818CF8] font-mono">94% AI Score</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#101827] border border-white/[0.08] space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-amber-400">
                      <span>PROPOSAL REVIEW</span>
                      <span className="text-white">$160,000</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#151F32] border border-white/10 space-y-1">
                      <div className="font-bold text-white text-xs">Quantum Solutions Inc</div>
                      <div className="text-[11px] text-[#94A3B8]">Contact: David Chen • Rep: Sophia</div>
                      <div className="flex items-center justify-between text-[11px] pt-1">
                        <span className="text-emerald-400 font-mono font-bold">$78,000</span>
                        <span className="text-[#818CF8] font-mono">88% AI Score</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#101827] border border-white/[0.08] space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-400">
                      <span>CLOSED WON</span>
                      <span className="text-white">$210,000</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#151F32] border border-emerald-500/30 space-y-1">
                      <div className="font-bold text-white text-xs">Apex FinTech Global</div>
                      <div className="text-[11px] text-[#94A3B8]">Annual Multi-Tenant Node Retainer</div>
                      <div className="flex items-center justify-between text-[11px] pt-1">
                        <span className="text-emerald-400 font-mono font-bold">$110,000</span>
                        <Badge variant="success">Completed</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Multi-Dimensional Financial & Margin Telemetry</h4>
                    <p className="text-xs text-[#94A3B8]">Real-time margin calculation, average deal size trajectory, and cash flow trends</p>
                  </div>
                  <Badge variant="purple">Postgres Time-Series</Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-xs text-[#94A3B8]">Net Operating Margin</div>
                    <div className="text-2xl font-bold text-white mt-1 tabular-nums">49.6%</div>
                    <div className="text-[11px] text-emerald-400 mt-1 font-mono">+6.2% vs previous quarter</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-xs text-[#94A3B8]">Average Contract Value</div>
                    <div className="text-2xl font-bold text-white mt-1 tabular-nums">$34,800</div>
                    <div className="text-[11px] text-[#818CF8] mt-1 font-mono">18 high-tier contracts</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-xs text-[#94A3B8]">Reconciled Cash Runway</div>
                    <div className="text-2xl font-bold text-[#2DD4BF] mt-1 tabular-nums">36 Months</div>
                    <div className="text-[11px] text-[#94A3B8] mt-1 font-mono">Zero external debt</div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Inventory Tab */}
            {activeTab === 'inventory' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Warehouse SKU Telemetry & Safety Buffer Control</h4>
                    <p className="text-xs text-[#94A3B8]">Automatic supplier threshold re-ordering, unit margins, and warehouse logs</p>
                  </div>
                  <Badge variant="accent">SKU Health: 100%</Badge>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/[0.08] text-[#94A3B8] font-mono">
                        <th className="py-2.5">SKU & Product</th>
                        <th className="py-2.5">Category</th>
                        <th className="py-2.5">Current Buffer</th>
                        <th className="py-2.5">Unit Price</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.04]">
                      <tr>
                        <td className="py-3 font-semibold text-white">Nexus Enterprise Node (SKU-NX-01)</td>
                        <td className="py-3 text-[#94A3B8]">Software License</td>
                        <td className="py-3 font-mono text-white">Cloud Unlimited</td>
                        <td className="py-3 font-mono text-white">$4,900 / yr</td>
                        <td className="py-3"><Badge variant="success">Optimal</Badge></td>
                      </tr>
                      <tr>
                        <td className="py-3 font-semibold text-white">Neural Gateway Edge Node (SKU-HW-88)</td>
                        <td className="py-3 text-[#94A3B8]">Hardware Gateway</td>
                        <td className="py-3 font-mono text-white">142 units remaining</td>
                        <td className="py-3 font-mono text-white">$1,250.00</td>
                        <td className="py-3"><Badge variant="success">Buffer Safe</Badge></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 5. Finance Tab */}
            {activeTab === 'finance' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Autonomous Invoicing & Collections Engine</h4>
                    <p className="text-xs text-[#94A3B8]">Itemized tax compliance, accounts receivable, and dunning workflows</p>
                  </div>
                  <Badge variant="success">Collections Rate: 96.8%</Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-xs text-[#94A3B8]">Total Gross Invoiced</div>
                    <div className="text-2xl font-bold text-white mt-1 tabular-nums">$328,500.00</div>
                    <div className="text-[11px] text-[#2DD4BF] mt-1 font-mono">100% Tax Compliant</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-xs text-[#94A3B8]">Pending Receivables</div>
                    <div className="text-2xl font-bold text-amber-300 mt-1 tabular-nums">$24,000.00</div>
                    <div className="text-[11px] text-[#94A3B8] mt-1 font-mono">3 client accounts</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-xs text-[#94A3B8]">Settled This Month</div>
                    <div className="text-2xl font-bold text-emerald-400 mt-1 tabular-nums">$89,450.00</div>
                    <div className="text-[11px] text-[#818CF8] mt-1 font-mono">Direct wire + Razorpay</div>
                  </div>
                </div>
              </div>
            )}

            {/* 6. HR Tab */}
            {activeTab === 'hr' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Workforce Headcount & Shift Punch Attendance</h4>
                    <p className="text-xs text-[#94A3B8]">Real-time clock in/out shift tracking, department directories, and payroll</p>
                  </div>
                  <Badge variant="purple">24 Active Personnel</Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-xs text-[#94A3B8]">Active Clocked In</div>
                    <div className="text-2xl font-bold text-emerald-400 mt-1 tabular-nums">24 / 24 Reps</div>
                    <div className="text-[11px] text-[#94A3B8] mt-1 font-mono">100% Shift Attendance</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-xs text-[#94A3B8]">Monthly Payroll Run</div>
                    <div className="text-2xl font-bold text-white mt-1 tabular-nums">$142,000</div>
                    <div className="text-[11px] text-[#2DD4BF] mt-1 font-mono">Reconciled automated bank file</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#101827] border border-white/[0.08]">
                    <div className="text-xs text-[#94A3B8]">Department Split</div>
                    <div className="text-2xl font-bold text-white mt-1">4 Divisions</div>
                    <div className="text-[11px] text-[#818CF8] mt-1 font-mono">Sales, Eng, HR, Ops</div>
                  </div>
                </div>
              </div>
            )}

            {/* 7. FlowAI Insights Tab */}
            {activeTab === 'flowai' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">FlowAI Natural Language Intelligence Assistant</h4>
                    <p className="text-xs text-[#94A3B8]">Direct Gemini 1.5 Pro inference across all PostgreSQL relational tables</p>
                  </div>
                  <Badge variant="purple" dot>Gemini 1.5 Connected</Badge>
                </div>
                <div className="p-4 rounded-2xl bg-[#151F32] border border-white/10 space-y-3">
                  <div className="text-xs font-mono text-[#818CF8] flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#2DD4BF]" />
                    <span>Query: "Synthesize Q2 revenue trajectory and highlight high-impact accounts"</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#101827] border border-white/[0.06] text-xs text-slate-300 leading-relaxed space-y-2">
                    <p className="font-bold text-[#2DD4BF] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Executive Intelligence Synthesis:
                    </p>
                    <p>• Gross revenue reached <strong>$89,450.00</strong> across 6 fulfilled client contracts (+14.2% MoM growth).</p>
                    <p>• Apex FinTech successfully closed at <strong>$110,000.00</strong>, establishing enterprise reference tier.</p>
                    <p>• <strong>Recommended Action:</strong> NovaTech Robotics (Lead score: 94%) is pending final contract review. Escalate solutions architect Marcus for technical sign-off.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
