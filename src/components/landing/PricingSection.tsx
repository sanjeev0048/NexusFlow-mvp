import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Page } from '../../types';
import { Badge } from '../common/Badge';

interface PricingSectionProps {
  setPage: (p: Page) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ setPage }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  // Configurable placeholder pricing until final commercial pricing is set
  const plans = [
    {
      name: 'Starter',
      badge: 'Early Teams',
      monthly: '\$XX',
      yearly: '\$XX',
      credits: '500 AI credits / mo',
      desc: 'Core CRM, project tracking, and invoicing for small teams.',
      features: [
        '1 Organization Workspace',
        'CRM Leads & Contacts',
        'Basic Invoicing & Expenses',
        '500 FlowAI Credits / month',
        'Up to 5 Automation Flows',
      ],
      popular: false,
      cta: 'Get Started',
    },
    {
      name: 'Growth',
      badge: 'Most Popular',
      monthly: '\$XX',
      yearly: '\$XX',
      credits: '2,000 AI credits / mo',
      desc: 'Full industry workspace with visual automation and FlowAI.',
      features: [
        'Industry Workspace (IT, Agency, or Edu)',
        'Omnichannel Inbox & Lead Scoring',
        'Visual Workflow Builder (25 Flows)',
        '2,000 FlowAI Credits / month',
        'Role-Based Access Control',
      ],
      popular: true,
      cta: 'Start Growth Trial',
    },
    {
      name: 'Business',
      badge: 'Scaling Orgs',
      monthly: '\$XX',
      yearly: '\$XX',
      credits: '10,000 AI credits / mo',
      desc: 'Multi-workspace governance, integrations, and high AI throughput.',
      features: [
        'Multiple Workspaces & Custom Roles',
        '10,000 FlowAI Credits / month',
        'Integration Marketplace & Webhooks',
        'Advanced Analytics & Audit Logs',
        'Priority Support',
      ],
      popular: false,
      cta: 'Choose Business',
    },
    {
      name: 'Enterprise',
      badge: 'Custom',
      monthly: 'Custom',
      yearly: 'Custom',
      credits: 'Custom AI limits',
      desc: 'Dedicated tenant isolation, custom integrations, and SLA.',
      features: [
        'Custom AI Credit & Flow Quotas',
        'Dedicated PostgreSQL / RLS Isolation',
        'Custom OAuth & ERP Connectors',
        'Stripe & Razorpay Enterprise Billing',
        'Dedicated Solutions Architect',
      ],
      popular: false,
      cta: 'Contact Sales',
    },
  ];

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-[#0D101A] border-b border-[#272437]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[#A855F7]">
            Configurable Plans
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC]">
            Simple, Scalable Plans for Every Organization.
          </h2>
          <p className="text-xs text-[#9CA3AF]">
            Placeholder pricing shown below is configurable per deployment until final commercial pricing is published.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-[#111522] border border-[#272437] text-xs">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-lg font-medium transition ${
                billingCycle === 'monthly' ? 'bg-[#8B5CF6] text-white' : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-1.5 rounded-lg font-medium transition ${
                billingCycle === 'yearly' ? 'bg-[#8B5CF6] text-white' : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.monthly : plan.yearly;
            return (
              <div
                key={plan.name}
                className={`rounded-2xl p-6 flex flex-col justify-between border transition ${
                  plan.popular
                    ? 'bg-[#171B2A] border-[#8B5CF6] shadow-glow-primary'
                    : 'bg-[#111522] border-[#272437]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#F8FAFC]">{plan.name}</h3>
                    <Badge variant={plan.popular ? 'purple' : 'default'}>{plan.badge}</Badge>
                  </div>

                  <div>
                    <div className="text-3xl font-extrabold text-[#F8FAFC]">
                      {price}
                      {price !== 'Custom' && (
                        <span className="text-xs font-normal text-[#9CA3AF]"> / mo</span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-[#38BDF8] mt-1">{plan.credits}</div>
                  </div>

                  <p className="text-xs text-[#9CA3AF] leading-relaxed">{plan.desc}</p>

                  <ul className="space-y-2.5 pt-2 border-t border-[#272437] text-xs text-[#F8FAFC]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => setPage('signup')}
                  className={`mt-6 w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary'
                      : 'bg-[#171B2A] hover:border-[#8B5CF6]/50 border border-[#272437] text-[#F8FAFC]'
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
