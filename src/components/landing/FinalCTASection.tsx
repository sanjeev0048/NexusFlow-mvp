import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { Page } from '../../types';
import { NexusLogo } from '../common/NexusLogo';

interface FinalCTASectionProps {
  setPage: (p: Page) => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ setPage }) => {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="relative rounded-3xl bg-gradient-to-b from-[#151F32] to-[#101827] border border-white/15 p-8 sm:p-14 text-center overflow-hidden shadow-card-elevated">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-b from-[#818CF8]/25 via-[#2DD4BF]/15 to-transparent blur-[120px] pointer-events-none rounded-full" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <NexusLogo size="lg" className="justify-center" showText={false} />

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Bring Your Entire Business Into One Intelligent Workspace.
            </h2>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              Simplify operations. Connect your teams. Make smarter decisions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
              <button
                onClick={() => setPage('signup')}
                className="w-full sm:w-auto px-8 py-4 bg-[#818CF8] hover:bg-[#6366F1] text-[#080B14] font-bold rounded-2xl shadow-glow-primary transition active:scale-95 flex items-center justify-center gap-2 group"
              >
                <span>Start With NexusFlow</span>
                <ArrowRight className="w-4 h-4 text-[#080B14] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setPage('dashboard')}
                className="w-full sm:w-auto px-8 py-4 bg-[#101827] border border-white/15 hover:border-white/30 hover:bg-[#151F32] text-white font-semibold rounded-2xl transition shadow-card-subtle flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#818CF8]" />
                <span>Explore Platform</span>
              </button>
            </div>

            <div className="pt-4 text-xs font-mono text-[#94A3B8] flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2DD4BF]" />
              <span>Zero credit card required for interactive preview. Live instantly.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
