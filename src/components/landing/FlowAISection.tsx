import React, { useState } from 'react';
import { 
  Bot, Sparkles, Send, Terminal, TrendingUp, CheckCircle2, 
  AlertTriangle, ArrowRight, CornerDownRight, Cpu, Zap
} from 'lucide-react';
import { Badge } from '../common/Badge';

export const FlowAISection: React.FC = () => {
  const [activePromptIndex, setActivePromptIndex] = useState(0);

  const prompts = [
    {
      q: "How is my business performing this month?",
      replyTitle: "Executive Telemetry Snapshot",
      response: "Revenue increased by 18.4% month-over-month. You have 12 active enterprise opportunities currently in contract review ($210,000 total pipeline) and 4 hardware products below safety reorder buffers.",
      metrics: [
        { label: "MoM Growth", val: "+18.4%" },
        { label: "High-Intent Deals", val: "12 Accounts" },
        { label: "Reorder Alerts", val: "4 SKUs" }
      ],
      recommendation: "Reorder 50 units of Neural Gateway Edge from supplier Vertex before Friday to maintain a 30-day buffer."
    },
    {
      q: "Which accounts have pending or overdue invoices?",
      replyTitle: "Receivables & Collections Analysis",
      response: "You have 3 invoices totaling $24,000 pending settlement. Apex FinTech has scheduled a $110,000 wire for tomorrow. Dunning automation has notified NovaTech Robotics regarding invoice #NF-881 (due 2 days ago).",
      metrics: [
        { label: "Pending Receivables", val: "$24,000" },
        { label: "Upcoming Wires", val: "$110,000" },
        { label: "Dunning Status", val: "Active" }
      ],
      recommendation: "Activate one-click WhatsApp payment link for NovaTech Robotics to reduce DSO by 4 days."
    },
    {
      q: "What is our customer acquisition efficiency across WhatsApp and Email?",
      replyTitle: "Omnichannel Acquisition Insights",
      response: "WhatsApp Cloud leads convert at 41.2% with an average reply latency of 2.4 minutes. Email inbound converts at 19.8%. Inbound WhatsApp inquiries from Europe have grown 34% this month.",
      metrics: [
        { label: "WhatsApp Conv Rate", val: "41.2%" },
        { label: "Avg Reply Latency", val: "2.4m" },
        { label: "Email Conv Rate", val: "19.8%" }
      ],
      recommendation: "Route European inquiries automatically to the London sales shift using the Omnichannel Lead Qualifier."
    }
  ];

  const activePrompt = prompts[activePromptIndex];

  return (
    <section id="flow-ai" className="py-24 sm:py-32 relative overflow-hidden bg-[#0A0E1A] border-t border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="purple" dot>FlowAI Autonomous Intelligence</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Meet the Intelligence Behind Your Business.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8]">
            Not an isolated generic chatbot. FlowAI is directly grounded in your live PostgreSQL schema, knowledge brain, and customer interactions.
          </p>
        </div>

        <div className="max-w-4xl mx-auto rounded-3xl bg-[#101827] border border-white/15 shadow-card-elevated overflow-hidden">
          <div className="px-6 py-4 bg-[#151F32]/80 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <span>FlowAI Reasoning Engine</span>
                  <span className="text-[10px] font-mono text-[#2DD4BF] bg-[#2DD4BF]/10 px-2 py-0.5 rounded border border-[#2DD4BF]/20">
                    Gemini 1.5 Pro
                  </span>
                </div>
                <div className="text-[11px] text-[#94A3B8] font-mono">
                  Context: Relational RLS (CRM, Inventory, Ledger, Omnichannel)
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[11px] font-mono text-[#94A3B8]">0.02s Query Engine</span>
            </div>
          </div>

          <div className="p-4 sm:p-6 bg-[#080B14]/80 border-b border-white/[0.06] space-y-2">
            <div className="text-[11px] font-mono uppercase text-[#94A3B8]">
              Click a sample executive query:
            </div>
            <div className="flex flex-wrap gap-2">
              {prompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePromptIndex(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition text-left ${
                    activePromptIndex === idx
                      ? 'bg-[#818CF8] text-[#080B14] font-bold shadow-glow-primary'
                      : 'bg-[#151F32] text-[#94A3B8] hover:text-white border border-white/10'
                  }`}
                >
                  "{p.q}"
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-3 justify-end">
              <div className="max-w-xl p-4 rounded-2xl rounded-tr-none bg-[#818CF8]/15 border border-[#818CF8]/30 text-white text-xs sm:text-sm font-medium">
                "{activePrompt.q}"
              </div>
              <div className="w-8 h-8 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-white text-xs font-bold shrink-0">
                You
              </div>
            </div>

            <div className="flex items-start gap-3 justify-start">
              <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 mt-1">
                <Sparkles className="w-4 h-4 text-[#2DD4BF]" />
              </div>
              <div className="max-w-2xl p-5 sm:p-6 rounded-3xl rounded-tl-none bg-[#151F32] border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#2DD4BF] font-mono flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {activePrompt.replyTitle}
                  </span>
                  <span className="text-[10px] font-mono text-[#94A3B8]">
                    Illustrative Demo Data
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                  {activePrompt.response}
                </p>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {activePrompt.metrics.map((m, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-[#080B14] border border-white/[0.06] text-center">
                      <div className="text-[10px] text-[#94A3B8] font-mono">{m.label}</div>
                      <div className="text-xs sm:text-sm font-bold text-white font-mono mt-0.5">{m.val}</div>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-[#818CF8]/10 border border-[#818CF8]/25 text-xs text-[#818CF8] flex items-start gap-2">
                  <Zap className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Prescribed Action:</strong> {activePrompt.recommendation}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
