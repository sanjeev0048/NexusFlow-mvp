import React, { useState, useMemo } from 'react';
import {
  Workflow, Plus, Search, Play, Eye, Edit3, Copy, Trash2, Sparkles,
  Zap, CheckCircle2, ArrowUpRight, Layers
} from 'lucide-react';
import { AutomationFlow, Page } from '../types';
import { useData } from '../context/DataContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Pagination } from '../components/common/Pagination';
import { EmptyState } from '../components/common/EmptyState';
import { ConfirmDialog } from '../components/common/ConfirmDialog';

interface AutomationsPageProps {
  setPage: (p: Page) => void;
}

const TOTAL_QUOTA = 25;
const PAGE_SIZE = 6;

export const AutomationsPage: React.FC<AutomationsPageProps> = ({ setPage }) => {
  const {
    flows,
    setActiveFlowId,
    deleteFlow,
    duplicateFlow,
    toggleFlowActive,
    addToast,
  } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<AutomationFlow | null>(null);
  const [previewFlow, setPreviewFlow] = useState<AutomationFlow | null>(null);

  const filteredFlows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return flows;
    return flows.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.createdBy.toLowerCase().includes(q) ||
        (f.description || '').toLowerCase().includes(q)
    );
  }, [flows, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredFlows.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedFlows = filteredFlows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const flowsCreated = flows.length;
  const activeFlows = flows.filter((f) => f.active).length;
  const aiEnabledFlows = flows.filter((f) => f.aiEnabled).length;
  const usagePct = Math.min(100, Math.round((flowsCreated / TOTAL_QUOTA) * 100));

  const handleCreateFlow = () => {
    setActiveFlowId(null);
    setPage('workflow-builder');
  };

  const handleEditFlow = (flow: AutomationFlow) => {
    setActiveFlowId(flow.id);
    setPage('workflow-builder');
  };

  const handleRunPreview = (flow: AutomationFlow) => {
    addToast({
      type: 'info',
      title: 'Dry-Run Simulation',
      message: `Validated "${flow.name}" (${flow.nodes.length} nodes). Live backend execution requires workflow runner connection.`,
    });
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F8FAFC] flex items-center gap-2.5">
            <Workflow className="w-7 h-7 text-[#8B5CF6]" />
            <span>Automations</span>
          </h1>
          <p className="text-xs text-[#9292A5] mt-1">
            Design, monitor, and manage intelligent cross-module business workflows.
          </p>
        </div>

        <button
          onClick={handleCreateFlow}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary hover:opacity-95 flex items-center gap-2 transition active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create Flow</span>
        </button>
      </div>

      {/* Flow Quota Usage Card */}
      <Card className="p-6 relative overflow-hidden" elevated>
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#8B5CF6]/15 blur-[90px] rounded-full pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4 flex-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A855F7]">
                  Flow Quota Usage
                </span>
                <Badge variant="purple">Enterprise Plan</Badge>
              </div>
              <span className="text-xs font-mono text-[#9292A5]">
                {flowsCreated} / {TOTAL_QUOTA} flows used ({usagePct}%)
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 rounded-full bg-[#08080D] border border-[#272437] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] transition-all duration-500"
                style={{ width: `${usagePct}%` }}
              />
            </div>

            {/* 4 Quota Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-[#11111B] border border-[#272437]">
                <div className="text-[11px] text-[#9292A5]">Total Available</div>
                <div className="text-lg font-bold text-[#F8FAFC] mt-0.5 tabular-nums">{TOTAL_QUOTA}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#11111B] border border-[#272437]">
                <div className="text-[11px] text-[#9292A5]">Flows Created</div>
                <div className="text-lg font-bold text-[#F8FAFC] mt-0.5 tabular-nums">{flowsCreated}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#11111B] border border-[#272437]">
                <div className="text-[11px] text-[#9292A5]">Active Flows</div>
                <div className="text-lg font-bold text-[#22C55E] mt-0.5 tabular-nums">{activeFlows}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#11111B] border border-[#272437]">
                <div className="text-[11px] text-[#9292A5] flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#A855F7]" />
                  <span>AI-Enabled</span>
                </div>
                <div className="text-lg font-bold text-[#A855F7] mt-0.5 tabular-nums">{aiEnabledFlows}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <button
              onClick={() => setPage('billing')}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#11111B] hover:border-[#8B5CF6]/60 border border-[#272437] text-[#F8FAFC] flex items-center justify-center gap-2 transition"
            >
              <Zap className="w-4 h-4 text-[#A855F7]" />
              <span>Purchase More Flows</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#9292A5]" />
            </button>
            <button
              onClick={() => setPage('templates')}
              className="px-4 py-2 rounded-xl text-xs font-medium bg-[#171522] hover:bg-[#1E1B2E] border border-[#272437] text-[#9292A5] hover:text-[#F8FAFC] transition"
            >
              Browse Templates
            </button>
          </div>
        </div>
      </Card>

      {/* Search & Your Flows Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-bold text-[#F8FAFC]">Your Flows</h2>
          <Badge variant="default">{filteredFlows.length}</Badge>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-3.5 h-3.5 text-[#9292A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by flow name..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#11111B] border border-[#272437] text-xs text-[#F8FAFC] placeholder-[#9292A5]/60 focus:outline-none focus:border-[#8B5CF6] transition"
            />
          </div>
          <button
            onClick={handleCreateFlow}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/25 border border-[#8B5CF6]/30 text-[#C084FC] flex items-center gap-1.5 shrink-0 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Create Flow</span>
          </button>
        </div>
      </div>

      {/* Automations Table or Empty State */}
      {filteredFlows.length === 0 ? (
        <EmptyState
          icon={Workflow}
          title={searchQuery ? 'No matching flows found' : 'No automations created yet'}
          description={
            searchQuery
              ? `No workflows match "${searchQuery}". Try clearing your search filter.`
              : 'Launch the Visual Workflow Builder to connect triggers, FlowAI intelligence, and actions.'
          }
          actionLabel="Create Flow"
          onAction={handleCreateFlow}
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#171522] border-b border-[#272437] text-[11px] font-mono uppercase tracking-wider text-[#9292A5]">
                  <th className="p-4">Flow Name</th>
                  <th className="p-4">Created By</th>
                  <th className="p-4">Last Updated</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#272437] text-xs">
                {paginatedFlows.map((flow) => (
                  <tr key={flow.id} className="hover:bg-[#171522]/60 transition">
                    <td className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A855F7] shrink-0 mt-0.5">
                          <Layers className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <button
                              onClick={() => handleEditFlow(flow)}
                              className="font-semibold text-[#F8FAFC] hover:text-[#A855F7] transition text-left"
                            >
                              {flow.name}
                            </button>
                            {flow.aiEnabled && (
                              <Badge variant="purple">
                                <Sparkles className="w-2.5 h-2.5" />
                                FlowAI
                              </Badge>
                            )}
                            {flow.isDemo && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#171522] border border-[#272437] text-[#9292A5]">
                                Demo
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#9292A5] mt-0.5">
                            {flow.nodes.length} nodes • {flow.edges.length} connections
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 text-[#F8FAFC] font-medium">{flow.createdBy}</td>

                    <td className="p-4 font-mono text-[#9292A5]">{flow.lastUpdated}</td>

                    <td className="p-4">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleFlowActive(flow.id)}
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            flow.active ? 'bg-[#22C55E]' : 'bg-[#272437]'
                          }`}
                          title={flow.active ? 'Deactivate flow' : 'Activate flow'}
                        >
                          <span
                            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                              flow.active ? 'translate-x-4' : 'translate-x-1'
                            }`}
                          />
                        </button>
                        <Badge variant={flow.active ? 'success' : 'neutral'} dot={flow.active}>
                          {flow.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleRunPreview(flow)}
                          className="p-1.5 rounded-lg text-[#9292A5] hover:text-[#22C55E] hover:bg-[#22C55E]/10 transition"
                          title="Run Dry-Run Simulation"
                        >
                          <Play className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setPreviewFlow(flow)}
                          className="p-1.5 rounded-lg text-[#9292A5] hover:text-[#F8FAFC] hover:bg-[#171522] transition"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleEditFlow(flow)}
                          className="p-1.5 rounded-lg text-[#9292A5] hover:text-[#A855F7] hover:bg-[#8B5CF6]/15 transition"
                          title="Edit in Workflow Builder"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => duplicateFlow(flow.id)}
                          className="p-1.5 rounded-lg text-[#9292A5] hover:text-[#F8FAFC] hover:bg-[#171522] transition"
                          title="Duplicate Flow"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(flow)}
                          className="p-1.5 rounded-lg text-[#9292A5] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition"
                          title="Delete Flow"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={filteredFlows.length}
            pageSize={PAGE_SIZE}
            onPageChange={setCurrentPage}
          />
        </Card>
      )}

      {/* Flow Quick View Modal */}
      {previewFlow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-[#11111B] border border-[#272437] shadow-card-elevated p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#F8FAFC]">{previewFlow.name}</h3>
                <p className="text-xs text-[#9292A5] mt-1">{previewFlow.description || 'Custom automation workflow'}</p>
              </div>
              <Badge variant={previewFlow.active ? 'success' : 'neutral'}>
                {previewFlow.active ? 'Active' : 'Inactive'}
              </Badge>
            </div>

            <div className="p-3.5 rounded-xl bg-[#08080D] border border-[#272437] space-y-2">
              <div className="text-[11px] font-mono uppercase text-[#9292A5]">Workflow Steps ({previewFlow.nodes.length})</div>
              {previewFlow.nodes.map((n, i) => (
                <div key={n.id} className="flex items-center gap-2 text-xs text-[#F8FAFC]">
                  <span className="w-5 h-5 rounded-md bg-[#171522] border border-[#272437] flex items-center justify-center text-[10px] font-mono text-[#A855F7]">
                    {i + 1}
                  </span>
                  <span className="font-medium">{n.label}</span>
                  <span className="text-[10px] text-[#9292A5] font-mono">({n.type})</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setPreviewFlow(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-[#171522] border border-[#272437] text-[#F8FAFC]"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const target = previewFlow;
                  setPreviewFlow(null);
                  handleEditFlow(target);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary"
              >
                Open in Builder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Automation Flow"
        description={`Are you sure you want to permanently delete "${deleteTarget?.name}"?`}
        confirmLabel="Delete Flow"
        onConfirm={() => {
          if (deleteTarget) deleteFlow(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
