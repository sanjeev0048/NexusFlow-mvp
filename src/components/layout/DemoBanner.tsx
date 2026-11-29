import React from 'react';
import { ShieldCheck, Database, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

interface DemoBannerProps {
  onOpenSettings: () => void;
}

export const DemoBanner: React.FC<DemoBannerProps> = ({ onOpenSettings }) => {
  const { isSupabaseActive } = useAuth();
  const { geminiApiKey } = useData();

  return (
    <div className="bg-[#0B0D16] border-b border-[#272437] text-[11px] px-4 py-1.5 flex items-center justify-between text-[#9292A5]">
      <div className="flex items-center gap-3">
        {isSupabaseActive ? (
          <span className="flex items-center gap-1.5 text-[#22C55E] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Multi-Tenant PostgreSQL Cloud</span>
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-[#F59E0B] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
            <Database className="w-3.5 h-3.5" />
            <span>Interactive Demo Store (Local Persistence)</span>
          </span>
        )}

        <span className="text-[#272437] hidden sm:inline">•</span>

        <span className="hidden sm:flex items-center gap-1 text-[#A855F7]">
          <Sparkles className="w-3 h-3" />
          <span>{geminiApiKey ? 'Gemini AI Connected' : 'FlowAI Engine'}</span>
        </span>
      </div>

      <button
        onClick={onOpenSettings}
        className="text-[11px] text-[#9292A5] hover:text-[#F8FAFC] flex items-center gap-1 font-mono transition"
      >
        <span>Configure Tenant / API Keys</span>
        <ArrowRight className="w-3 h-3" />
      </button>
    </div>
  );
};
