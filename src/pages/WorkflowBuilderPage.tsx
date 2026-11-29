import React, { useState, useRef, useMemo } from 'react';
import {
  ArrowLeft, Save, List, Play, Rocket, Plus, ZoomIn, ZoomOut, Maximize2,
  Sparkles, Trash2, Copy, CheckCircle2, AlertTriangle, X, Link2, Settings2,
  Zap, Mail, MessageSquare, CheckSquare, Database, UserPlus, GitBranch,
  Clock, Webhook, ShieldCheck, Users, ShoppingCart, Calendar, Activity
} from 'lucide-react';
import { AutomationFlow, Page, WorkflowEdge, WorkflowNode, WorkflowNodeCategory } from '../types';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Badge } from '../components/common/Badge';

interface WorkflowBuilderPageProps {
  setPage: (p: Page) => void;
}

interface NodeTemplate {
  category: WorkflowNodeCategory;
  type: string;
  label: string;
  description: string;
  defaultConfig: Record<string, string>;
}

const NODE_LIBRARY: NodeTemplate[] = [
  // TRIGGER NODES
  { category: 'trigger', type: 'New Lead', label: 'New Lead', description: 'When a CRM lead is created', defaultConfig: { source: 'All Channels' } },
  { category: 'trigger', type: 'New Customer', label: 'New Customer', description: 'When a lead converts to client', defaultConfig: { tier: 'Enterprise' } },
  { category: 'trigger', type: 'Incoming Message', label: 'Incoming Message', description: 'Email, WhatsApp or Inbox msg', defaultConfig: { channel: 'WhatsApp' } },
  { category: 'trigger', type: 'New Order', label: 'New Order', description: 'When a client order is placed', defaultConfig: { minAmount: '0' } },
  { category: 'trigger', type: 'Scheduled Trigger', label: 'Scheduled Trigger', description: 'Run on a recurring cron schedule', defaultConfig: { interval: 'Every Day 09:00' } },
  // ACTION NODES
  { category: 'action', type: 'Send Email', label: 'Send Email', description: 'Dispatch personalized email', defaultConfig: { template: 'Welcome Sequence' } },
  { category: 'action', type: 'Send WhatsApp', label: 'Send WhatsApp', description: 'Send WhatsApp template msg', defaultConfig: { template: 'Instant Reply' } },
  { category: 'action', type: 'Create Task', label: 'Create Task', description: 'Create operational follow-up', defaultConfig: { queue: 'Sales Ops' } },
  { category: 'action', type: 'Update CRM', label: 'Update CRM', description: 'Update lead stage or field', defaultConfig: { stage: 'Qualified' } },
  { category: 'action', type: 'Assign Employee', label: 'Assign Employee', description: 'Route to account executive', defaultConfig: { assignee: 'Sophia Chen' } },
  { category: 'action', type: 'Trigger FlowAI', label: 'Trigger FlowAI', description: 'AI enrichment & scoring', defaultConfig: { model: 'FlowAI-Enterprise' } },
  // CONDITION NODES
  { category: 'condition', type: 'If / Else', label: 'If / Else', description: 'Conditional branch split', defaultConfig: { expression: 'value > 10000' } },
  { category: 'condition', type: 'Lead Score', label: 'Lead Score', description: 'Check AI conversion score', defaultConfig: { operator: '>=', threshold: '80' } },
  { category: 'condition', type: 'Customer Status', label: 'Customer Status', description: 'Check Active/VIP status', defaultConfig: { status: 'Active' } },
  { category: 'condition', type: 'Payment Status', label: 'Payment Status', description: 'Verify invoice settlement', defaultConfig: { status: 'Paid' } },
  // OTHER NODES
  { category: 'other', type: 'Delay', label: 'Delay', description: 'Wait before next step', defaultConfig: { duration: '2 hours' } },
  { category: 'other', type: 'Webhook', label: 'Webhook', description: 'POST JSON to external URL', defaultConfig: { url: 'https://api.example.com/hook' } },
  { category: 'other', type: 'Human Approval', label: 'Human Approval', description: 'Pause for manager sign-off', defaultConfig: { approver: 'VP Ops' } },
];

const CATEGORY_STYLES: Record<WorkflowNodeCategory, { badge: string; border: string; accent: string; title: string }> = {
  trigger: { badge: 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/30', border: 'border-[#22C55E]/40', accent: '#22C55E', title: 'Trigger Nodes' },
  action: { badge: 'bg-[#8B5CF6]/15 text-[#A855F7] border-[#8B5CF6]/30', border: 'border-[#8B5CF6]/40', accent: '#8B5CF6', title: 'Action Nodes' },
  condition: { badge: 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/30', border: 'border-[#F59E0B]/40', accent: '#F59E0B', title: 'Condition Nodes' },
  other: { badge: 'bg-sky-500/15 text-sky-400 border-sky-500/30', border: 'border-sky-500/40', accent: '#38BDF8', title: 'Other Nodes' },
};

const NODE_WIDTH = 228;
const NODE_HEIGHT = 86;

export const WorkflowBuilderPage: React.FC<WorkflowBuilderPageProps> = ({ setPage }) => {
  const { user } = useAuth();
  const { flows, activeFlowId, setActiveFlowId, addFlow, updateFlow, addToast } = useData();

  const existingFlow = useMemo(
    () => flows.find((f) => f.id === activeFlowId) || null,
    [flows, activeFlowId]
  );

  const [flowId, setFlowId] = useState<string | null>(existingFlow?.id || null);
  const [flowName, setFlowName] = useState(existingFlow?.name || 'Untitled Business Workflow');
  const [nodes, setNodes] = useState<WorkflowNode[]>(
    existingFlow?.nodes || [
      {
        id: 'n-init-1',
        category: 'trigger',
        type: 'New Lead',
        label: 'New Lead',
        description: 'When a CRM lead is created',
        x: 120,
        y: 160,
        config: { source: 'All Channels' },
      },
    ]
  );
  const [edges, setEdges] = useState<WorkflowEdge[]>(existingFlow?.edges || []);
  const [isPublished, setIsPublished] = useState<boolean>(existingFlow?.published || false);

  // Canvas interaction state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0 });
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  // Selection & Connection state
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [connectingFromId, setConnectingFromId] = useState<string | null>(null);
  const [showPalette, setShowPalette] = useState(true);
  const [showFlowsDropdown, setShowFlowsDropdown] = useState(false);

  // Preview Execution state
  const [previewLog, setPreviewLog] = useState<string[] | null>(null);

  // AI Assistant state
  const [aiPrompt, setAiPrompt] = useState('');

  const canvasRef = useRef<HTMLDivElement>(null);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) || null,
    [nodes, selectedNodeId]
  );

  // Flow Health Validation
  const health = useMemo(() => {
    const triggers = nodes.filter((n) => n.category === 'trigger');
    const issues: string[] = [];
    if (nodes.length === 0) issues.push('Canvas has no nodes.');
    if (triggers.length === 0) issues.push('Add at least one Trigger node.');
    if (nodes.length > 1) {
      const connectedIds = new Set<string>();
      edges.forEach((e) => {
        connectedIds.add(e.source);
        connectedIds.add(e.target);
      });
      const isolated = nodes.filter((n) => !connectedIds.has(n.id));
      if (isolated.length > 0) {
        issues.push(`${isolated.length} disconnected node(s) detected.`);
      }
    }
    return {
      valid: issues.length === 0,
      issues,
      statusText: issues.length === 0 ? 'Healthy • Ready for Preview' : issues[0],
    };
  }, [nodes, edges]);

  const loadFlowIntoBuilder = (flow: AutomationFlow) => {
    setFlowId(flow.id);
    setActiveFlowId(flow.id);
    setFlowName(flow.name);
    setNodes(flow.nodes);
    setEdges(flow.edges);
    setIsPublished(flow.published);
    setSelectedNodeId(null);
    setPreviewLog(null);
    setShowFlowsDropdown(false);
  };

  const addNodeToCanvas = (tpl: NodeTemplate, customX?: number, customY?: number) => {
    const offset = nodes.length * 28;
    const newNode: WorkflowNode = {
      id: `n-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      category: tpl.category,
      type: tpl.type,
      label: tpl.label,
      description: tpl.description,
      x: customX ?? Math.round((240 - pan.x + offset) / zoom),
      y: customY ?? Math.round((140 - pan.y + (offset % 140)) / zoom),
      config: { ...tpl.defaultConfig },
    };
    setNodes((prev) => [...prev, newNode]);
    setSelectedNodeId(newNode.id);
  };

  const handleDropOnCanvas = (e: React.DragEvent) => {
    e.preventDefault();
    const raw = e.dataTransfer.getData('application/nexus-node');
    if (!raw || !canvasRef.current) return;
    try {
      const tpl: NodeTemplate = JSON.parse(raw);
      const rect = canvasRef.current.getBoundingClientRect();
      const x = Math.round((e.clientX - rect.left - pan.x) / zoom - NODE_WIDTH / 2);
      const y = Math.round((e.clientY - rect.top - pan.y) / zoom - NODE_HEIGHT / 2);
      addNodeToCanvas(tpl, x, y);
    } catch {}
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setSelectedNodeId(null);
      setConnectingFromId(null);
      setIsPanning(true);
      panStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan({ x: e.clientX - panStart.current.x, y: e.clientY - panStart.current.y });
      return;
    }
    if (draggingNodeId && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = Math.round((e.clientX - rect.left - pan.x) / zoom - dragOffset.current.x);
      const y = Math.round((e.clientY - rect.top - pan.y) / zoom - dragOffset.current.y);
      setNodes((prev) => prev.map((n) => (n.id === draggingNodeId ? { ...n, x, y } : n)));
    }
  };

  const handleCanvasMouseUp = () => {
    setIsPanning(false);
    setDraggingNodeId(null);
  };

  const handleNodeMouseDown = (e: React.MouseEvent, node: WorkflowNode) => {
    e.stopPropagation();
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const pointerX = (e.clientX - rect.left - pan.x) / zoom;
    const pointerY = (e.clientY - rect.top - pan.y) / zoom;
    dragOffset.current = { x: pointerX - node.x, y: pointerY - node.y };
    setDraggingNodeId(node.id);
    setSelectedNodeId(node.id);
  };

  const completeConnection = (targetId: string) => {
    if (!connectingFromId || connectingFromId === targetId) {
      setConnectingFromId(null);
      return;
    }
    const exists = edges.some((e) => e.source === connectingFromId && e.target === targetId);
    if (!exists) {
      setEdges((prev) => [
        ...prev,
        { id: `e-${Date.now()}`, source: connectingFromId, target: targetId },
      ]);
    }
    setConnectingFromId(null);
  };

  const deleteNode = (id: string) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setEdges((prev) => prev.filter((e) => e.source !== id && e.target !== id));
    if (selectedNodeId === id) setSelectedNodeId(null);
  };

  const duplicateNode = (node: WorkflowNode) => {
    const copy: WorkflowNode = {
      ...node,
      id: `n-${Date.now()}`,
      label: `${node.label} (Copy)`,
      x: node.x + 40,
      y: node.y + 40,
      config: { ...node.config },
    };
    setNodes((prev) => [...prev, copy]);
    setSelectedNodeId(copy.id);
  };

  const handleSave = (publishFlag?: boolean) => {
    const aiEnabled = nodes.some((n) => n.type === 'Trigger FlowAI' || n.type === 'Lead Score');
    const publishedState = publishFlag ?? isPublished;

    if (flowId) {
      updateFlow(flowId, {
        name: flowName.trim() || 'Untitled Workflow',
        nodes,
        edges,
        aiEnabled,
        published: publishedState,
        active: publishedState ? true : existingFlow?.active ?? false,
      });
      addToast({
        type: 'success',
        title: publishedState ? 'Workflow Published' : 'Workflow Saved',
        message: `"${flowName}" persisted to workspace.`,
      });
    } else {
      const created = addFlow({
        name: flowName.trim() || 'Untitled Workflow',
        description: `Visual workflow with ${nodes.length} nodes`,
        createdBy: user?.name || 'Alex Morgan',
        active: publishedState,
        published: publishedState,
        aiEnabled,
        nodes,
        edges,
      });
      setFlowId(created.id);
      setActiveFlowId(created.id);
    }
    if (publishFlag !== undefined) setIsPublished(publishFlag);
  };

  const handlePublish = () => {
    if (!health.valid) {
      addToast({
        type: 'warning',
        title: 'Cannot Publish Yet',
        message: health.issues[0],
      });
      return;
    }
    handleSave(true);
  };

  const handlePreviewExecution = () => {
    if (!health.valid) {
      setPreviewLog([`Validation Warning: ${health.issues.join(' ')}`]);
      return;
    }
    const trigger = nodes.find((n) => n.category === 'trigger') || nodes[0];
    const visited: string[] = [];
    const queue: string[] = trigger ? [trigger.id] : [];
    const seen = new Set<string>();

    while (queue.length > 0) {
      const currId = queue.shift()!;
      if (seen.has(currId)) continue;
      seen.add(currId);
      const currNode = nodes.find((n) => n.id === currId);
      if (currNode) {
        visited.push(`[Preview] ${currNode.category.toUpperCase()}: ${currNode.label} (${currNode.type})`);
      }
      edges.filter((e) => e.source === currId).forEach((e) => queue.push(e.target));
    }
    visited.push('Note: Preview validates graph topology. Live execution requires backend workflow runner.');
    setPreviewLog(visited);
  };

  const handleGenerateFromAI = (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = aiPrompt.trim().toLowerCase();
    if (!prompt) return;

    const generatedNodes: WorkflowNode[] = [];
    const generatedEdges: WorkflowEdge[] = [];

    // Pick trigger
    let triggerTpl = NODE_LIBRARY.find((t) => t.type === 'New Lead')!;
    if (prompt.includes('order')) triggerTpl = NODE_LIBRARY.find((t) => t.type === 'New Order')!;
    else if (prompt.includes('message') || prompt.includes('whatsapp')) triggerTpl = NODE_LIBRARY.find((t) => t.type === 'Incoming Message')!;
    else if (prompt.includes('customer')) triggerTpl = NODE_LIBRARY.find((t) => t.type === 'New Customer')!;
    else if (prompt.includes('schedule') || prompt.includes('daily')) triggerTpl = NODE_LIBRARY.find((t) => t.type === 'Scheduled Trigger')!;

    const n1: WorkflowNode = {
      id: 'ai-n1',
      category: triggerTpl.category,
      type: triggerTpl.type,
      label: triggerTpl.label,
      description: triggerTpl.description,
      x: 80,
      y: 160,
      config: { ...triggerTpl.defaultConfig },
    };
    generatedNodes.push(n1);

    let lastId = n1.id;
    let nextX = 360;

    const maybeAdd = (cond: boolean, typeName: string, yPos = 160) => {
      if (!cond) return;
      const tpl = NODE_LIBRARY.find((t) => t.type === typeName);
      if (!tpl) return;
      const id = `ai-n-${generatedNodes.length + 1}`;
      generatedNodes.push({
        id,
        category: tpl.category,
        type: tpl.type,
        label: tpl.label,
        description: tpl.description,
        x: nextX,
        y: yPos,
        config: { ...tpl.defaultConfig },
      });
      generatedEdges.push({ id: `ai-e-${generatedEdges.length + 1}`, source: lastId, target: id });
      lastId = id;
      nextX += 280;
    };

    maybeAdd(prompt.includes('ai') || prompt.includes('score') || prompt.includes('qualify'), 'Trigger FlowAI');
    maybeAdd(prompt.includes('score') || prompt.includes('if') || prompt.includes('condition'), 'Lead Score');
    maybeAdd(prompt.includes('whatsapp'), 'Send WhatsApp');
    maybeAdd(prompt.includes('email') || prompt.includes('notify'), 'Send Email');
    maybeAdd(prompt.includes('assign') || prompt.includes('team') || prompt.includes('sales'), 'Assign Employee');
    maybeAdd(prompt.includes('crm') || prompt.includes('update'), 'Update CRM');
    maybeAdd(prompt.includes('task'), 'Create Task');
    maybeAdd(prompt.includes('delay') || prompt.includes('wait'), 'Delay');
    maybeAdd(prompt.includes('approv'), 'Human Approval');

    // Ensure at least one action if only trigger was matched
    if (generatedNodes.length === 1) {
      maybeAdd(true, 'Trigger FlowAI');
      maybeAdd(true, 'Send Email');
    }

    setNodes(generatedNodes);
    setEdges(generatedEdges);
    setFlowName(aiPrompt.trim().slice(0, 42));
    setSelectedNodeId(generatedNodes[0].id);
    setAiPrompt('');
    addToast({
      type: 'success',
      title: 'FlowAI Generated Graph',
      message: `Built a ${generatedNodes.length}-node workflow on the canvas.`,
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-112px)] min-h-[620px] rounded-2xl border border-[#272437] bg-[#08080D] overflow-hidden shadow-card-elevated">
      {/* TOP TOOLBAR */}
      <div className="bg-[#0B0D16] border-b border-[#272437] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setPage('automations')}
            className="px-3 py-1.5 rounded-xl bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/50 text-xs font-medium text-[#F8FAFC] flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Flows</span>
          </button>

          <input
            type="text"
            value={flowName}
            onChange={(e) => setFlowName(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#11111B] border border-[#272437] focus:border-[#8B5CF6] text-xs font-semibold text-[#F8FAFC] w-52 sm:w-64 focus:outline-none"
            aria-label="Flow Name"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 relative">
          <button
            onClick={() => setShowFlowsDropdown(!showFlowsDropdown)}
            className="px-3 py-1.5 rounded-xl bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/50 text-xs font-medium text-[#9292A5] hover:text-[#F8FAFC] flex items-center gap-1.5 transition"
          >
            <List className="w-3.5 h-3.5" />
            <span>Flows List</span>
          </button>

          {showFlowsDropdown && (
            <div className="absolute right-0 top-10 w-64 rounded-xl bg-[#11111B] border border-[#272437] shadow-card-elevated p-1.5 z-50 space-y-0.5">
              {flows.map((f) => (
                <button
                  key={f.id}
                  onClick={() => loadFlowIntoBuilder(f)}
                  className="w-full px-3 py-2 rounded-lg text-left text-xs hover:bg-[#171522] text-[#F8FAFC] flex items-center justify-between"
                >
                  <span className="truncate">{f.name}</span>
                  <span className="text-[10px] font-mono text-[#9292A5]">{f.nodes.length}n</span>
                </button>
              ))}
            </div>
          )}

          <button
            onClick={() => setShowPalette(!showPalette)}
            className="px-3 py-1.5 rounded-xl bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/50 text-xs font-medium text-[#F8FAFC] flex items-center gap-1.5 transition"
          >
            <Plus className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>New Node</span>
          </button>

          <button
            onClick={handlePreviewExecution}
            className="px-3 py-1.5 rounded-xl bg-[#171522] border border-[#272437] hover:border-[#22C55E]/50 text-xs font-medium text-[#F8FAFC] flex items-center gap-1.5 transition"
          >
            <Play className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>Preview</span>
          </button>

          <button
            onClick={() => handleSave()}
            className="px-3 py-1.5 rounded-xl bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/50 text-xs font-semibold text-[#F8FAFC] flex items-center gap-1.5 transition"
          >
            <Save className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>Save</span>
          </button>

          <button
            onClick={handlePublish}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-xs font-semibold text-white shadow-glow-primary hover:opacity-95 flex items-center gap-1.5 transition"
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>{isPublished ? 'Published' : 'Publish'}</span>
          </button>
        </div>
      </div>

      {/* FLOW HEALTH BAR */}
      <div className="bg-[#11111B] border-b border-[#272437] px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-3">
          <span className="font-mono uppercase tracking-wider text-[#9292A5]">Flow Health:</span>
          {health.valid ? (
            <span className="flex items-center gap-1.5 text-[#22C55E] font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{health.statusText}</span>
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-[#F59E0B] font-medium">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{health.statusText}</span>
            </span>
          )}
          {connectingFromId && (
            <span className="px-2 py-0.5 rounded bg-[#8B5CF6]/20 text-[#C084FC] border border-[#8B5CF6]/40">
              Click an input port (left dot) on another node to connect
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-[#9292A5] font-mono">
          <span>{nodes.length} nodes</span>
          <span>•</span>
          <span>{edges.length} edges</span>
          <span>•</span>
          <span>{Math.round(zoom * 100)}%</span>
        </div>
      </div>

      {/* MAIN WORKSPACE: LEFT PALETTE + CENTER CANVAS + RIGHT INSPECTOR */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        {/* Left Node Palette */}
        {showPalette && (
          <div className="w-60 bg-[#0B0D16] border-r border-[#272437] p-3 overflow-y-auto shrink-0 space-y-4">
            {(['trigger', 'action', 'condition', 'other'] as WorkflowNodeCategory[]).map((cat) => {
              const meta = CATEGORY_STYLES[cat];
              const items = NODE_LIBRARY.filter((n) => n.category === cat);
              return (
                <div key={cat}>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#9292A5] mb-1.5 px-1">
                    {meta.title}
                  </div>
                  <div className="space-y-1">
                    {items.map((tpl) => (
                      <button
                        key={tpl.type}
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('application/nexus-node', JSON.stringify(tpl));
                        }}
                        onClick={() => addNodeToCanvas(tpl)}
                        className="w-full p-2 rounded-xl bg-[#11111B] hover:bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/50 text-left transition group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#F8FAFC] group-hover:text-[#A855F7]">
                            {tpl.label}
                          </span>
                          <Plus className="w-3 h-3 text-[#9292A5] group-hover:text-[#F8FAFC]" />
                        </div>
                        <div className="text-[10px] text-[#9292A5] truncate mt-0.5">{tpl.description}</div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Interactive Node Canvas */}
        <div
          ref={canvasRef}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDropOnCanvas}
          onMouseDown={handleCanvasMouseDown}
          onMouseMove={handleCanvasMouseMove}
          onMouseUp={handleCanvasMouseUp}
          onMouseLeave={handleCanvasMouseUp}
          className="flex-1 relative bg-[#08080D] bg-dot-subtle overflow-hidden cursor-grab active:cursor-grabbing select-none"
        >
          {/* Zoom Controls */}
          <div className="absolute top-3 right-3 z-20 flex items-center gap-1 p-1 rounded-xl bg-[#11111B]/90 border border-[#272437] shadow-card-subtle">
            <button
              onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
              className="p-1.5 rounded-lg text-[#9292A5] hover:text-white hover:bg-[#171522]"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              className="px-2 py-1 rounded-lg text-[11px] font-mono text-[#F8FAFC] hover:bg-[#171522]"
              title="Reset View"
            >
              <Maximize2 className="w-3 h-3 inline mr-1" />
              {Math.round(zoom * 100)}%
            </button>
            <button
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.1).toFixed(2))))}
              className="p-1.5 rounded-lg text-[#9292A5] hover:text-white hover:bg-[#171522]"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Transformed Graph Layer */}
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: '0 0',
            }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* SVG Connections */}
            <svg className="overflow-visible w-full h-full pointer-events-auto">
              <defs>
                <linearGradient id="edge-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
              </defs>
              {edges.map((edge) => {
                const src = nodes.find((n) => n.id === edge.source);
                const tgt = nodes.find((n) => n.id === edge.target);
                if (!src || !tgt) return null;
                const x1 = src.x + NODE_WIDTH;
                const y1 = src.y + NODE_HEIGHT / 2;
                const x2 = tgt.x;
                const y2 = tgt.y + NODE_HEIGHT / 2;
                const dx = Math.max(50, Math.abs(x2 - x1) * 0.5);
                const pathD = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
                const midX = (x1 + x2) / 2;
                const midY = (y1 + y2) / 2;
                return (
                  <g key={edge.id} className="group">
                    <path
                      d={pathD}
                      fill="none"
                      stroke="url(#edge-grad)"
                      strokeWidth="2.2"
                      className="opacity-80 group-hover:opacity-100"
                    />
                    <circle
                      cx={midX}
                      cy={midY}
                      r="8"
                      fill="#171522"
                      stroke="#272437"
                      className="cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => setEdges((prev) => prev.filter((item) => item.id !== edge.id))}
                    />
                    <text
                      x={midX}
                      y={midY + 3}
                      textAnchor="middle"
                      fill="#EF4444"
                      fontSize="10"
                      className="pointer-events-none opacity-0 group-hover:opacity-100"
                    >
                      ×
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Draggable Nodes */}
            {nodes.map((node) => {
              const catStyle = CATEGORY_STYLES[node.category];
              const isSelected = selectedNodeId === node.id;
              return (
                <div
                  key={node.id}
                  style={{ left: node.x, top: node.y, width: NODE_WIDTH, minHeight: NODE_HEIGHT }}
                  onMouseDown={(e) => handleNodeMouseDown(e, node)}
                  className={`pointer-events-auto absolute rounded-2xl bg-[#11111B] border p-3 shadow-card-elevated cursor-move transition-shadow ${
                    isSelected
                      ? 'border-[#8B5CF6] ring-2 ring-[#8B5CF6]/30 shadow-glow-primary'
                      : `${catStyle.border} hover:border-[#8B5CF6]/60`
                  }`}
                >
                  {/* Input Port (Left) */}
                  {node.category !== 'trigger' && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        completeConnection(node.id);
                      }}
                      title="Input Port (click to finish connection)"
                      className={`absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#08080D] transition ${
                        connectingFromId && connectingFromId !== node.id
                          ? 'bg-[#22C55E] scale-125 animate-pulse'
                          : 'bg-[#272437] hover:bg-[#8B5CF6]'
                      }`}
                    />
                  )}

                  {/* Output Port (Right) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setConnectingFromId(connectingFromId === node.id ? null : node.id);
                    }}
                    title="Output Port (click to connect to another node)"
                    className={`absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#08080D] transition ${
                      connectingFromId === node.id
                        ? 'bg-[#A855F7] scale-125 ring-4 ring-[#8B5CF6]/30'
                        : 'bg-[#8B5CF6] hover:scale-110'
                    }`}
                  />

                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border ${catStyle.badge}`}>
                      {node.category}
                    </span>
                    <span className="text-[10px] font-mono text-[#9292A5] truncate">{node.type}</span>
                  </div>
                  <div className="text-xs font-bold text-[#F8FAFC] truncate">{node.label}</div>
                  <div className="text-[10px] text-[#9292A5] truncate mt-0.5">
                    {node.description || 'Configured step'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dry-Run Preview Drawer */}
          {previewLog && (
            <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:w-96 z-20 rounded-2xl bg-[#11111B]/95 border border-[#272437] shadow-card-elevated p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 text-[#22C55E]" />
                  Execution Preview Trace
                </span>
                <button onClick={() => setPreviewLog(null)} className="text-[#9292A5] hover:text-white">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="max-h-32 overflow-y-auto space-y-1 text-[11px] font-mono text-[#9292A5]">
                {previewLog.map((line, idx) => (
                  <div key={idx} className="text-[#F8FAFC]">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Node Configuration Inspector */}
        {selectedNode && (
          <div className="w-72 bg-[#0B0D16] border-l border-[#272437] p-4 overflow-y-auto shrink-0 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#272437]">
              <div className="flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-[#A855F7]" />
                <span className="text-xs font-bold text-[#F8FAFC]">Node Inspector</span>
              </div>
              <button onClick={() => setSelectedNodeId(null)} className="text-[#9292A5] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] text-[#9292A5] mb-1">Node Label</label>
                <input
                  type="text"
                  value={selectedNode.label}
                  onChange={(e) =>
                    setNodes((prev) =>
                      prev.map((n) => (n.id === selectedNode.id ? { ...n, label: e.target.value } : n))
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#11111B] border border-[#272437] text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>

              <div>
                <label className="block text-[11px] text-[#9292A5] mb-1">Description</label>
                <input
                  type="text"
                  value={selectedNode.description || ''}
                  onChange={(e) =>
                    setNodes((prev) =>
                      prev.map((n) => (n.id === selectedNode.id ? { ...n, description: e.target.value } : n))
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#11111B] border border-[#272437] text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>

              {Object.entries(selectedNode.config).map(([k, v]) => (
                <div key={k}>
                  <label className="block text-[11px] font-mono text-[#9292A5] capitalize mb-1">{k}</label>
                  <input
                    type="text"
                    value={v}
                    onChange={(e) =>
                      setNodes((prev) =>
                        prev.map((n) =>
                          n.id === selectedNode.id
                            ? { ...n, config: { ...n.config, [k]: e.target.value } }
                            : n
                        )
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#11111B] border border-[#272437] text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#272437] grid grid-cols-2 gap-2">
              <button
                onClick={() => duplicateNode(selectedNode)}
                className="px-3 py-2 rounded-xl bg-[#171522] border border-[#272437] hover:border-[#8B5CF6]/50 text-xs text-[#F8FAFC] flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Duplicate</span>
              </button>
              <button
                onClick={() => deleteNode(selectedNode.id)}
                className="px-3 py-2 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 hover:bg-[#EF4444]/20 text-xs text-[#EF4444] flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM AI WORKFLOW ASSISTANT */}
      <form
        onSubmit={handleGenerateFromAI}
        className="bg-[#0B0D16] border-t border-[#272437] px-4 py-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
      >
        <div className="flex items-center gap-2 text-[#A855F7] shrink-0">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs font-semibold">FlowAI Builder</span>
        </div>
        <input
          type="text"
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
          placeholder="Describe your workflow and let FlowAI build it..."
          className="flex-1 px-3.5 py-2 rounded-xl bg-[#11111B] border border-[#272437] text-xs text-[#F8FAFC] placeholder-[#9292A5]/60 focus:outline-none focus:border-[#8B5CF6]"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary hover:opacity-95 flex items-center justify-center gap-1.5 shrink-0 transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Generate Workflow</span>
        </button>
      </form>
    </div>
  );
};
