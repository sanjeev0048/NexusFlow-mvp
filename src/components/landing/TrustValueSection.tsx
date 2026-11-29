import React from 'react';
import { Layers, ArrowRight, CheckCircle2, Workflow, Users, Eye, Sparkles } from 'lucide-react';

export const TrustValueSection: React.FC = () => {
  const highlights = [
    { icon: Layers, title: 'One connected workspace', desc: 'Replace scattered spreadsheets and disconnected point tools.' },
    { icon: Users, title: 'Better team collaboration', desc: 'Sales, delivery, finance, and HR share one source of truth.' },
    { icon: Workflow, title: 'Faster business workflows', desc: 'Automate repetitive handoffs with visual no-code flows.' },
    { icon: Eye, title: 'Better operational visibility', desc: 'Real-time metrics across pipeline, inventory, and cashflow.' },
    { icon: Sparkles, title: 'AI-assisted decision-making', desc: 'Ask FlowAI for instant summaries and suggested next actions.' },
  ];

  const fragmentedTools = ['Spreadsheets', 'Legacy CRM', 'Invoicing App', 'HR Attendance', 'Chat Silos'];

  return (
    <section id="features" className="py-20 lg:py-28 bg-[#08080D] border-b border-[#272437]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
              Operational Clarity
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC]">
              Less Operational Chaos. More Business Progress.
            </h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Growing organizations lose hours every week copying data between CRM, project trackers, billing tools, and HR spreadsheets. NexusFlow unifies them into one coherent operating system.
            </p>

            <div className="space-y-3 pt-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-3.5 rounded-2xl bg-[#111522] border border-[#272437] flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#171B2A] border border-[#272437] flex items-center justify-center text-[#A855F7] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#F8FAFC]">{item.title}</div>
                      <div className="text-xs text-[#9CA3AF] mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Disconnected Tools -> Connected Ecosystem Visual */}
          <div className="lg:col-span-6 rounded-3xl bg-[#0D101A] border border-[#272437] p-6 sm:p-8 space-y-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
              Before vs. With NexusFlow
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-center">
              <div className="sm:col-span-2 space-y-2">
                {fragmentedTools.map((tool) => (
                  <div
                    key={tool}
                    className="px-3 py-2 rounded-xl bg-[#111522] border border-[#272437] text-xs text-[#9CA3AF] text-center"
                  >
                    {tool}
                  </div>
                ))}
              </div>

              <div className="flex justify-center">
                <div className="w-10 h-10 rounded-full bg-[#171B2A] border border-[#8B5CF6]/40 flex items-center justify-center text-[#A855F7]">
                  <ArrowRight className="w-4 h-4 rotate-90 sm:rotate-0" />
                </div>
              </div>

              <div className="sm:col-span-2 p-5 rounded-2xl bg-gradient-to-br from-[#171B2A] to-[#111522] border border-[#8B5CF6]/50 shadow-glow-primary space-y-3 text-center">
                <div className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-tr from-[#8B5CF6] to-[#A855F7] flex items-center justify-center text-white">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-[#F8FAFC]">NexusFlow OS</div>
                <div className="space-y-1.5 text-[11px] text-[#9CA3AF] text-left">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <span>Unified Tenant Data</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <span>Automated Workflows</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <span>FlowAI Intelligence</span>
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
