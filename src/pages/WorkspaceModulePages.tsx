import React, { useState } from 'react';
import {
  Inbox, LayoutTemplate, BookOpen, CreditCard, Sparkles, ArrowRight,
  Search, CheckCircle2, MessageSquare, Zap
} from 'lucide-react';
import { Page } from '../types';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

interface ModulePageProps {
  setPage: (p: Page) => void;
}

export const InboxPage: React.FC<ModulePageProps> = ({ setPage }) => {
  const { leads } = useData();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const threads = leads.slice(0, 4).map((l, idx) => ({
    id: l.id,
    sender: l.name,
    company: l.company,
    channel: l.source || (idx % 2 === 0 ? 'WhatsApp' : 'Email'),
    preview: l.notes || 'Interested in enterprise onboarding and pricing.',
    time: `${idx + 1}h ago`,
  }));
  const active = threads[selectedIdx] || threads[0];

  return (
    <div className="space-y-5 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-[#F8FAFC] flex items-center gap-2.5">
            <Inbox className="w-6 h-6 text-[#8B5CF6]" />
            <span>Unified Customer Inbox</span>
          </h1>
          <p className="text-xs text-[#9292A5] mt-0.5">Omnichannel WhatsApp, Email, and Web inquiries synced with CRM.</p>
        </div>
        <button
          onClick={() => setPage('leads')}
          className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/50 text-[#F8FAFC]"
        >
          Open CRM Leads
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-3 space-y-1.5">
          {threads.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => setSelectedIdx(idx)}
              className={`w-full p-3 rounded-xl text-left border transition ${
                selectedIdx === idx
                  ? 'bg-[#8B5CF6]/15 border-[#8B5CF6]/40'
                  : 'bg-[#11111B] border-[#272437] hover:bg-[#171522]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#F8FAFC]">
                <span>{t.sender}</span>
                <span className="text-[10px] font-mono text-[#9292A5]">{t.time}</span>
              </div>
              <div className="text-[11px] text-[#A855F7] mt-0.5">{t.channel} • {t.company}</div>
              <div className="text-[11px] text-[#9292A5] truncate mt-1">{t.preview}</div>
            </button>
          ))}
        </Card>

        <Card className="lg:col-span-2 p-6 flex flex-col justify-between min-h-[320px]">
          {active ? (
            <>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#272437]">
                  <div>
                    <h3 className="text-base font-bold text-[#F8FAFC]">{active.sender}</h3>
                    <p className="text-xs text-[#9292A5]">{active.company} • via {active.channel}</p>
                  </div>
                  <Badge variant="purple">{active.channel}</Badge>
                </div>
                <div className="p-4 rounded-xl bg-[#171522] border border-[#272437] text-xs text-[#F8FAFC] leading-relaxed">
                  {active.preview}
                </div>
              </div>
              <div className="pt-4 border-t border-[#272437] flex items-center justify-between">
                <span className="text-[11px] text-[#9292A5] flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  Synced from CRM Lead {active.id}
                </span>
                <button
                  onClick={() => setPage('flow-ai')}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Draft AI Reply
                </button>
              </div>
            </>
          ) : null}
        </Card>
      </div>
    </div>
  );
};

export const TemplatesPage: React.FC<ModulePageProps> = ({ setPage }) => {
  const { user } = useAuth();
  const { addFlow, setActiveFlowId } = useData();

  const templates = [
    {
      name: 'Lead AI Scoring & Auto-Route',
      category: 'CRM',
      desc: 'Score new leads with FlowAI and assign Hot leads to senior AEs.',
    },
    {
      name: 'Order-to-Invoice Automation',
      category: 'Finance',
      desc: 'Automatically create fulfillment tasks and dispatch PDF invoices.',
    },
    {
      name: 'WhatsApp VIP Escalation',
      category: 'Support',
      desc: 'Detect VIP customer messages and request manager approval.',
    },
  ];

  const handleUseTemplate = (tpl: typeof templates[0]) => {
    const created = addFlow({
      name: tpl.name,
      description: tpl.desc,
      createdBy: user?.name || 'Alex Morgan',
      active: false,
      published: false,
      aiEnabled: true,
      nodes: [
        {
          id: 't1',
          category: 'trigger',
          type: 'New Lead',
          label: 'Trigger Event',
          description: tpl.desc,
          x: 100,
          y: 160,
          config: { source: 'All Channels' },
        },
        {
          id: 't2',
          category: 'action',
          type: 'Trigger FlowAI',
          label: 'FlowAI Processing',
          description: 'Enrich and classify event',
          x: 400,
          y: 160,
          config: { model: 'FlowAI-Enterprise' },
        },
      ],
      edges: [{ id: 'te1', source: 't1', target: 't2' }],
    });
    setActiveFlowId(created.id);
    setPage('workflow-builder');
  };

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#F8FAFC] flex items-center gap-2.5">
          <LayoutTemplate className="w-6 h-6 text-[#8B5CF6]" />
          <span>Automation Templates</span>
        </h1>
        <p className="text-xs text-[#9292A5] mt-1">Launch pre-built NexusFlow blueprints in the Visual Workflow Builder.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {templates.map((tpl) => (
          <Card key={tpl.name} className="p-5 flex flex-col justify-between space-y-4" hoverable>
            <div>
              <Badge variant="purple">{tpl.category}</Badge>
              <h3 className="text-base font-bold text-[#F8FAFC] mt-3">{tpl.name}</h3>
              <p className="text-xs text-[#9292A5] mt-1.5 leading-relaxed">{tpl.desc}</p>
            </div>
            <button
              onClick={() => handleUseTemplate(tpl)}
              className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[#171522] hover:bg-[#8B5CF6] border border-[#272437] text-[#F8FAFC] flex items-center justify-center gap-1.5 transition"
            >
              <span>Use Template</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export const KnowledgeBasePage: React.FC<ModulePageProps> = () => {
  const [query, setQuery] = useState('');
  const articles = [
    { title: 'Getting Started with NexusFlow OS', cat: 'Onboarding', summary: 'Configure your workspace, invite your team, and activate modules.' },
    { title: 'Building Visual Automations', cat: 'Automation', summary: 'Connect Triggers, FlowAI nodes, Conditions, and Actions on the canvas.' },
    { title: 'CRM Lead Scoring & Pipeline Stages', cat: 'CRM', summary: 'How FlowAI scores leads from 0-100 into Hot, Warm, and Cold categories.' },
  ].filter((a) => a.title.toLowerCase().includes(query.toLowerCase()) || a.summary.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#F8FAFC] flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-[#8B5CF6]" />
            <span>Knowledge Base</span>
          </h1>
          <p className="text-xs text-[#9292A5] mt-1">Documentation and operational playbooks for your team.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-[#9292A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#11111B] border border-[#272437] text-xs text-[#F8FAFC]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {articles.map((a) => (
          <Card key={a.title} className="p-5 space-y-2.5" hoverable>
            <Badge variant="default">{a.cat}</Badge>
            <h3 className="text-sm font-bold text-[#F8FAFC]">{a.title}</h3>
            <p className="text-xs text-[#9292A5] leading-relaxed">{a.summary}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export const BillingPage: React.FC<ModulePageProps> = () => {
  const { flows, addToast } = useData();
  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#F8FAFC] flex items-center gap-2.5">
          <CreditCard className="w-6 h-6 text-[#8B5CF6]" />
          <span>Billing &amp; Flow Quota</span>
        </h1>
        <p className="text-xs text-[#9292A5] mt-1">Manage your NexusFlow subscription and automation flow capacity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="p-6 space-y-4" elevated>
          <div className="flex items-center justify-between">
            <Badge variant="purple">Current Plan</Badge>
            <span className="text-xs font-mono text-[#22C55E] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Active
            </span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#F8FAFC]">NexusFlow Enterprise</h3>
            <p className="text-xs text-[#9292A5] mt-1">Includes 25 automation flows, unlimited CRM leads, and FlowAI.</p>
          </div>
          <div className="text-xs font-mono text-[#F8FAFC]">
            Flows in use: {flows.length} / 25
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#A855F7]">
            <Zap className="w-4 h-4" />
            <span className="text-xs font-mono uppercase">Add-on Capacity</span>
          </div>
          <h3 className="text-lg font-bold text-[#F8FAFC]">Need More Automation Flows?</h3>
          <p className="text-xs text-[#9292A5]">Expand your workspace by +25 flows and priority FlowAI throughput.</p>
          <button
            onClick={() =>
              addToast({
                type: 'info',
                title: 'Quota Upgrade Request',
                message: 'Billing checkout is not connected in local demo mode.',
              })
            }
            className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary"
          >
            Purchase +25 Flows
          </button>
        </Card>
      </div>
    </div>
  );
};
