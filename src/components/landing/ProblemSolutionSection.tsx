import React, { useState } from 'react';
import { 
  XCircle, CheckCircle2, AlertTriangle, ArrowRight, Layers, 
  RefreshCw, Database, Users, ShieldAlert, Zap, Sparkles
} from 'lucide-react';
import { Badge } from '../common/Badge';

export const ProblemSolutionSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<'comparison' | 'fragmented' | 'unified'>('comparison');

  const painPoints = [
    {
      title: 'Scattered Business Data Silos',
      desc: 'Customer info is stuck in CRM, inventory is in a spreadsheet, invoices live in a portal, and tickets are buried in email.'
    },
    {
      title: 'Disconnected Teams & Friction',
      desc: 'Sales has no visibility into warehouse stock; finance is out of sync with deals; ops teams copy-paste records manually.'
    },
    {
      title: 'Fragile Zapier & API Glues',
      desc: 'Third-party sync webhooks break silently, causing double charges, dropped leads, and corrupted customer states.'
    },
    {
      title: 'Blind-Spot Financial Visibility',
      desc: 'You only discover actual operating profit weeks after month-end closing, rendering reactive strategic decisions.'
    },
    {
      title: 'Astronomical SaaS Seat Tax',
      desc: 'Paying $80/seat across 6 different tools creates subscription fatigue with 70% of software capabilities left unused.'
    }
  ];

  const solutions = [
    {
      title: 'One Relational Postgres Core',
      desc: 'Single source of truth with multi-tenant Row-Level Security. Every contact, invoice, SKU, and shift shares unified context.'
    },
    {
      title: 'Zero-Latency Cross-Department Sync',
      desc: 'When a deal closes, inventory buffers update instantly, invoices generate automatically, and reps get credited in 0.02s.'
    },
    {
      title: 'Native Autonomous AI Agents',
      desc: 'Gemini 1.5 Pro agents autonomously qualify inbound WhatsApp chats, draft dunning emails, and audit SKU burn rates.'
    },
    {
      title: 'Live Real-Time Operating Margins',
      desc: 'Executive telemetry calculates true gross revenue, expenditures, and cash runway in continuous real-time.'
    },
    {
      title: 'Consolidated Single Platform',
      desc: 'Replace CRM, ERP, Invoicing, Attendance, and AI Copilots with one cohesive operating ecosystem at a fraction of the cost.'
    }
  ];

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden border-t border-b border-white/[0.08] bg-[#0A0E1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge variant="danger" dot>The SaaS Fragmentation Tax</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Your Business Shouldn't Run Across 10 Different Tools.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8]">
            Managing software shouldn't be harder than running your actual business. See how NexusFlow transforms chaos into synchronized velocity.
          </p>

          {/* Toggle View Pills */}
          <div className="pt-4 flex items-center justify-center gap-2">
            <button
              onClick={() => setViewMode('comparison')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                viewMode === 'comparison'
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Side-by-Side Comparison
            </button>
            <button
              onClick={() => setViewMode('fragmented')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                viewMode === 'fragmented'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              The Fragmented Trap
            </button>
            <button
              onClick={() => setViewMode('unified')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                viewMode === 'unified'
                  ? 'bg-[#2DD4BF]/20 text-[#2DD4BF] border border-[#2DD4BF]/30'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              The NexusFlow Architecture
            </button>
          </div>
        </div>

        {/* Side-by-Side Architectural Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Fragmented Reality Column */}
          {(viewMode === 'comparison' || viewMode === 'fragmented') && (
            <div className="p-6 sm:p-8 rounded-3xl bg-[#101827]/70 border border-rose-500/20 space-y-6 relative overflow-hidden backdrop-blur-md">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                    <XCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">The Fragmented Multi-Tool Stack</h3>
                    <p className="text-xs text-[#94A3B8]">Average 8 disconnected subscriptions</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-rose-400 font-bold bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/20">
                  HIGH FRICTION
                </span>
              </div>

              <div className="space-y-4">
                {painPoints.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.04] space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-rose-300">
                      <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-[#94A3B8] pl-5.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NexusFlow Unified Architecture Column */}
          {(viewMode === 'comparison' || viewMode === 'unified') && (
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#151F32] to-[#101827] border border-[#818CF8]/30 shadow-glow-primary space-y-6 relative overflow-hidden backdrop-blur-md">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#818CF8]/15 border border-[#818CF8]/30 flex items-center justify-center text-[#818CF8]">
                    <Sparkles className="w-4 h-4 text-[#2DD4BF]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">The NexusFlow Intelligent Ecosystem</h3>
                    <p className="text-xs text-[#94A3B8]">Unified relational operating layer</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#2DD4BF] font-bold bg-[#2DD4BF]/10 px-2.5 py-1 rounded-full border border-[#2DD4BF]/25">
                  ZERO SILOS
                </span>
              </div>

              <div className="space-y-4">
                {solutions.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#2DD4BF]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-[#94A3B8] pl-5.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
