import React, { useState } from 'react';
import { 
  Users, DollarSign, Package, Clock, BarChart3, Bot, GitBranch, 
  Sparkles, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, Layers
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { ThreeBusinessEcosystem } from './ThreeBusinessEcosystem';

const MODULE_DETAILS: Record<string, {
  title: string;
  badge: string;
  headline: string;
  description: string;
  metrics: { label: string; val: string }[];
  keyFeatures: string[];
}> = {
  crm: {
    title: 'Predictive CRM & Sales Pipeline',
    badge: 'Sales Operations',
    headline: 'Autonomous Inbound Scoring & Deal Advancement',
    description: 'Transform incoming prospects across WhatsApp, email, and web into qualified pipeline accounts with AI conversion probabilities and automated sales rep assignment.',
    metrics: [
      { label: 'Active Pipeline', val: '$412,000' },
      { label: 'Win Probability', val: '76.4%' },
      { label: 'High-Intent Leads', val: '24 Accounts' }
    ],
    keyFeatures: [
      'Kanban deal stages with custom stage rules',
      'Instant conversion to verified customer records',
      'Omnichannel touchpoint timeline synchronization'
    ]
  },
  finance: {
    title: 'Autonomous Financial Ledger & Invoicing',
    badge: 'Financial Operations',
    headline: 'Real-Time Capital Telemetry & Collections',
    description: 'Itemized, tax-compliant PDF invoice creation with automated dunning sequences, collections tracking, and categorized expenditure reconciliation.',
    metrics: [
      { label: 'Gross Invoiced', val: '$328,500' },
      { label: 'Collections Rate', val: '96.8%' },
      { label: 'Operating Margin', val: '48.2%' }
    ],
    keyFeatures: [
      '1-Click PDF invoice rendering with settlement QR codes',
      'Automated reminder sequencing for overdue accounts',
      'Real-time burn rate and net cash runway calculation'
    ]
  },
  inventory: {
    title: 'Warehouse & Inventory Telemetry',
    badge: 'Supply Chain Operations',
    headline: 'Autonomous Safety Buffers & SKU Management',
    description: 'Continuous stock buffer tracking with proactive supplier re-order triggers, SKU margin valuation, and delivery fulfillment monitoring.',
    metrics: [
      { label: 'Warehouse Health', val: '98.4%' },
      { label: 'Active SKUs', val: '14 Items' },
      { label: 'Safety Margin', val: 'Optimal' }
    ],
    keyFeatures: [
      'Low-stock threshold alerts across hardware and retail SKUs',
      'Automated supplier purchase order drafts',
      'Wholesale COGS and gross unit margin telemetry'
    ]
  },
  hr: {
    title: 'Workforce Headcount & Shift Telemetry',
    badge: 'People Operations',
    headline: 'Real-Time Punch Clock & Payroll Reconciliation',
    description: 'Header shift punch clock for instant team attendance tracking, employee departmental rosters, role permissions, and synchronized monthly payroll calculations.',
    metrics: [
      { label: 'Clocked In', val: '24 / 24 Reps' },
      { label: 'Shift Attendance', val: '100% Rate' },
      { label: 'Payroll Run', val: '$142,000 / mo' }
    ],
    keyFeatures: [
      '1-Click shift punch clock integrated in the global top navbar',
      'Departmental headcount and compensation valuation',
      'Role-based access control (Admin, Sales, HR, Super Admin)'
    ]
  },
  analytics: {
    title: 'Multi-Dimensional Live Telemetry',
    badge: 'Business Intelligence',
    headline: 'Executive Performance Modeling',
    description: 'Interactive time-series charts powered by Recharts, tracking gross billings, operational expenditures, average contract sizes, and instant CSV snapshot exports.',
    metrics: [
      { label: 'Telemetry Latency', val: '0.02s' },
      { label: 'Data Points Streamed', val: '1.4M / hr' },
      { label: 'Time-Series Models', val: 'Recharts Active' }
    ],
    keyFeatures: [
      'Vector time-series modeling with monthly comparative trends',
      '1-Click CSV snapshot exports for board reporting',
      'Autonomous alert signals on anomalous expenditure spikes'
    ]
  },
  flowai: {
    title: 'FlowAI Grounded Natural Language Copilot',
    badge: 'AI Synthesis Engine',
    headline: 'Gemini 1.5 Pro Across Relational Context',
    description: 'Direct natural language inquiry across live PostgreSQL relational context with pgvector embeddings, citation references, and intelligent offline rule fallback.',
    metrics: [
      { label: 'Inference Accuracy', val: '99.2%' },
      { label: 'Foundational LLM', val: 'Gemini 1.5 Pro' },
      { label: 'Vector Index', val: 'pgvector HNSW' }
    ],
    keyFeatures: [
      'Zero hallucination: queries execute over verified tenant tables',
      'Instant financial run synthesis and expansion recommendations',
      'Autonomous offline fallback engine for continuous reliability'
    ]
  },
  automation: {
    title: 'Visual Workflow Builder & MCP Governance',
    badge: 'Automation Architecture',
    headline: 'Drag-and-Connect Event Execution',
    description: 'Visual automation canvas connecting event triggers, AI agents, and external actions under strict Model Context Protocol safety policies and human-in-the-loop approvals.',
    metrics: [
      { label: 'Runs Executed', val: '2,410' },
      { label: 'Success Rate', val: '99.4%' },
      { label: 'Governance Safeguards', val: 'MCP Enforced' }
    ],
    keyFeatures: [
      'Visual SVG canvas with curved bezier connections',
      'Automated WhatsApp, Email, and CRM trigger flows',
      'Strict Model Context Protocol (MCP) policy enforcement'
    ]
  }
};

export const DedicatedEcosystemSection: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState<string>('crm');
  const details = MODULE_DETAILS[selectedModule] || MODULE_DETAILS.crm;

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-[#080B14] via-[#0C1120] to-[#080B14] border-t border-b border-white/[0.08]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gradient-to-b from-[#818CF8]/10 via-[#2DD4BF]/5 to-transparent blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="accent" dot>The NexusFlow Architecture</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Everything Connected. Nothing Fragmented.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8]">
            Click or drag to explore how every core operation orbits around a single synchronized intelligence core.
          </p>
        </div>

        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {[
            { id: 'crm', label: 'CRM & Pipeline' },
            { id: 'finance', label: 'Finance & Ledger' },
            { id: 'inventory', label: 'Inventory (ERP)' },
            { id: 'hr', label: 'HR & Attendance' },
            { id: 'analytics', label: 'Live Analytics' },
            { id: 'flowai', label: 'FlowAI Intelligence' },
            { id: 'automation', label: 'Visual Workflows' }
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedModule(m.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                selectedModule === m.id
                  ? 'bg-[#818CF8] text-[#080B14] font-bold shadow-glow-primary'
                  : 'bg-[#101827] text-[#94A3B8] hover:text-white border border-white/10'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 rounded-3xl bg-[#101827]/80 border border-white/15 shadow-card-elevated backdrop-blur-xl overflow-hidden p-2">
            <div className="w-full h-[480px] sm:h-[520px]">
              <ThreeBusinessEcosystem
                selectedModuleId={selectedModule}
                onSelectModule={(id) => setSelectedModule(id)}
              />
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#101827] border border-white/15 shadow-card-elevated space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#818CF8] font-bold">
                  {details.badge}
                </span>
                <span className="text-[10px] font-mono text-[#2DD4BF] bg-[#2DD4BF]/10 px-2 py-0.5 rounded border border-[#2DD4BF]/20">
                  Core Sync Active
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                {details.title}
              </h3>
              <p className="text-xs text-[#2DD4BF] font-mono">
                {details.headline}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              {details.description}
            </p>

            <div className="grid grid-cols-3 gap-2.5 pt-2">
              {details.metrics.map((m, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-[#151F32] border border-white/[0.06] text-center">
                  <div className="text-[10px] text-[#94A3B8] font-mono">{m.label}</div>
                  <div className="text-xs sm:text-sm font-bold text-white font-mono mt-1">{m.val}</div>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2 border-t border-white/[0.08]">
              <div className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                Integrated Capabilities:
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {details.keyFeatures.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
