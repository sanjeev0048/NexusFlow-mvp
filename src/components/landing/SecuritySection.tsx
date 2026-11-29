import React from 'react';
import { ShieldCheck, Lock, Database, KeyRound, Eye, FileText } from 'lucide-react';
import { Badge } from '../common/Badge';

export const SecuritySection: React.FC = () => {
  const securityPillars = [
    {
      title: 'PostgreSQL Row-Level Security (RLS)',
      desc: 'Strict multi-tenant cryptographic isolation. Tenant policies ensure queries only return data belonging to your authenticated workspace schema.',
      icon: Database
    },
    {
      title: 'Granular Role-Based Access (RBAC)',
      desc: 'Define executive privileges with precision. Isolate sensitive salary, financial ledger, and customer PII across Admin, Sales, HR, and Superadmin tiers.',
      icon: KeyRound
    },
    {
      title: 'Model Context Protocol (MCP) Governance',
      desc: 'A runtime firewall between AI agents and external tools. High-risk write operations (such as refunds or deletions) require human executive sign-off.',
      icon: ShieldCheck
    },
    {
      title: 'AES-256 Encryption & TLS 1.3',
      desc: 'End-to-end cryptographic protection for all data at rest and in transit. Webhook signatures validated via HMAC SHA-256 before ingestion.',
      icon: Lock
    },
    {
      title: 'Immutable Security Audit Trails',
      desc: 'Every login, deal stage change, stock adjustment, and agent action is recorded into a persistent, searchable audit log with timestamps and IPs.',
      icon: FileText
    },
    {
      title: 'Zero Training on Proprietary Data',
      desc: 'Your uploaded documents and customer conversations are never used to train external public LLMs. AI embeddings stay isolated in pgvector.',
      icon: Eye
    }
  ];

  return (
    <section id="security" className="py-24 sm:py-32 relative overflow-hidden bg-[#0A0E1A] border-t border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="purple" dot>Enterprise Trust & Governance</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Your Business Data. Protected by Design.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8]">
            Architected from the ground up for strict multi-tenant boundary isolation, role permissions, and safe autonomous AI agent execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityPillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-3xl bg-[#101827] border border-white/10 hover:border-white/20 transition-all duration-300 space-y-3.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#818CF8]/15 border border-[#818CF8]/30 flex items-center justify-center text-[#818CF8]">
                  <Icon className="w-5 h-5 text-[#2DD4BF]" />
                </div>

                <h3 className="text-base font-bold text-white tracking-tight">
                  {p.title}
                </h3>

                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
