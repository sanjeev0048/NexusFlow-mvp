import React, { useRef, useEffect, useState } from 'react';
import { 
  Users, DollarSign, Package, Clock, BarChart3, Bot, GitBranch, 
  Sparkles, RotateCw, Play, Pause, ZoomIn, ZoomOut
} from 'lucide-react';

export interface EcosystemNode {
  id: string;
  name: string;
  tagline: string;
  category: string;
  color: string;
  lightColor: string;
  iconName: string;
  baseRadius: number;
  speed: number;
  phase: number;
  tilt: number;
  stats: { label: string; value: string }[];
  description: string;
}

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'crm',
    name: 'CRM',
    tagline: 'High-Intent Deal Conversion',
    category: 'Sales Operations',
    color: '#818CF8',
    lightColor: 'rgba(129, 140, 248, 0.95)',
    iconName: 'Users',
    baseRadius: 180,
    speed: 0.007,
    phase: 0,
    tilt: 0.35,
    stats: [
      { label: 'Active Pipeline', value: '$412K' },
      { label: 'Win Rate', value: '76.4%' }
    ],
    description: 'Autonomous deal scoring, Kanban stage progression, and omnichannel inbound contact routing.'
  },
  {
    id: 'finance',
    name: 'Finance',
    tagline: 'Real-Time Capital Telemetry',
    category: 'Financial Operations',
    color: '#2DD4BF',
    lightColor: 'rgba(45, 212, 191, 0.95)',
    iconName: 'DollarSign',
    baseRadius: 210,
    speed: -0.006,
    phase: (Math.PI * 2) / 7,
    tilt: -0.28,
    stats: [
      { label: 'Operating Margin', value: '48.2%' },
      { label: 'Runway', value: '36 Mo' }
    ],
    description: 'Tax-compliant automated invoicing, receivables dunning, and synchronized expense tracking.'
  },
  {
    id: 'inventory',
    name: 'Inventory',
    tagline: 'Autonomous Stock Balances',
    category: 'Supply Chain',
    color: '#38BDF8',
    lightColor: 'rgba(56, 189, 248, 0.95)',
    iconName: 'Package',
    baseRadius: 195,
    speed: 0.008,
    phase: (Math.PI * 4) / 7,
    tilt: 0.42,
    stats: [
      { label: 'Stock Health', value: '98.4%' },
      { label: 'SKU Monitored', value: '14 Active' }
    ],
    description: 'Proactive safety buffer alerts, supplier purchase order drafts, and real-time SKU valuation.'
  },
  {
    id: 'hr',
    name: 'HR',
    tagline: 'Live Shift Telemetry',
    category: 'People Ops',
    color: '#FBBF24',
    lightColor: 'rgba(251, 191, 36, 0.95)',
    iconName: 'Clock',
    baseRadius: 220,
    speed: -0.005,
    phase: (Math.PI * 6) / 7,
    tilt: -0.38,
    stats: [
      { label: 'Attendance', value: '100% Sync' },
      { label: 'Active Shifts', value: '24 Clocked' }
    ],
    description: '1-click punch shift tracking, departmental headcount rosters, and automatic payroll valuation.'
  },
  {
    id: 'analytics',
    name: 'Analytics',
    tagline: 'Continuous Executive KPIs',
    category: 'Business Telemetry',
    color: '#C084FC',
    lightColor: 'rgba(192, 132, 252, 0.95)',
    iconName: 'BarChart3',
    baseRadius: 175,
    speed: 0.009,
    phase: (Math.PI * 8) / 7,
    tilt: 0.22,
    stats: [
      { label: 'Latency', value: '0.02s' },
      { label: 'Data Points', value: '1.4M / hr' }
    ],
    description: 'Multi-dimensional financial and operational visualization with instant CSV telemetry exports.'
  },
  {
    id: 'flowai',
    name: 'FlowAI',
    tagline: 'Grounded Gemini 1.5 Pro',
    category: 'AI Synthesis',
    color: '#A855F7',
    lightColor: 'rgba(168, 85, 247, 0.95)',
    iconName: 'Bot',
    baseRadius: 205,
    speed: -0.007,
    phase: (Math.PI * 10) / 7,
    tilt: -0.45,
    stats: [
      { label: 'Accuracy', value: '99.2%' },
      { label: 'Model', value: 'Gemini Pro' }
    ],
    description: 'Natural language queries over live Postgres context with pgvector embeddings and offline fallback.'
  },
  {
    id: 'automation',
    name: 'Automation',
    tagline: 'MCP Governed Pipelines',
    category: 'Automation Engine',
    color: '#34D399',
    lightColor: 'rgba(52, 211, 153, 0.95)',
    iconName: 'GitBranch',
    baseRadius: 230,
    speed: 0.006,
    phase: (Math.PI * 12) / 7,
    tilt: 0.32,
    stats: [
      { label: 'Executions', value: '2,410' },
      { label: 'Success Rate', value: '99.4%' }
    ],
    description: 'Visual drag-and-connect event trigger canvas with strict Model Context Protocol safety controls.'
  }
];

interface ThreeBusinessEcosystemProps {
  onSelectModule?: (nodeId: string) => void;
  selectedModuleId?: string | null;
  interactive?: boolean;
  className?: string;
  showControls?: boolean;
}

export const ThreeBusinessEcosystem: React.FC<ThreeBusinessEcosystemProps> = ({
  onSelectModule,
  selectedModuleId,
  interactive = true,
  className = '',
  showControls = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Active interaction states
  const [activeNode, setActiveNode] = useState<EcosystemNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<EcosystemNode | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewPreset, setViewPreset] = useState<'perspective' | 'top' | 'front'>('perspective');

  // Camera & 3D rotation state
  const rotRef = useRef({ x: 0.38, y: -0.45, targetX: 0.38, targetY: -0.45 });
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const nodePositionsRef = useRef<{ node: EcosystemNode; screenX: number; screenY: number; radius: number; z: number }[]>([]);
  const animTimeRef = useRef(0);

  // Sync external selectedModuleId
  useEffect(() => {
    if (selectedModuleId) {
      const found = ECOSYSTEM_NODES.find(n => n.id === selectedModuleId);
      if (found) setActiveNode(found);
    }
  }, [selectedModuleId]);

  // Main 3D Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const handleResize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // 3D Particles Background Cloud
    const particles = Array.from({ length: 70 }, () => ({
      x: (Math.random() - 0.5) * 600,
      y: (Math.random() - 0.5) * 450,
      z: (Math.random() - 0.5) * 500,
      size: Math.random() * 2 + 0.8,
      speed: Math.random() * 0.002 + 0.001,
      alpha: Math.random() * 0.4 + 0.1
    }));

    // Render loop
    const render = () => {
      if (!canvas || !containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      if (!isPaused) {
        animTimeRef.current += 0.014;
      }

      // Smooth inertia rotation
      rotRef.current.x += (rotRef.current.targetX - rotRef.current.x) * 0.08;
      rotRef.current.y += (rotRef.current.targetY - rotRef.current.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const fov = 420 * zoomLevel;

      // 3D projection matrix helper
      const project3D = (x: number, y: number, z: number) => {
        const cosY = Math.cos(rotRef.current.y);
        const sinY = Math.sin(rotRef.current.y);
        const x1 = x * cosY - z * sinY;
        const z1 = z * cosY + x * sinY;

        const cosX = Math.cos(rotRef.current.x);
        const sinX = Math.sin(rotRef.current.x);
        const y2 = y * cosX - z1 * sinX;
        const z2 = z1 * cosX + y * sinX;

        const distance = fov / (fov + z2 + 380);
        return {
          screenX: centerX + x1 * distance,
          screenY: centerY + y2 * distance,
          scale: distance,
          z: z2
        };
      };

      // 1. Draw subtle ambient particle cosmos
      particles.forEach(p => {
        const proj = project3D(p.x, p.y, p.z);
        if (proj.scale > 0) {
          ctx.beginPath();
          ctx.arc(proj.screenX, proj.screenY, p.size * proj.scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(129, 140, 248, ${p.alpha * proj.scale})`;
          ctx.fill();
        }
      });

      // 2. Draw 3D Concentric Gyroscope Orbital Rings
      const ringRadii = [150, 190, 230];
      ringRadii.forEach((radius, rIdx) => {
        ctx.beginPath();
        const segments = 48;
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          const rx = Math.cos(theta) * radius;
          const rz = Math.sin(theta) * radius;
          const ry = Math.sin(theta * 2 + animTimeRef.current * 0.5 + rIdx) * 12;
          const pt = project3D(rx, ry, rz);
          if (i === 0) ctx.moveTo(pt.screenX, pt.screenY);
          else ctx.lineTo(pt.screenX, pt.screenY);
        }
        ctx.strokeStyle = `rgba(129, 140, 248, ${0.1 - rIdx * 0.025})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // 3. Compute Positions for all Business Ecosystem Modules
      const computedNodes: {
        node: EcosystemNode;
        screenX: number;
        screenY: number;
        scale: number;
        radius: number;
        z: number;
      }[] = [];

      ECOSYSTEM_NODES.forEach((node) => {
        const currentAngle = node.phase + animTimeRef.current * (isPaused ? 0 : 0.8) * node.speed * 60;
        const x = Math.cos(currentAngle) * node.baseRadius;
        const z = Math.sin(currentAngle) * node.baseRadius;
        const y = Math.sin(currentAngle * 2 + animTimeRef.current) * (node.baseRadius * node.tilt * 0.4);

        const proj = project3D(x, y, z);
        const nodeRadius = 24 * proj.scale;

        computedNodes.push({
          node,
          screenX: proj.screenX,
          screenY: proj.screenY,
          scale: proj.scale,
          radius: nodeRadius,
          z: proj.z
        });
      });

      // Depth sorting (painter's algorithm)
      computedNodes.sort((a, b) => b.z - a.z);
      nodePositionsRef.current = computedNodes;

      // Project central NexusFlow Core
      const coreProj = project3D(0, 0, 0);

      // 4. Draw Animated Telemetry Connection Beams from Core to Modules
      computedNodes.forEach(({ node, screenX, screenY, scale }) => {
        const isTargetActive = activeNode?.id === node.id || hoveredNode?.id === node.id;

        ctx.beginPath();
        ctx.moveTo(coreProj.screenX, coreProj.screenY);
        const ctrlX = (coreProj.screenX + screenX) / 2 + Math.sin(animTimeRef.current * 2) * 15;
        const ctrlY = (coreProj.screenY + screenY) / 2 - 20;
        ctx.quadraticCurveTo(ctrlX, ctrlY, screenX, screenY);

        const beamGrad = ctx.createLinearGradient(coreProj.screenX, coreProj.screenY, screenX, screenY);
        if (isTargetActive) {
          beamGrad.addColorStop(0, '#818CF8');
          beamGrad.addColorStop(0.5, node.color);
          beamGrad.addColorStop(1, '#2DD4BF');
          ctx.strokeStyle = beamGrad;
          ctx.lineWidth = 2.5 * scale;
        } else {
          beamGrad.addColorStop(0, 'rgba(129, 140, 248, 0.28)');
          beamGrad.addColorStop(1, `${node.color}33`);
          ctx.strokeStyle = beamGrad;
          ctx.lineWidth = 1 * scale;
        }
        ctx.stroke();

        // Traveling photon pulse
        const photonT = (animTimeRef.current * 0.8 + node.phase) % 1;
        const photonX = (1 - photonT) * (1 - photonT) * coreProj.screenX + 2 * (1 - photonT) * photonT * ctrlX + photonT * photonT * screenX;
        const photonY = (1 - photonT) * (1 - photonT) * coreProj.screenY + 2 * (1 - photonT) * photonT * ctrlY + photonT * photonT * screenY;

        ctx.beginPath();
        ctx.arc(photonX, photonY, (isTargetActive ? 4.5 : 2.5) * scale, 0, Math.PI * 2);
        ctx.fillStyle = isTargetActive ? '#FFFFFF' : node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // 5. Draw Glowing Central NexusFlow Core
      const corePulse = Math.sin(animTimeRef.current * 2.5) * 4;
      const coreRadius = (38 + corePulse) * coreProj.scale;

      const coreAura = ctx.createRadialGradient(
        coreProj.screenX, coreProj.screenY, coreRadius * 0.2,
        coreProj.screenX, coreProj.screenY, coreRadius * 2.8
      );
      coreAura.addColorStop(0, 'rgba(129, 140, 248, 0.45)');
      coreAura.addColorStop(0.5, 'rgba(45, 212, 191, 0.18)');
      coreAura.addColorStop(1, 'rgba(8, 11, 20, 0)');

      ctx.beginPath();
      ctx.arc(coreProj.screenX, coreProj.screenY, coreRadius * 2.8, 0, Math.PI * 2);
      ctx.fillStyle = coreAura;
      ctx.fill();

      // Core Glass Sphere
      ctx.beginPath();
      ctx.arc(coreProj.screenX, coreProj.screenY, coreRadius, 0, Math.PI * 2);
      const coreBodyGrad = ctx.createRadialGradient(
        coreProj.screenX - coreRadius * 0.3, coreProj.screenY - coreRadius * 0.3, coreRadius * 0.1,
        coreProj.screenX, coreProj.screenY, coreRadius
      );
      coreBodyGrad.addColorStop(0, '#FFFFFF');
      coreBodyGrad.addColorStop(0.3, '#818CF8');
      coreBodyGrad.addColorStop(0.8, '#101827');
      coreBodyGrad.addColorStop(1, '#080B14');
      ctx.fillStyle = coreBodyGrad;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 2 * coreProj.scale;
      ctx.fill();
      ctx.stroke();

      // Core Text Label
      ctx.font = `bold ${Math.max(10, Math.round(11 * coreProj.scale))}px Inter, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('NEXUSFLOW', coreProj.screenX, coreProj.screenY - 3);

      ctx.font = `${Math.max(8, Math.round(8 * coreProj.scale))}px JetBrains Mono, monospace`;
      ctx.fillStyle = '#2DD4BF';
      ctx.fillText('CORE OS', coreProj.screenX, coreProj.screenY + 11);

      // 6. Draw 3D Floating Business Modules
      computedNodes.forEach(({ node, screenX, screenY, scale, radius }) => {
        const isTargetActive = activeNode?.id === node.id || hoveredNode?.id === node.id;
        const effRadius = isTargetActive ? radius * 1.35 : radius;

        if (isTargetActive) {
          const activeGlow = ctx.createRadialGradient(
            screenX, screenY, effRadius * 0.5,
            screenX, screenY, effRadius * 2.2
          );
          activeGlow.addColorStop(0, `${node.color}66`);
          activeGlow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.beginPath();
          ctx.arc(screenX, screenY, effRadius * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = activeGlow;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(screenX, screenY, effRadius, 0, Math.PI * 2);
        const nodeBodyGrad = ctx.createRadialGradient(
          screenX - effRadius * 0.3, screenY - effRadius * 0.3, effRadius * 0.1,
          screenX, screenY, effRadius
        );
        nodeBodyGrad.addColorStop(0, '#1E293B');
        nodeBodyGrad.addColorStop(0.7, '#0F172A');
        nodeBodyGrad.addColorStop(1, '#080B14');

        ctx.fillStyle = nodeBodyGrad;
        ctx.strokeStyle = isTargetActive ? node.color : 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = (isTargetActive ? 2.5 : 1.2) * scale;
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(screenX, screenY, 4 * scale, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label pill
        const fontSize = Math.max(9, Math.round(11 * scale));
        ctx.font = `600 ${fontSize}px Inter, sans-serif`;
        const textWidth = ctx.measureText(node.name).width;

        const pillW = textWidth + 14 * scale;
        const pillH = 18 * scale;
        const pillY = screenY + effRadius + 8 * scale;

        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(screenX - pillW / 2, pillY - pillH / 2, pillW, pillH, 6 * scale);
        } else {
          ctx.rect(screenX - pillW / 2, pillY - pillH / 2, pillW, pillH);
        }
        ctx.fillStyle = isTargetActive ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.75)';
        ctx.strokeStyle = isTargetActive ? node.color : 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isTargetActive ? '#FFFFFF' : '#94A3B8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.name, screenX, pillY);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPaused, zoomLevel]);

  // Pointer interactions
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (isDraggingRef.current) {
      const deltaX = e.clientX - dragStartRef.current.x;
      const deltaY = e.clientY - dragStartRef.current.y;

      rotRef.current.targetY += deltaX * 0.005;
      rotRef.current.targetX = Math.max(-1.1, Math.min(1.1, rotRef.current.targetX + deltaY * 0.005));

      dragStartRef.current = { x: e.clientX, y: e.clientY };
    } else {
      const hit = nodePositionsRef.current.find(item => {
        const dx = mouseX - item.screenX;
        const dy = mouseY - item.screenY;
        return Math.sqrt(dx * dx + dy * dy) <= item.radius + 15;
      });

      setHoveredNode(hit ? hit.node : null);
      if (canvasRef.current) {
        canvasRef.current.style.cursor = hit ? 'pointer' : 'grab';
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const dist = Math.hypot(e.clientX - dragStartRef.current.x, e.clientY - dragStartRef.current.y);
    if (dist < 5 && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const hit = nodePositionsRef.current.find(item => {
        const dx = mouseX - item.screenX;
        const dy = mouseY - item.screenY;
        return Math.sqrt(dx * dx + dy * dy) <= item.radius + 15;
      });

      if (hit) {
        setActiveNode(hit.node);
        onSelectModule?.(hit.node.id);
      }
    }
  };

  const applyPreset = (preset: 'perspective' | 'top' | 'front') => {
    setViewPreset(preset);
    if (preset === 'perspective') {
      rotRef.current.targetX = 0.38;
      rotRef.current.targetY = -0.45;
    } else if (preset === 'top') {
      rotRef.current.targetX = 1.35;
      rotRef.current.targetY = 0;
    } else if (preset === 'front') {
      rotRef.current.targetX = 0;
      rotRef.current.targetY = 0;
    }
  };

  const activeDisplayNode = hoveredNode || activeNode || ECOSYSTEM_NODES[0];

  return (
    <div ref={containerRef} className={`relative w-full h-full min-h-[460px] select-none flex flex-col justify-between overflow-hidden ${className}`}>
      {/* 3D WebGL Canvas Layer */}
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          isDraggingRef.current = false;
          setHoveredNode(null);
        }}
        className="absolute inset-0 w-full h-full touch-none z-10"
      />

      {/* Top Telemetry Header & Presets */}
      <div className="relative z-20 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2DD4BF] animate-ping" />
          <span className="text-xs font-mono text-white/90 font-semibold tracking-wider uppercase">
            3D ECOSYSTEM MATRIX
          </span>
          <span className="text-[10px] font-mono text-[#818CF8] bg-[#818CF8]/10 px-2 py-0.5 rounded-full border border-[#818CF8]/25">
            7 Orbiting Nodes
          </span>
        </div>

        {showControls && (
          <div className="flex items-center gap-1 bg-[#101827]/80 backdrop-blur-md p-1 rounded-xl border border-white/10 pointer-events-auto">
            <button
              onClick={() => applyPreset('perspective')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                viewPreset === 'perspective' ? 'bg-[#818CF8] text-[#080B14] font-bold' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Perspective
            </button>
            <button
              onClick={() => applyPreset('top')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                viewPreset === 'top' ? 'bg-[#818CF8] text-[#080B14] font-bold' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Top-Down
            </button>
            <button
              onClick={() => applyPreset('front')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                viewPreset === 'front' ? 'bg-[#818CF8] text-[#080B14] font-bold' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Frontal
            </button>
          </div>
        )}
      </div>

      {/* Interactive Bottom Inspection Card Overlay */}
      <div className="relative z-20 p-4 sm:p-6 flex flex-col sm:flex-row items-end sm:items-center justify-between gap-4 pointer-events-none">
        <div className="w-full sm:max-w-md p-4 rounded-2xl bg-[#101827]/90 backdrop-blur-xl border border-white/15 shadow-card-elevated pointer-events-auto transition-all duration-300">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeDisplayNode.color }} />
              <span className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                {activeDisplayNode.category}
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#2DD4BF] bg-[#2DD4BF]/10 px-2 py-0.5 rounded border border-[#2DD4BF]/20">
              Live Core Sync
            </span>
          </div>

          <h3 className="text-base font-bold text-white tracking-tight flex items-center justify-between">
            <span>{activeDisplayNode.name}</span>
            <span className="text-xs font-normal text-[#94A3B8]">{activeDisplayNode.tagline}</span>
          </h3>

          <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed line-clamp-2">
            {activeDisplayNode.description}
          </p>

          <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-white/[0.08]">
            {activeDisplayNode.stats.map((s, idx) => (
              <div key={idx} className="p-1.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <div className="text-[10px] text-[#94A3B8] font-mono">{s.label}</div>
                <div className="text-xs font-bold text-white font-mono mt-0.5">{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {showControls && (
          <div className="flex items-center gap-2 bg-[#101827]/80 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 pointer-events-auto">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-[#94A3B8] hover:text-white transition"
              title={isPaused ? 'Resume Orbit' : 'Pause Orbit'}
            >
              {isPaused ? <Play className="w-4 h-4 fill-current text-[#2DD4BF]" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setZoomLevel(prev => Math.min(1.4, prev + 0.15))}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-[#94A3B8] hover:text-white transition"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoomLevel(prev => Math.max(0.7, prev - 0.15))}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-[#94A3B8] hover:text-white transition"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                applyPreset('perspective');
                setZoomLevel(1);
              }}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-[#94A3B8] hover:text-white transition"
              title="Reset View"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
