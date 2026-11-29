import React, { useState } from 'react';
import { Code2, Megaphone, GraduationCap, CheckCircle2, Clock, TrendingUp, Users, BookOpen, Calendar } from 'lucide-react';
import { Badge } from '../common/Badge';

type IndustryKey = 'it' | 'agency' | 'education';

export const IndustrySolutionsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<IndustryKey>('it');

  const tabs: { key: IndustryKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: 'it', label: 'IT Companies', icon: Code2 },
    { key: 'agency', label: 'Digital Agencies', icon: Megaphone },
    { key: 'education', label: 'Educational Institutions', icon: GraduationCap },
  ];

  return (
    <section id="solutions" className="py-20 lg:py-28 bg-[#0D101A] border-b border-[#272437]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-mono uppercase tracking-wider text-[#A855F7] mb-2">
            Multi-Industry Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC]">
            Built Around the Way Your Business Works.
          </h2>
          <p className="text-sm text-[#9CA3AF] mt-3 leading-relaxed">
            Switch between tailored industry workspaces designed for software delivery, agency client retainers, or academic operations.
          </p>
        </div>

        {/* Interactive Industry Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border transition ${
                  active
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] border-transparent text-white shadow-glow-primary'
                    : 'bg-[#111522] border-[#272437] text-[#9CA3AF] hover:text-[#F8FAFC]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: IT COMPANIES */}
        {activeTab === 'it' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#111522] border border-[#272437] p-6 sm:p-8">
            <div className="lg:col-span-5 space-y-5">
              <Badge variant="purple">IT &amp; Software Companies</Badge>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Build Better. Deliver Faster.</h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                Unify engineering sprints, developer time logs, client communication, and project billing in one operational hub.
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-xs text-[#F8FAFC]">
                {[
                  'Project management',
                  'Sprint & task tracking',
                  'Employee management',
                  'Client communication',
                  'Time tracking',
                  'Project billing',
                  'Team productivity analytics',
                  'Dev workflow automation',
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bespoke IT Sprint & Project Dashboard Visual */}
            <div className="lg:col-span-7 rounded-2xl bg-[#08080D] border border-[#272437] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#272437] pb-3">
                <div>
                  <div className="text-xs font-bold text-[#F8FAFC]">Sprint 24 • Cloud Platform Migration</div>
                  <div className="text-[11px] text-[#9CA3AF]">18 of 24 story points completed</div>
                </div>
                <Badge variant="info">On Track</Badge>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-[#111522] border border-[#272437]">
                  <div className="text-[10px] text-[#9CA3AF]">Billable Hours</div>
                  <div className="text-base font-bold text-[#F8FAFC] mt-0.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#38BDF8]" /> 142.5h
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#111522] border border-[#272437]">
                  <div className="text-[10px] text-[#9CA3AF]">Active Devs</div>
                  <div className="text-base font-bold text-[#F8FAFC] mt-0.5">12</div>
                </div>
                <div className="p-3 rounded-xl bg-[#111522] border border-[#272437]">
                  <div className="text-[10px] text-[#9CA3AF]">Sprint Velocity</div>
                  <div className="text-base font-bold text-[#22C55E] mt-0.5">+14%</div>
                </div>
              </div>
              <div className="space-y-2 text-xs">
                {[
                  { task: 'API Gateway Auth Middleware', owner: 'A. Wright', status: 'Done' },
                  { task: 'Multi-Tenant RLS Policy Audit', owner: 'D. Zhao', status: 'In Review' },
                  { task: 'Client Billing Webhook Sync', owner: 'S. Chen', status: 'In Progress' },
                ].map((t) => (
                  <div key={t.task} className="p-2.5 rounded-xl bg-[#111522] border border-[#272437] flex items-center justify-between">
                    <span className="text-[#F8FAFC] font-medium">{t.task}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-[#9CA3AF]">{t.owner}</span>
                      <Badge variant={t.status === 'Done' ? 'success' : 'purple'}>{t.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: DIGITAL AGENCIES */}
        {activeTab === 'agency' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#111522] border border-[#272437] p-6 sm:p-8">
            <div className="lg:col-span-5 space-y-5">
              <Badge variant="accent">Digital &amp; Marketing Agencies</Badge>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">From First Lead to Final Delivery.</h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                Convert inbound prospects, onboard retainer clients, track campaign ROI, and automate recurring invoices.
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-xs text-[#F8FAFC]">
                {[
                  'Client CRM',
                  'Lead management',
                  'Campaign tracking',
                  'Client onboarding',
                  'Project management',
                  'Team assignments',
                  'Invoicing',
                  'Automated follow-ups',
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A855F7] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bespoke Agency Workspace Visual */}
            <div className="lg:col-span-7 rounded-2xl bg-[#08080D] border border-[#272437] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#272437] pb-3">
                <div>
                  <div className="text-xs font-bold text-[#F8FAFC]">Agency Retainer &amp; Campaign Hub</div>
                  <div className="text-[11px] text-[#9CA3AF]">Live client acquisition &amp; delivery overview</div>
                </div>
                <Badge variant="success">4 Active Campaigns</Badge>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-[#111522] border border-[#272437]">
                  <div className="text-[10px] text-[#9CA3AF]">Monthly Retainers</div>
                  <div className="text-base font-bold text-[#F8FAFC] mt-0.5">\$48,500</div>
                </div>
                <div className="p-3 rounded-xl bg-[#111522] border border-[#272437]">
                  <div className="text-[10px] text-[#9CA3AF]">Hot Leads</div>
                  <div className="text-base font-bold text-[#A855F7] mt-0.5">26</div>
                </div>
                <div className="p-3 rounded-xl bg-[#111522] border border-[#272437]">
                  <div className="text-[10px] text-[#9CA3AF]">Campaign ROAS</div>
                  <div className="text-base font-bold text-[#22C55E] mt-0.5 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> 4.2x
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-xs">
                {[
                  { client: 'Acme Corp • Q2 Paid Search', stage: 'Onboarding Complete', value: '\$12,000/mo' },
                  { client: 'Starlight Retail • Social Launch', stage: 'Creative Review', value: '\$8,500/mo' },
                ].map((c) => (
                  <div key={c.client} className="p-2.5 rounded-xl bg-[#111522] border border-[#272437] flex items-center justify-between">
                    <span className="text-[#F8FAFC] font-medium">{c.client}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-[#9CA3AF]">{c.stage}</span>
                      <span className="font-mono text-[#22C55E]">{c.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: EDUCATIONAL INSTITUTIONS */}
        {activeTab === 'education' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#111522] border border-[#272437] p-6 sm:p-8">
            <div className="lg:col-span-5 space-y-5">
              <Badge variant="warning">Colleges &amp; Training Institutes</Badge>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Manage Your Institution. Empower Every Learner.</h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                Streamline admissions, faculty timetables, student attendance, fee collection, and parent communication.
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-xs text-[#F8FAFC]">
                {[
                  'Student management',
                  'Admission tracking',
                  'Faculty management',
                  'Attendance',
                  'Course management',
                  'Fee management',
                  'Timetable management',
                  'Parent communication',
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bespoke Education Management Visual */}
            <div className="lg:col-span-7 rounded-2xl bg-[#08080D] border border-[#272437] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#272437] pb-3">
                <div>
                  <div className="text-xs font-bold text-[#F8FAFC]">Academic Operations Overview</div>
                  <div className="text-[11px] text-[#9CA3AF]">Fall Semester • Admissions, Attendance &amp; Courses</div>
                </div>
                <Badge variant="warning">Academic Workspace</Badge>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-[#111522] border border-[#272437]">
                  <div className="text-[10px] text-[#9CA3AF]">Enrolled Students</div>
                  <div className="text-base font-bold text-[#F8FAFC] mt-0.5 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#A855F7]" /> 1,240
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#111522] border border-[#272437]">
                  <div className="text-[10px] text-[#9CA3AF]">Daily Attendance</div>
                  <div className="text-base font-bold text-[#22C55E] mt-0.5">94.6%</div>
                </div>
                <div className="p-3 rounded-xl bg-[#111522] border border-[#272437]">
                  <div className="text-[10px] text-[#9CA3AF]">Active Courses</div>
                  <div className="text-base font-bold text-[#38BDF8] mt-0.5 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> 38
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-xs">
                {[
                  { course: 'CS-301 • Full-Stack Engineering', faculty: 'Prof. A. Wright', schedule: 'Mon/Wed 10:00 AM' },
                  { course: 'DS-204 • Applied Data Science', faculty: 'Dr. S. Chen', schedule: 'Tue/Thu 02:00 PM' },
                ].map((item) => (
                  <div key={item.course} className="p-2.5 rounded-xl bg-[#111522] border border-[#272437] flex items-center justify-between">
                    <span className="text-[#F8FAFC] font-medium">{item.course}</span>
                    <div className="flex items-center gap-2 text-[11px] text-[#9CA3AF]">
                      <span>{item.faculty}</span>
                      <span className="flex items-center gap-1 text-[#F59E0B]">
                        <Calendar className="w-3 h-3" /> {item.schedule}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
