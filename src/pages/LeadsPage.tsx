import React, { useState, useMemo } from 'react';
import {
  Users, Plus, Trash2, Edit3, Star, Download, SlidersHorizontal,
  Bookmark, Search, ArrowUpDown, Eye, X, Mail, Phone, Building2,
  Sparkles, BarChart3, Award, FileText, History, LayoutGrid, CheckCircle2
} from 'lucide-react';
import { Lead, LeadSource, LeadStatus } from '../types';
import { useData } from '../context/DataContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Pagination } from '../components/common/Pagination';
import { EmptyState } from '../components/common/EmptyState';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { LeadModal } from '../components/crm/LeadModal';
import { exportToCSV, formatCurrency, formatDate } from '../lib/utils';

type CrmSubNav = 'Overview' | 'Leads' | 'Analytics' | 'Scoring' | 'Reports' | 'History';
type SourceTab = 'All Leads' | LeadSource | 'Favorites';
type LeadCategory = 'Hot' | 'Warm' | 'Cold' | 'Unclassified';

const PAGE_SIZE = 6;

function getLeadCategory(lead: Lead): LeadCategory {
  if (lead.score >= 80) return 'Hot';
  if (lead.score >= 55) return 'Warm';
  if (lead.score > 0) return 'Cold';
  return 'Unclassified';
}

export const LeadsPage: React.FC = () => {
  const {
    leads,
    deleteLead,
    bulkDeleteLeads,
    toggleLeadFavorite,
    updateLeadStatus,
    convertLeadToCustomer,
    addToast,
    employees,
    assignLeadEmployee,
  } = useData();

  const [subNav, setSubNav] = useState<CrmSubNav>('Leads');
  const [sourceTab, setSourceTab] = useState<SourceTab>('All Leads');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<LeadCategory | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'score'>('date');
  const [sortAsc, setSortAsc] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [leadToEdit, setLeadToEdit] = useState<Lead | null>(null);
  const [detailLead, setDetailLead] = useState<Lead | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Lead | null>(null);

  const sourceTabs: SourceTab[] = [
    'All Leads',
    'Website',
    'WhatsApp',
    'Instagram',
    'Email',
    'Manual',
    'Favorites',
  ];

  const subNavItems: { id: CrmSubNav; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'Overview', icon: LayoutGrid },
    { id: 'Leads', icon: Users },
    { id: 'Analytics', icon: BarChart3 },
    { id: 'Scoring', icon: Award },
    { id: 'Reports', icon: FileText },
    { id: 'History', icon: History },
  ];

  const filteredLeads = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return leads
      .filter((l) => {
        const matchesSearch =
          !q ||
          l.name.toLowerCase().includes(q) ||
          (l.phone || '').toLowerCase().includes(q) ||
          l.email.toLowerCase().includes(q);

        const matchesSource =
          sourceTab === 'All Leads'
            ? true
            : sourceTab === 'Favorites'
            ? !!l.isFavorite
            : (l.source || 'Manual') === sourceTab;

        const cat = getLeadCategory(l);
        const matchesCat = categoryFilter === 'All' || cat === categoryFilter;
        const matchesStatus = statusFilter === 'All' || l.status === statusFilter;

        return matchesSearch && matchesSource && matchesCat && matchesStatus;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortBy === 'score') cmp = a.score - b.score;
        else if (sortBy === 'name') cmp = a.name.localeCompare(b.name);
        else cmp = a.createdAt.localeCompare(b.createdAt);
        return sortAsc ? cmp : -cmp;
      });
  }, [leads, searchTerm, sourceTab, categoryFilter, statusFilter, sortBy, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedLeads = filteredLeads.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const toggleSort = (col: 'date' | 'name' | 'score') => {
    if (sortBy === col) setSortAsc(!sortAsc);
    else {
      setSortBy(col);
      setSortAsc(false);
    }
  };

  const toggleSelectAll = () => {
    const pageIds = paginatedLeads.map((l) => l.id);
    const allSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const handleSaveView = () => {
    addToast({
      type: 'success',
      title: 'CRM View Saved',
      message: `Saved filter preset "${sourceTab}" (${filteredLeads.length} leads).`,
    });
  };

  const getScoreBadgeVariant = (score: number): 'success' | 'warning' | 'danger' | 'purple' => {
    if (score >= 85) return 'success';
    if (score >= 60) return 'purple';
    if (score >= 40) return 'warning';
    return 'danger';
  };

  const getCategoryBadgeVariant = (cat: LeadCategory): 'danger' | 'warning' | 'info' | 'neutral' => {
    if (cat === 'Hot') return 'danger';
    if (cat === 'Warm') return 'warning';
    if (cat === 'Cold') return 'info';
    return 'neutral';
  };

  const totalPipelineValue = leads.reduce((sum, l) => sum + l.value, 0);
  const hotLeadsCount = leads.filter((l) => getLeadCategory(l) === 'Hot').length;
  const avgScore = leads.length ? Math.round(leads.reduce((s, l) => s + l.score, 0) / leads.length) : 0;

  return (
    <div className="flex flex-col lg:flex-row gap-6 pb-8">
      {/* SECONDARY CRM NAVIGATION PANEL */}
      <aside className="lg:w-52 shrink-0">
        <Card className="p-3 space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#9292A5]">
            CRM Navigation
          </div>
          {subNavItems.map((item) => {
            const Icon = item.icon;
            const active = subNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSubNav(item.id)}
                className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 transition ${
                  active
                    ? 'bg-[#8B5CF6]/15 text-[#F8FAFC] border border-[#8B5CF6]/30'
                    : 'text-[#9292A5] hover:bg-[#171522] hover:text-[#F8FAFC] border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#A855F7]' : 'text-[#9292A5]'}`} />
                <span>{item.id}</span>
              </button>
            );
          })}
        </Card>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0 space-y-5">
        {/* Header & Top Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F8FAFC]">CRM</h1>
            <p className="text-xs text-[#9292A5] mt-0.5">
              Multi-channel lead capture, FlowAI scoring, and pipeline qualification.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition ${
                showAdvancedFilters
                  ? 'bg-[#8B5CF6]/15 border-[#8B5CF6]/40 text-[#C084FC]'
                  : 'bg-[#11111B] border-[#272437] text-[#F8FAFC] hover:border-[#8B5CF6]/40'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Advanced Filters</span>
            </button>
            <button
              onClick={() => exportToCSV('NexusFlow_CRM_Leads', filteredLeads)}
              className="px-3 py-2 rounded-xl text-xs font-medium bg-[#11111B] border border-[#272437] hover:border-[#8B5CF6]/40 text-[#F8FAFC] flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
            <button
              onClick={handleSaveView}
              className="px-3 py-2 rounded-xl text-xs font-medium bg-[#11111B] border border-[#272437] hover:border-[#8B5CF6]/40 text-[#F8FAFC] flex items-center gap-1.5 transition"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>Save View</span>
            </button>
            <button
              onClick={() => {
                setLeadToEdit(null);
                setIsModalOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary hover:opacity-95 flex items-center gap-1.5 transition active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Lead</span>
            </button>
          </div>
        </div>

        {/* Sub-nav Views: Overview / Analytics / Scoring / Reports / History */}
        {subNav !== 'Leads' ? (
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#F8FAFC]">CRM {subNav}</h2>
                <p className="text-xs text-[#9292A5]">Live metrics computed from {leads.length} workspace leads.</p>
              </div>
              <button
                onClick={() => setSubNav('Leads')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#8B5CF6]/15 text-[#C084FC] border border-[#8B5CF6]/30"
              >
                Back to Leads Table
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#171522] border border-[#272437]">
                <div className="text-xs text-[#9292A5]">Total Pipeline Value</div>
                <div className="text-xl font-bold text-[#F8FAFC] mt-1">{formatCurrency(totalPipelineValue)}</div>
              </div>
              <div className="p-4 rounded-xl bg-[#171522] border border-[#272437]">
                <div className="text-xs text-[#9292A5]">Hot Leads (Score 80+)</div>
                <div className="text-xl font-bold text-[#22C55E] mt-1">{hotLeadsCount}</div>
              </div>
              <div className="p-4 rounded-xl bg-[#171522] border border-[#272437]">
                <div className="text-xs text-[#9292A5]">Average FlowAI Score</div>
                <div className="text-xl font-bold text-[#A855F7] mt-1">{avgScore} / 100</div>
              </div>
            </div>

            <div className="space-y-2">
              {leads.slice(0, 4).map((l) => (
                <div
                  key={l.id}
                  className="p-3 rounded-xl bg-[#08080D] border border-[#272437] flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-semibold text-[#F8FAFC]">{l.name}</span>
                    <span className="text-[#9292A5] ml-2">({l.company})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={getScoreBadgeVariant(l.score)}>Score {l.score}</Badge>
                    <span className="font-mono text-[#9292A5]">{formatDate(l.createdAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ) : (
          <>
            {/* Lead Source Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {sourceTabs.map((tab) => {
                const active = sourceTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => {
                      setSourceTab(tab);
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                      active
                        ? 'bg-[#8B5CF6] text-white shadow-glow-primary'
                        : 'bg-[#11111B] border border-[#272437] text-[#9292A5] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Search & Bulk Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-[#9292A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search leads by name, phone or email..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#11111B] border border-[#272437] text-xs text-[#F8FAFC] placeholder-[#9292A5]/60 focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>

              {selectedIds.length > 0 && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#171522] border border-[#8B5CF6]/40 text-xs">
                  <span className="text-[#F8FAFC] font-medium">{selectedIds.length} selected</span>
                  <button
                    onClick={() => {
                      bulkDeleteLeads(selectedIds);
                      setSelectedIds([]);
                    }}
                    className="text-[#EF4444] hover:underline font-semibold ml-1"
                  >
                    Delete Selected
                  </button>
                </div>
              )}
            </div>

            {/* Advanced Filters Drawer */}
            {showAdvancedFilters && (
              <Card className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-[#9292A5] mb-1">Lead Category</label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value as LeadCategory | 'All')}
                    className="w-full px-3 py-2 rounded-xl bg-[#08080D] border border-[#272437] text-xs text-[#F8FAFC]"
                  >
                    <option value="All">All Categories</option>
                    <option value="Hot">Hot (80+)</option>
                    <option value="Warm">Warm (55-79)</option>
                    <option value="Cold">Cold (&lt;55)</option>
                    <option value="Unclassified">Unclassified</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-[#9292A5] mb-1">Pipeline Status</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as LeadStatus | 'All')}
                    className="w-full px-3 py-2 rounded-xl bg-[#08080D] border border-[#272437] text-xs text-[#F8FAFC]"
                  >
                    <option value="All">All Statuses</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Proposal">Proposal</option>
                    <option value="Closed Won">Closed Won</option>
                    <option value="Closed Lost">Closed Lost</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setCategoryFilter('All');
                      setStatusFilter('All');
                      setSourceTab('All Leads');
                      setSearchTerm('');
                    }}
                    className="w-full py-2 rounded-xl bg-[#171522] border border-[#272437] text-xs text-[#9292A5] hover:text-[#F8FAFC]"
                  >
                    Reset All Filters
                  </button>
                </div>
              </Card>
            )}

            {/* Leads Table */}
            {filteredLeads.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No leads match your criteria"
                description="Try adjusting your source tab, search query, or add a new CRM lead."
                actionLabel="Add Lead"
                onAction={() => {
                  setLeadToEdit(null);
                  setIsModalOpen(true);
                }}
              />
            ) : (
              <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#171522] border-b border-[#272437] text-[10px] font-mono uppercase tracking-wider text-[#9292A5]">
                        <th className="p-3.5 w-10">
                          <input
                            type="checkbox"
                            checked={
                              paginatedLeads.length > 0 &&
                              paginatedLeads.every((l) => selectedIds.includes(l.id))
                            }
                            onChange={toggleSelectAll}
                            className="rounded border-[#272437] bg-[#08080D] accent-[#8B5CF6]"
                          />
                        </th>
                        <th className="p-3.5">ID</th>
                        <th className="p-3.5 cursor-pointer hover:text-[#F8FAFC]" onClick={() => toggleSort('date')}>
                          <span className="inline-flex items-center gap-1">
                            Date <ArrowUpDown className="w-3 h-3" />
                          </span>
                        </th>
                        <th className="p-3.5">Source</th>
                        <th className="p-3.5">Campaign</th>
                        <th className="p-3.5 cursor-pointer hover:text-[#F8FAFC]" onClick={() => toggleSort('name')}>
                          <span className="inline-flex items-center gap-1">
                            Name <ArrowUpDown className="w-3 h-3" />
                          </span>
                        </th>
                        <th className="p-3.5">Email</th>
                        <th className="p-3.5">Phone</th>
                        <th className="p-3.5 cursor-pointer hover:text-[#F8FAFC]" onClick={() => toggleSort('score')}>
                          <span className="inline-flex items-center gap-1">
                            Lead Score <ArrowUpDown className="w-3 h-3" />
                          </span>
                        </th>
                        <th className="p-3.5">Lead Category</th>
                        <th className="p-3.5">Account Rep</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#272437] text-xs">
                      {paginatedLeads.map((lead) => {
                        const category = getLeadCategory(lead);
                        return (
                          <tr key={lead.id} className="hover:bg-[#171522]/60 transition">
                            <td className="p-3.5">
                              <input
                                type="checkbox"
                                checked={selectedIds.includes(lead.id)}
                                onChange={() => toggleSelectOne(lead.id)}
                                className="rounded border-[#272437] bg-[#08080D] accent-[#8B5CF6]"
                              />
                            </td>
                            <td className="p-3.5 font-mono text-[11px] text-[#9292A5]">{lead.id}</td>
                            <td className="p-3.5 font-mono text-[11px] text-[#9292A5] whitespace-nowrap">
                              {formatDate(lead.createdAt)}
                            </td>
                            <td className="p-3.5">
                              <Badge variant="default">{lead.source || 'Manual'}</Badge>
                            </td>
                            <td className="p-3.5 text-[#9292A5] max-w-[140px] truncate">
                              {lead.campaign || 'Organic'}
                            </td>
                            <td className="p-3.5">
                              <button
                                onClick={() => setDetailLead(lead)}
                                className="font-semibold text-[#F8FAFC] hover:text-[#A855F7] text-left"
                              >
                                {lead.name}
                              </button>
                              <div className="text-[10px] text-[#9292A5]">{lead.company}</div>
                            </td>
                            <td className="p-3.5 text-[#9292A5]">{lead.email}</td>
                            <td className="p-3.5 text-[#9292A5] whitespace-nowrap">{lead.phone || '—'}</td>
                            <td className="p-3.5">
                              <Badge variant={getScoreBadgeVariant(lead.score)}>
                                <Sparkles className="w-2.5 h-2.5" />
                                {lead.score}/100
                              </Badge>
                            </td>
                            <td className="p-3.5">
                              <Badge variant={getCategoryBadgeVariant(category)} dot>
                                {category}
                              </Badge>
                            </td>
                            <td className="p-3.5 text-[#9292A5]">
                              {employees && assignLeadEmployee ? (
                                <select
                                  value={lead.assignedTo || 'Unassigned'}
                                  onChange={(e) => assignLeadEmployee(lead.id, e.target.value)}
                                  className="bg-[#08080D] border border-[#272437] rounded-lg px-2 py-1 text-xs text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                                >
                                  <option value="Unassigned">Unassigned</option>
                                  {employees.map((emp) => (
                                    <option key={emp.id} value={emp.name} className="bg-[#11111B]">
                                      {emp.name}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <span className="text-[11px] font-mono">{lead.assignedTo || 'Unassigned'}</span>
                              )}
                            </td>
                            <td className="p-3.5">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  onClick={() => toggleLeadFavorite(lead.id)}
                                  className={`p-1.5 rounded-lg transition ${
                                    lead.isFavorite
                                      ? 'text-[#F59E0B] bg-[#F59E0B]/10'
                                      : 'text-[#9292A5] hover:text-[#F59E0B]'
                                  }`}
                                  title="Toggle Favorite"
                                >
                                  <Star className={`w-3.5 h-3.5 ${lead.isFavorite ? 'fill-current' : ''}`} />
                                </button>
                                <button
                                  onClick={() => setDetailLead(lead)}
                                  className="p-1.5 rounded-lg text-[#9292A5] hover:text-[#F8FAFC] hover:bg-[#171522]"
                                  title="View Lead Details"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => {
                                    setLeadToEdit(lead);
                                    setIsModalOpen(true);
                                  }}
                                  className="p-1.5 rounded-lg text-[#9292A5] hover:text-[#A855F7] hover:bg-[#8B5CF6]/15"
                                  title="Edit Lead"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => setDeleteTarget(lead)}
                                  className="p-1.5 rounded-lg text-[#9292A5] hover:text-[#EF4444] hover:bg-[#EF4444]/10"
                                  title="Delete Lead"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <Pagination
                  currentPage={safePage}
                  totalPages={totalPages}
                  totalItems={filteredLeads.length}
                  pageSize={PAGE_SIZE}
                  onPageChange={setCurrentPage}
                />
              </Card>
            )}
          </>
        )}
      </div>

      {/* Lead Detail Slide-Over Panel */}
      {detailLead && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#11111B] border-l border-[#272437] h-full p-6 overflow-y-auto flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#A855F7]">{detailLead.id}</span>
                  <h3 className="text-lg font-bold text-[#F8FAFC]">{detailLead.name}</h3>
                  <p className="text-xs text-[#9292A5] flex items-center gap-1.5 mt-0.5">
                    <Building2 className="w-3.5 h-3.5" />
                    {detailLead.company}
                  </p>
                </div>
                <button
                  onClick={() => setDetailLead(null)}
                  className="p-1.5 rounded-lg text-[#9292A5] hover:text-white hover:bg-[#171522]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#171522] border border-[#272437]">
                  <div className="text-[11px] text-[#9292A5]">Deal Value</div>
                  <div className="text-base font-bold text-[#F8FAFC] mt-0.5">{formatCurrency(detailLead.value)}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#171522] border border-[#272437]">
                  <div className="text-[11px] text-[#9292A5]">FlowAI Score</div>
                  <div className="text-base font-bold text-[#22C55E] mt-0.5">{detailLead.score} / 100</div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center gap-2 text-[#F8FAFC]">
                  <Mail className="w-3.5 h-3.5 text-[#9292A5]" />
                  <span>{detailLead.email}</span>
                </div>
                <div className="flex items-center gap-2 text-[#F8FAFC]">
                  <Phone className="w-3.5 h-3.5 text-[#9292A5]" />
                  <span>{detailLead.phone || 'Not provided'}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#08080D] border border-[#272437] text-[#9292A5]">
                  <div className="text-[10px] font-mono uppercase mb-1">Notes</div>
                  {detailLead.notes || 'No notes recorded.'}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#9292A5] mb-1">Pipeline Stage</label>
                <select
                  value={detailLead.status}
                  onChange={(e) => {
                    const next = e.target.value as LeadStatus;
                    updateLeadStatus(detailLead.id, next);
                    setDetailLead({ ...detailLead, status: next });
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[#08080D] border border-[#272437] text-xs text-[#F8FAFC]"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Proposal">Proposal</option>
                  <option value="Closed Won">Closed Won</option>
                  <option value="Closed Lost">Closed Lost</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-[#272437] flex items-center gap-2">
              <button
                onClick={() => {
                  convertLeadToCustomer(detailLead.id);
                  setDetailLead(null);
                }}
                className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Convert to Customer</span>
              </button>
              <button
                onClick={() => {
                  setLeadToEdit(detailLead);
                  setDetailLead(null);
                  setIsModalOpen(true);
                }}
                className="px-4 py-2.5 rounded-xl text-xs font-medium bg-[#171522] border border-[#272437] text-[#F8FAFC]"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Lead Modal */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        leadToEdit={leadToEdit}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete CRM Lead"
        description={`Remove "${deleteTarget?.name}" from your CRM pipeline?`}
        confirmLabel="Delete Lead"
        onConfirm={() => {
          if (deleteTarget) deleteLead(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
