import React from 'react';
import { 
  MessageSquare, Mail, Calendar, CreditCard, Instagram, Phone, 
  Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Zap
} from 'lucide-react';
import { Badge } from '../common/Badge';

export const IntegrationsSection: React.FC = () => {
  const integrations = [
    {
      name: 'WhatsApp Cloud API',
      category: 'Omnichannel Messaging',
      status: 'Live & Connected',
      desc: 'Official Meta webhook dual-delivery, customer conversation threads, and template dispatch.',
      icon: MessageSquare,
      color: '#25D366'
    },
    {
      name: 'Google Workspace Gmail',
      category: 'Email Communications',
      status: 'Live & Connected',
      desc: 'Synchronized inbound deal inquiries, automated quoting receipts, and dunning notifications.',
      icon: Mail,
      color: '#EA4335'
    },
    {
      name: 'Twilio SMS & Voice',
      category: 'Carrier A2P Messaging',
      status: 'Live & Connected',
      desc: 'Transactional SMS alerts, verification pins, and two-way prospect engagement.',
      icon: Phone,
      color: '#F22F46'
    },
    {
      name: 'Instagram Direct API',
      category: 'Social Inbound',
      status: 'Live & Connected',
      desc: 'Direct message intent scoring, customer profile creation, and AI reply drafting.',
      icon: Instagram,
      color: '#E4405F'
    },
    {
      name: 'Razorpay Gateway',
      category: 'Payment Settlements',
      status: 'Live & Connected',
      desc: 'Instant invoice settlement links, UPI, credit card payments, and automatic ledger reconciliation.',
      icon: CreditCard,
      color: '#3395FF'
    },
    {
      name: 'Google Calendar',
      category: 'Meeting Booking',
      status: 'Beta Integration',
      desc: 'Autonomous meeting scheduling when prospects qualify via WhatsApp or email.',
      icon: Calendar,
      color: '#4285F4'
    },
    {
      name: 'Stripe Billing & Subscriptions',
      category: 'Global Card Payments',
      status: 'Beta Integration',
      desc: 'International multi-currency credit card settlement and recurring seat charges.',
      icon: CreditCard,
      color: '#635BFF'
    },
    {
      name: 'Slack Webhooks',
      category: 'Internal Team Alerts',
      status: 'Planned Integration',
      desc: 'Broadcast deal closes, inventory threshold alerts, and high-priority dunning holds to company channels.',
      icon: Zap,
      color: '#4A154B'
    }
  ];

  return (
    <section id="integrations" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="accent" dot>Connected Ecosystem</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Connects Natively to Your Essential Stack
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8]">
            Streamline communication and payment flows with zero fragile sync glue. All connections execute with direct webhook HMAC validation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {integrations.map((item, idx) => {
            const Icon = item.icon;
            const isLive = item.status === 'Live & Connected';
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#101827] border border-white/10 hover:border-white/20 transition-all duration-300 shadow-card-subtle flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div 
                      className="w-10 h-10 rounded-2xl flex items-center justify-center p-2.5 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${item.color}20`, color: item.color }}
                    >
                      <Icon className="w-full h-full" />
                    </div>

                    <Badge variant={isLive ? 'success' : 'default'}>
                      {item.status}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-[#818CF8] transition">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-[#94A3B8] font-mono mt-0.5">
                      {item.category}
                    </p>
                  </div>

                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>HMAC 256 Webhook</span>
                  <span className="text-[#2DD4BF] group-hover:translate-x-1 transition-transform">
                    {isLive ? 'Active' : 'Roadmap'} →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
