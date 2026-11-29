import React, { useState } from 'react';
import {
  Inbox, LayoutTemplate, BookOpen, CreditCard, Sparkles, ArrowRight,
  Search, CheckCircle2, MessageSquare, Zap, Mail, Calendar, Clock,
  Building2, UserCheck, CheckCheck, Send, Paperclip
} from 'lucide-react';
import { Page } from '../types';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

interface ModulePageProps {
  setPage: (p: Page) => void;
}

export interface BusinessEmailThread {
  id: string;
  sender: string;
  senderRole: string;
  senderEmail: string;
  recipient: string;
  recipientEmail: string;
  company: string;
  avatar: string;
  category: 'Meeting' | 'Project' | 'Invoice' | 'Onboarding' | 'Leave' | 'Sales' | 'Support';
  subject: string;
  preview: string;
  body: string[];
  date: string;
  time: string;
  unread: boolean;
}

export const initialBusinessEmails: BusinessEmailThread[] = [
  {
    id: 'EML-9001',
    sender: 'Ananya Iyer',
    senderRole: 'Chief Technology Officer',
    senderEmail: 'ananya.iyer@example.com',
    recipient: 'Arjun Sharma',
    recipientEmail: 'arjun.sharma@example.com',
    company: 'Apex Cloud Solutions',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    category: 'Meeting',
    subject: 'Client Meeting Confirmation: Q3 Architecture Modernization Kickoff',
    preview: 'Confirming our executive strategy session for this Thursday at 11:00 AM IST...',
    body: [
      'Hi Arjun,',
      'Thank you for sharing the preliminary technical roadmap for the NexusFlow enterprise deployment. Our infrastructure and security teams reviewed the architecture document and are excited to move forward.',
      'This note is to confirm our kickoff session scheduled for this Thursday, May 21st, 2026 at 11:00 AM IST via Google Meet. On our side, our Lead DevOps Engineer and Chief Information Security Officer will be participating.',
      'Please let us know if there are specific pre-requisite credentials or VPC configurations we should have ready in advance.',
      'Best regards,',
      'Ananya Iyer\nChief Technology Officer\nApex Cloud Solutions | Bangalore'
    ],
    date: 'May 18, 2026',
    time: '10:30 AM',
    unread: false
  },
  {
    id: 'EML-9002',
    sender: 'Vikram Mehta',
    senderRole: 'VP of Technology & Platforms',
    senderEmail: 'vikram.mehta@example.com',
    recipient: 'Rahul Verma',
    recipientEmail: 'rahul.verma@example.com',
    company: 'Sterling Infotech Labs',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    category: 'Project',
    subject: 'Project Status Update: Sprint 4 Microservices & ERP Connector Migration',
    preview: 'Sprint 4 concluded with 100% of data pipeline milestones delivered ahead of target...',
    body: [
      'Hi Rahul,',
      'Here is our bi-weekly status report for Sprint 4 covering the ERP Connector and PostgreSQL ledger synchronization module.',
      'Key accomplishments delivered this sprint:\n• Integrated real-time webhook listeners for order events (12ms latency).\n• Finalized SOC-2 compliant automated audit logging.\n• Stress tested 5,000 concurrent inventory reconciliation tasks with zero dropped packets.',
      'We remain on schedule for user acceptance testing (UAT) deployment next Monday.',
      'Warm regards,',
      'Vikram Mehta\nVP Technology & Platforms\nSterling Infotech Labs | Mumbai'
    ],
    date: 'May 18, 2026',
    time: '09:15 AM',
    unread: true
  },
  {
    id: 'EML-9003',
    sender: 'Priya Raman',
    senderRole: 'Head of People & Operations',
    senderEmail: 'priya.raman@example.com',
    recipient: 'Karthik Raj',
    recipientEmail: 'karthik.raj@example.com',
    company: 'NexusFlow Technologies Inc.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    category: 'Leave',
    subject: 'Leave Approval Notification: Annual Vacation Request Approved',
    preview: 'Your planned leave from June 1st to June 5th has been officially approved...',
    body: [
      'Hello Karthik,',
      'Your request for 5 days of Annual Leave scheduled from June 1st, 2026 to June 5th, 2026 has been reviewed and formally approved by People Operations.',
      'Your client accounts have been temporarily delegated to Divya Krishnan during your absence to ensure continuous SLA coverage.',
      'Please ensure your Slack status and email auto-responder are updated prior to logging off on Friday.',
      'Regards,',
      'Priya Raman\nHead of People & Operations\nNexusFlow Technologies Inc.'
    ],
    date: 'May 17, 2026',
    time: '04:45 PM',
    unread: false
  },
  {
    id: 'EML-9004',
    sender: 'Sneha Nair',
    senderRole: 'Director of Business Strategy',
    senderEmail: 'sneha.nair@example.com',
    recipient: 'Arjun Sharma',
    recipientEmail: 'arjun.sharma@example.com',
    company: 'Kavya Digital Media',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    category: 'Invoice',
    subject: 'Payment Confirmation: Remittance Advice for Invoice #INV-2026-003',
    preview: 'Remittance advice for invoice #INV-2026-003 processed via commercial wire...',
    body: [
      'Dear Arjun,',
      'We have initiated the bank wire transfer in settlement of Invoice #INV-2026-003 covering the Q1 Security Audit Retainer and Flow Optimization Suite.',
      'Transfer details:\n• Amount Settled: $12,000.00 USD\n• Reference No: UTR-HDFC-992014812\n• Value Date: May 17, 2026',
      'Please send the stamped digital receipt once the funds clear into your corporate escrow account.',
      'Thank you,',
      'Sneha Nair\nDirector of Business Strategy\nKavya Digital Media | Chennai'
    ],
    date: 'May 17, 2026',
    time: '02:20 PM',
    unread: false
  },
  {
    id: 'EML-9005',
    sender: 'Karthik Raj',
    senderRole: 'Senior Account Executive',
    senderEmail: 'karthik.raj@example.com',
    recipient: 'Divya Krishnan',
    recipientEmail: 'divya.krishnan@example.com',
    company: 'NexusFlow Technologies Inc.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    category: 'Sales',
    subject: 'Sales Follow-up: Zenith Health Systems Enterprise Proposal & ROI Walkthrough',
    preview: 'Following up on our discovery session with Divya Krishnan at Zenith Health...',
    body: [
      'Hi Divya,',
      'It was a pleasure speaking with you and your engineering leads yesterday regarding Zenith Health Systems\' compliance workflows.',
      'As discussed, NexusFlow\'s automated pipeline scoring and real-time inventory buffers will allow your clinical teams to reduce manual procurement lead time by approximately 42%.',
      'I have attached the tailored ROI projection sheet and 14-day Enterprise sandbox access credentials.',
      'Let me know if Friday at 3:00 PM works for a short technical demonstration with your VP Operations.',
      'Best regards,',
      'Karthik Raj\nSenior Account Executive\nNexusFlow Technologies Inc.'
    ],
    date: 'May 16, 2026',
    time: '11:10 AM',
    unread: false
  },
  {
    id: 'EML-9006',
    sender: 'Priya Raman',
    senderRole: 'Head of People & Operations',
    senderEmail: 'priya.raman@example.com',
    recipient: 'Arjun Sharma',
    recipientEmail: 'arjun.sharma@example.com',
    company: 'NexusFlow Technologies Inc.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    category: 'Onboarding',
    subject: 'Employee Onboarding: Welcome Package for New Senior DevOps Architect',
    preview: 'Onboarding schedule, hardware allocation, and credentials verification for Vikram Mehta...',
    body: [
      'Dear Arjun,',
      'We have finalized the employee onboarding schedule for Vikram Mehta (EMP-1005), who joins as Senior DevOps Architect starting this month.',
      'The developer laptop, YubiKey security tokens, and corporate email accounts (vikram.mehta@example.com) have been configured with multi-factor authentication.',
      'The Day-1 orientation agenda includes:\n• 10:00 AM: HR & Compliance briefing with Priya Raman\n• 11:30 AM: Systems & Architecture walkthrough with Arjun Sharma\n• 02:00 PM: Team introduction & Sprint review',
      'Warmly,',
      'Priya Raman\nHead of People & Operations'
    ],
    date: 'May 15, 2026',
    time: '09:00 AM',
    unread: false
  }
];

export const InboxPage: React.FC<ModulePageProps> = ({ setPage }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [emails, setEmails] = useState<BusinessEmailThread[]>(initialBusinessEmails);
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);

  const filteredEmails = emails.filter((e) => {
    const matchesCat = filterCategory === 'All' || e.category === filterCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      e.sender.toLowerCase().includes(q) ||
      e.company.toLowerCase().includes(q) ||
      e.subject.toLowerCase().includes(q) ||
      e.preview.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const active = filteredEmails[selectedIdx] || filteredEmails[0] || emails[0];

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setReplySent(true);
    setTimeout(() => {
      setReplyText('');
      setReplySent(false);
    }, 2500);
  };

  return (
    <div className="space-y-5 pb-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#272437]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#F8FAFC] flex items-center gap-2.5">
            <Inbox className="w-6 h-6 text-[#8B5CF6]" />
            <span>Unified Executive Inbox</span>
          </h1>
          <p className="text-xs text-[#9292A5] mt-0.5">
            Client confirmations, project status briefings, payment notices &amp; internal corporate communications.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage('flow-ai')}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/25 text-[#A855F7] border border-[#8B5CF6]/30 flex items-center gap-1.5 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Email Assistant</span>
          </button>
          <button
            onClick={() => setPage('leads')}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/50 text-[#F8FAFC] transition"
          >
            CRM Pipeline
          </button>
        </div>
      </div>

      {/* Filter Categories */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', 'Meeting', 'Project', 'Invoice', 'Leave', 'Sales', 'Onboarding'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFilterCategory(cat);
                setSelectedIdx(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                filterCategory === cat
                  ? 'bg-[#8B5CF6] text-white shadow-glow-primary'
                  : 'bg-[#11111B] border border-[#272437] text-[#9292A5] hover:text-[#F8FAFC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#9292A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Search communications..."
            className="w-full pl-9 pr-3.5 py-1.5 rounded-xl bg-[#11111B] border border-[#272437] text-xs text-[#F8FAFC] placeholder-[#9292A5]/50 focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>
      </div>

      {/* 2-Column Mail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Message List (5 cols) */}
        <div className="lg:col-span-5 space-y-2">
          {filteredEmails.length === 0 ? (
            <Card className="p-8 text-center text-xs text-[#9292A5]">
              No messages found matching your search.
            </Card>
          ) : (
            filteredEmails.map((item, idx) => {
              const isSelected = active?.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full p-4 rounded-2xl text-left border transition-all flex items-start gap-3.5 ${
                    isSelected
                      ? 'bg-[#171522] border-[#8B5CF6]/50 shadow-card-elevated ring-1 ring-[#8B5CF6]/30'
                      : 'bg-[#11111B] border-[#272437] hover:border-white/20 hover:bg-[#141420]'
                  }`}
                >
                  <img
                    src={item.avatar}
                    alt={item.sender}
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                    className="w-10 h-10 rounded-full object-cover shrink-0 border border-white/10 shadow-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-[#F8FAFC] truncate">{item.sender}</span>
                      <span className="text-[10px] font-mono text-[#9292A5] shrink-0 ml-2">{item.time}</span>
                    </div>
                    <div className="text-[11px] font-medium text-[#A855F7] truncate">{item.company}</div>
                    <div className="text-xs font-semibold text-[#F8FAFC] truncate mt-1">{item.subject}</div>
                    <p className="text-[11px] text-[#9292A5] line-clamp-2 mt-1 leading-relaxed">
                      {item.preview}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <Badge variant={item.category === 'Invoice' ? 'warning' : item.category === 'Meeting' ? 'purple' : 'default'}>
                        {item.category}
                      </Badge>
                      <span className="text-[10px] font-mono text-[#9292A5]">{item.date}</span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Message Detail Viewer (7 cols) */}
        <div className="lg:col-span-7">
          {active ? (
            <Card className="p-6 flex flex-col justify-between space-y-6 min-h-[560px]" elevated glowTop>
              <div className="space-y-5">
                {/* Email Subject & Category */}
                <div className="pb-4 border-b border-[#272437]">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <Badge variant="purple">{active.category}</Badge>
                    <span className="text-[11px] font-mono text-[#9292A5] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
                      {active.date} • {active.time}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#F8FAFC] leading-snug">{active.subject}</h2>
                </div>

                {/* Sender & Recipient Metadata */}
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#171522] border border-[#272437]">
                  <div className="flex items-center gap-3">
                    <img
                      src={active.avatar}
                      alt={active.sender}
                      className="w-11 h-11 rounded-full object-cover border border-[#8B5CF6]/30 shadow-md"
                    />
                    <div>
                      <div className="text-xs font-bold text-[#F8FAFC] flex items-center gap-2">
                        <span>{active.sender}</span>
                        <span className="text-[10px] font-normal text-[#9292A5]">({active.senderRole})</span>
                      </div>
                      <div className="text-[11px] text-[#A855F7] font-mono">{active.senderEmail}</div>
                      <div className="text-[10px] text-[#9292A5] mt-0.5">To: {active.recipient} &lt;{active.recipientEmail}&gt;</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-mono text-[#22C55E] bg-[#22C55E]/10 px-2 py-0.5 rounded border border-[#22C55E]/20 flex items-center gap-1">
                      <CheckCheck className="w-3 h-3" /> TLS Verified
                    </span>
                  </div>
                </div>

                {/* Email Body Content */}
                <div className="space-y-3 text-xs text-[#F8FAFC] leading-relaxed bg-[#08080D] p-5 rounded-xl border border-[#272437] font-sans">
                  {active.body.map((paragraph, pIdx) => (
                    <p key={pIdx} className="whitespace-pre-line text-[#F8FAFC]/90">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Reply Box */}
              <div className="pt-4 border-t border-[#272437] space-y-3">
                {replySent && (
                  <div className="p-3 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/25 text-xs text-[#22C55E] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Response dispatched successfully to {active.senderEmail}</span>
                  </div>
                )}
                <form onSubmit={handleSendReply} className="space-y-2.5">
                  <div className="relative">
                    <textarea
                      rows={3}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={`Draft formal reply to ${active.sender} (${active.company})...`}
                      className="w-full p-3 rounded-xl bg-[#08080D] border border-[#272437] text-xs text-[#F8FAFC] placeholder-[#9292A5]/50 focus:outline-none focus:border-[#8B5CF6] transition resize-none"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setReplyText(`Hi ${active.sender.split(' ')[0]},\n\nThank you for the update. Our executive leadership has reviewed and approved the next phase. Let's align on schedule.\n\nBest regards,\nArjun Sharma\nNexusFlow Technologies Inc.`)}
                      className="text-[11px] text-[#A855F7] hover:underline flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Use FlowAI Instant Template</span>
                    </button>
                    <button
                      type="submit"
                      disabled={!replyText.trim()}
                      className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] disabled:opacity-40 text-white shadow-glow-primary flex items-center gap-1.5 transition active:scale-95"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Response</span>
                    </button>
                  </div>
                </form>
              </div>
            </Card>
          ) : (
            <Card className="p-12 text-center text-xs text-[#9292A5]">
              Select a message thread from the left to read communication.
            </Card>
          )}
        </div>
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
      desc: 'Score new leads with FlowAI and assign Hot leads to senior Account Executives like Karthik Raj.',
    },
    {
      name: 'Order-to-Invoice Automation',
      category: 'Finance',
      desc: 'Automatically create fulfillment tasks and dispatch PDF invoices to client finance teams.',
    },
    {
      name: 'WhatsApp VIP Concierge Escalation',
      category: 'Support',
      desc: 'Detect priority client messages from enterprise accounts and request manager approval.',
    },
  ];

  const handleUseTemplate = (tpl: typeof templates[0]) => {
    const created = addFlow({
      name: tpl.name,
      description: tpl.desc,
      createdBy: user?.name || 'Arjun Sharma',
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
    <div className="space-y-6 pb-8 animate-fadeIn">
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
    { title: 'Getting Started with NexusFlow OS', cat: 'Onboarding', summary: 'Configure your workspace, invite team members (Arjun, Priya, Karthik), and activate business modules.' },
    { title: 'Building Visual Automations & Webhooks', cat: 'Automation', summary: 'Connect Triggers, FlowAI nodes, Conditions, and Actions on the interactive canvas.' },
    { title: 'CRM Lead Scoring & Deal Pipeline Stages', cat: 'CRM', summary: 'How FlowAI scores enterprise prospects from 0-100 into Hot, Warm, and Cold categories.' },
  ].filter((a) => a.title.toLowerCase().includes(query.toLowerCase()) || a.summary.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-6 pb-8 animate-fadeIn">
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
    <div className="space-y-6 pb-8 animate-fadeIn">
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
