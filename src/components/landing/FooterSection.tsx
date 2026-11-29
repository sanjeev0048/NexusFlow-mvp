import React from 'react';
import { Github, Twitter, Linkedin, Sparkles, Shield, Heart } from 'lucide-react';
import { Page } from '../../types';
import { NexusLogo } from '../common/NexusLogo';

interface FooterSectionProps {
  setPage: (p: Page) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ setPage }) => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#06080F] py-16 sm:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2 space-y-4">
            <NexusLogo size="md" badge="Enterprise OS" />
            <p className="text-xs text-[#94A3B8] leading-relaxed max-w-sm">
              The intelligent business operating system unifying CRM, ERP, Invoicing, Workforce, and AI Agents on a single relational Postgres core.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://github.com/sanjeev0048/NexusFlow-mvp" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white transition">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white transition">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white transition">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider font-mono">Product</div>
            <ul className="space-y-2 text-xs text-[#94A3B8]">
              <li><button onClick={() => setPage('dashboard')} className="hover:text-white transition">Command Center</button></li>
              <li><button onClick={() => setPage('leads')} className="hover:text-white transition">CRM & Pipeline</button></li>
              <li><button onClick={() => setPage('invoices')} className="hover:text-white transition">Finance & Invoices</button></li>
              <li><button onClick={() => setPage('products')} className="hover:text-white transition">Inventory ERP</button></li>
              <li><button onClick={() => setPage('flow-ai')} className="hover:text-white transition">FlowAI Copilot</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider font-mono">Capabilities</div>
            <ul className="space-y-2 text-xs text-[#94A3B8]">
              <li><button onClick={() => setPage('dashboard')} className="hover:text-white transition">Omnichannel Inbox</button></li>
              <li><button onClick={() => setPage('dashboard')} className="hover:text-white transition">AI Brain (RAG)</button></li>
              <li><button onClick={() => setPage('dashboard')} className="hover:text-white transition">Autonomous Agents</button></li>
              <li><button onClick={() => setPage('dashboard')} className="hover:text-white transition">Visual Workflows</button></li>
              <li><button onClick={() => setPage('settings')} className="hover:text-white transition">MCP Governance</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider font-mono">Resources</div>
            <ul className="space-y-2 text-xs text-[#94A3B8]">
              <li><a href="#product-showcase" className="hover:text-white transition">Interactive Demo</a></li>
              <li><button onClick={() => setPage('settings')} className="hover:text-white transition">API Documentation</button></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing Plans</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Architecture FAQ</a></li>
              <li><button onClick={() => setPage('settings')} className="hover:text-white transition">Super Admin</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider font-mono">Trust & Legal</div>
            <ul className="space-y-2 text-xs text-[#94A3B8]">
              <li><a href="#security" className="hover:text-white transition">Security Architecture</a></li>
              <li><span className="hover:text-white cursor-pointer transition">Privacy Policy</span></li>
              <li><span className="hover:text-white cursor-pointer transition">Terms of Service</span></li>
              <li><span className="hover:text-white cursor-pointer transition">Multi-Tenant Isolation</span></li>
              <li><span className="hover:text-white cursor-pointer transition">Responsible AI Policy</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div className="flex items-center gap-2 font-mono">
            <span>© 2026 NexusFlow Technologies Inc. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-[#2DD4BF]">
            <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-ping" />
            <span>US-East-1 RLS Isolated Node • 99.98% Uptime</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
