import React from 'react';
import { Building, Link2, Zap, TrendingUp } from 'lucide-react';
import { Badge } from '../common/Badge';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Create Your Workspace',
      subtitle: 'Instant Multi-Tenant Provisioning',
      desc: 'Deploy an isolated PostgreSQL database schema with Row-Level Security in under 30 seconds. Choose team personas and role hierarchies.',
      icon: Building,
      details: ['Supabase Cloud or Dedicated VPC', 'Multi-tenant cryptographic boundary', 'Instant demo mode access']
    },
    {
      num: '02',
      title: 'Connect Your Business',
      subtitle: 'Omnichannel & Tool Ingestion',
      desc: 'Plug in Meta WhatsApp Cloud API, Twilio SMS, Instagram Direct, and Gmail. Import existing leads, products, and historic invoices via CSV.',
      icon: Link2,
      details: ['Native webhooks with dual-delivery', 'One-click CSV catalog mapping', 'Zero-code credential verification']
    },
    {
      num: '03',
      title: 'Automate Your Operations',
      subtitle: 'Autonomous Agents & Guardrails',
      desc: 'Deploy autonomous agents for lead qualification, payment dunning, and inventory monitoring governed by strict Model Context Protocol policies.',
      icon: Zap,
      details: ['Visual drag-and-connect workflows', 'Human-in-the-loop approvals queue', 'MCP Allow/Block/Escalate policies']
    },
    {
      num: '04',
      title: 'Grow With Intelligence',
      subtitle: 'Synthesized Predictive Velocity',
      desc: 'Query your entire operational database with natural language via FlowAI. Watch gross revenue, operating profit, and customer retention compound.',
      icon: TrendingUp,
      details: ['Gemini 1.5 Pro grounded queries', 'pgvector high-dimensional retrieval', 'Executive board-ready CSV reports']
    }
  ];

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="purple" dot>Velocity Roadmap</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How NexusFlow Works
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8]">
            From zero to an intelligent, automated enterprise operating system in four streamlined stages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx}
                className="p-6 sm:p-7 rounded-3xl bg-[#101827] border border-white/10 hover:border-[#818CF8]/40 transition-all duration-300 shadow-card-subtle hover:shadow-glow-primary flex flex-col justify-between group space-y-5 relative overflow-hidden"
              >
                <div className="text-4xl sm:text-5xl font-extrabold font-mono text-white/10 group-hover:text-[#818CF8]/30 transition-colors">
                  {step.num}
                </div>

                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#818CF8]/10 border border-[#818CF8]/25 flex items-center justify-center text-[#818CF8] group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-[#2DD4BF]" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#818CF8] font-mono mt-0.5">
                      {step.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-3 border-t border-white/[0.06] text-[11px] text-slate-400">
                  {step.details.map((d, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#2DD4BF]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
