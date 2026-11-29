import React from 'react';
import { 
  Users, DollarSign, Package, Clock, BarChart3, Bot, GitBranch, 
  Sparkles, CheckCircle2, ArrowRight, ShieldCheck, TrendingUp,
  Receipt, Terminal, Smartphone, Zap, Cpu, Layers
} from 'lucide-react';
import { Badge } from '../common/Badge';

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-28">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="purple" dot>Platform Architecture</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Seven Pillars of Enterprise Execution
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8]">
            Each pillar is deep enough to replace a dedicated SaaS vendor, yet engineered to communicate seamlessly through our single relational engine.
          </p>
        </div>

        {/* Feature 1: Predictive CRM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="w-10 h-10 rounded-xl bg-[#818CF8]/15 border border-[#818CF8]/30 flex items-center justify-center text-[#818CF8]">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#818CF8] font-bold">01 / CRM & PIPELINE</div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Predictive CRM & Omnichannel Lead Scoring
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Track prospects through visual Kanban deal stages with real-time AI win-probability scores. When leads message via WhatsApp or email, they are automatically scored, assigned to reps, and nurtured.
            </p>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>Autonomous AI deal win probability calculated from conversation sentiment</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>1-Click deal conversion to verified client account & invoicing ledger</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>Full customer historical timeline with omnichannel message history</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 rounded-3xl bg-[#101827] border border-white/10 shadow-card-elevated space-y-4">
              <div className="flex items-center justify-between text-xs pb-3 border-b border-white/[0.08]">
                <span className="font-bold text-white font-mono uppercase">Live Deal Kanban</span>
                <span className="text-[#818CF8] font-mono">$412,000 Pipeline</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-[#151F32] border border-white/[0.06] space-y-2">
                  <div className="text-[10px] font-mono text-sky-400 font-bold uppercase">Qualified</div>
                  <div className="p-2.5 rounded-xl bg-[#080B14] border border-white/10 space-y-1">
                    <div className="text-xs font-bold text-white">NovaTech Robotics</div>
                    <div className="text-[11px] text-emerald-400 font-mono">$42,000</div>
                    <Badge variant="purple">94% AI Score</Badge>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#151F32] border border-white/[0.06] space-y-2">
                  <div className="text-[10px] font-mono text-amber-400 font-bold uppercase">Proposal</div>
                  <div className="p-2.5 rounded-xl bg-[#080B14] border border-white/10 space-y-1">
                    <div className="text-xs font-bold text-white">Quantum Labs</div>
                    <div className="text-[11px] text-emerald-400 font-mono">$78,000</div>
                    <Badge variant="purple">88% AI Score</Badge>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#151F32] border border-emerald-500/20 space-y-2 col-span-2 sm:col-span-1">
                  <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Closed Won</div>
                  <div className="p-2.5 rounded-xl bg-[#080B14] border border-emerald-500/30 space-y-1">
                    <div className="text-xs font-bold text-white">Apex FinTech</div>
                    <div className="text-[11px] text-emerald-400 font-mono">$110,000</div>
                    <Badge variant="success">Completed</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2: ERP & Warehouse */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="p-6 rounded-3xl bg-[#101827] border border-white/10 shadow-card-elevated space-y-4">
              <div className="flex items-center justify-between text-xs pb-3 border-b border-white/[0.08]">
                <span className="font-bold text-white font-mono uppercase">Warehouse Buffer Ledger</span>
                <span className="text-[#2DD4BF] font-mono">14 SKUs Balanced</span>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#151F32] border border-white/[0.06] flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">Neural Gateway Edge Node</div>
                    <div className="text-[11px] text-[#94A3B8] font-mono">SKU-HW-88 • Unit Price: $1,250.00</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-white">142 units in stock</div>
                    <Badge variant="success">Safety Buffer Healthy</Badge>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#151F32] border border-amber-500/30 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">Enterprise Optic Transceiver</div>
                    <div className="text-[11px] text-[#94A3B8] font-mono">SKU-OP-12 • Unit Price: $340.00</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-amber-300">4 units remaining</div>
                    <Badge variant="warning">Re-order Triggered</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5 order-1 lg:order-2">
            <div className="w-10 h-10 rounded-xl bg-[#2DD4BF]/15 border border-[#2DD4BF]/30 flex items-center justify-center text-[#2DD4BF]">
              <Package className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#2DD4BF] font-bold">02 / ERP & INVENTORY</div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Warehouse Telemetry & Automated Safety Buffers
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Never experience inventory stockouts or delayed client shipments. Real-time depletion alerts draft vendor purchase orders automatically when stock hits safety thresholds.
            </p>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>Real-time unit profit calculations and wholesale COGS margin tracking</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>Low-stock proactive threshold triggers with Slack and Email notifications</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Feature 3: Finance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="w-10 h-10 rounded-xl bg-[#818CF8]/15 border border-[#818CF8]/30 flex items-center justify-center text-[#818CF8]">
              <Receipt className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#818CF8] font-bold">03 / FINANCIAL OPERATIONS</div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Autonomous Invoicing & Cash Flow Intelligence
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Generate itemized, tax-compliant PDF invoices in seconds. Automated dunning sequences recover overdue receivables without awkward manual emails.
            </p>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>Instant PDF invoice rendering with QR code and online settlement links</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>Categorized expenditure ledger with net operating margin calculations</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 rounded-3xl bg-[#101827] border border-white/10 shadow-card-elevated space-y-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3.5 rounded-2xl bg-[#151F32] border border-white/[0.06]">
                  <div className="text-[10px] text-[#94A3B8] font-mono">Total Invoiced</div>
                  <div className="text-lg font-bold text-white mt-1 tabular-nums">$328,500</div>
                  <div className="text-[10px] text-[#2DD4BF] font-mono mt-0.5">100% Tax Compliant</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#151F32] border border-white/[0.06]">
                  <div className="text-[10px] text-[#94A3B8] font-mono">Collections Rate</div>
                  <div className="text-lg font-bold text-emerald-400 mt-1 tabular-nums">96.8%</div>
                  <div className="text-[10px] text-[#94A3B8] font-mono mt-0.5">Dunning Enabled</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#151F32] border border-white/[0.06]">
                  <div className="text-[10px] text-[#94A3B8] font-mono">Operating Margin</div>
                  <div className="text-lg font-bold text-[#818CF8] mt-1 tabular-nums">48.2%</div>
                  <div className="text-[10px] text-[#818CF8] font-mono mt-0.5">Net Positive</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
