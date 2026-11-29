import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Layers, Users, DollarSign, Briefcase, GraduationCap, FolderKanban } from 'lucide-react';
import { Page } from '../../types';

interface HeroSectionProps {
  setPage: (p: Page) => void;
  onExploreClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ setPage, onExploreClick }) => {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Subtle 3D orbital particle & connection path canvas (lightweight, auto-pauses on reduced motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      t += 0.012;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2 + mouseTilt.x * 8;
      const cy = h / 2 + mouseTilt.y * 8;

      // Draw subtle 3D tilted orbital rings
      [115, 165].forEach((radius, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((idx === 0 ? 0.32 : -0.24) + Math.sin(t * 0.4) * 0.04);
        ctx.scale(1, 0.45);
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 0 ? 'rgba(139, 92, 246, 0.25)' : 'rgba(56, 189, 248, 0.16)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Orbiting light pulse
        const px = Math.cos(t * (idx === 0 ? 1 : -0.7)) * radius;
        const py = Math.sin(t * (idx === 0 ? 1 : -0.7)) * radius;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? '#A855F7' : '#38BDF8';
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mouseTilt, reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseTilt({ x: nx, y: ny });
  };

  const modules = [
    { label: 'CRM', sub: 'Pipeline & Leads', icon: Users, color: 'text-[#A855F7]', pos: 'top-6 left-4 sm:left-8' },
    { label: 'Projects', sub: 'Sprints & Tasks', icon: FolderKanban, color: 'text-[#38BDF8]', pos: 'top-6 right-4 sm:right-8' },
    { label: 'Finance', sub: 'Billing & Ledger', icon: DollarSign, color: 'text-[#22C55E]', pos: 'bottom-20 left-2 sm:left-6' },
    { label: 'Team Ops', sub: 'HR & Attendance', icon: Briefcase, color: 'text-[#8B5CF6]', pos: 'bottom-20 right-2 sm:right-6' },
    { label: 'Education', sub: 'Students & Courses', icon: GraduationCap, color: 'text-amber-400', pos: 'bottom-3 left-1/2 -translate-x-1/2' },
  ];

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative pt-14 sm:pt-20 pb-20 lg:pb-28 overflow-hidden border-b border-[#272437] bg-[#08080D]"
    >
      {/* Subtle Ambient Lighting */}
      <div className="absolute top-0 left-1/3 w-[560px] h-[380px] bg-[#8B5CF6]/15 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-[420px] h-[320px] bg-[#38BDF8]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Editorial Typography & Primary Focus */}
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111522] border border-[#272437] text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
              <span>NexusFlow • The Intelligent Business Operating System</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#F8FAFC] leading-[1.08]">
              Everything Your Business Needs.
              <br />
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#38BDF8] bg-clip-text text-transparent">
                Connected in One Place.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#9CA3AF] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              From managing clients and projects to tracking finances and team operations, NexusFlow brings your entire organization together in one intelligent workspace.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <button
                onClick={() => setPage('signup')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:opacity-95 text-white font-semibold text-sm shadow-glow-primary flex items-center justify-center gap-2 transition active:scale-95"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onExploreClick || (() => setPage('dashboard'))}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#111522] border border-[#272437] hover:border-[#8B5CF6]/50 text-[#F8FAFC] font-semibold text-sm transition"
              >
                Explore Platform
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#9CA3AF]">
              <span>Built for IT Companies</span>
              <span className="text-[#272437]">•</span>
              <span>Digital Agencies</span>
              <span className="text-[#272437]">•</span>
              <span>Educational Institutions</span>
            </div>
          </div>

          {/* RIGHT: Interactive 3D Floating Business Ecosystem */}
          <div className="lg:col-span-6">
            <div
              className="relative h-[400px] sm:h-[440px] rounded-3xl bg-[#0D101A] border border-[#272437] shadow-card-elevated overflow-hidden"
              style={{
                perspective: '1000px',
              }}
            >
              {/* WebGL-free 3D Orbital Canvas */}
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
              />

              {/* Central 3D NexusFlow Core */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 transition-transform duration-200 ease-out"
                style={{
                  transform: `translate(-50%, -50%) rotateX(${-mouseTilt.y * 8}deg) rotateY(${mouseTilt.x * 8}deg)`,
                }}
              >
                <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-[#171B2A] to-[#111522] border border-[#8B5CF6]/50 shadow-glow-primary flex flex-col items-center justify-center gap-1.5">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#8B5CF6] to-[#A855F7] flex items-center justify-center text-white shadow-lg">
                    <Layers className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#F8FAFC] tracking-tight">NexusFlow</span>
                </div>
              </div>

              {/* Floating Connected Business Modules */}
              {modules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.label}
                    className={`absolute ${mod.pos} z-20 px-3.5 py-2.5 rounded-2xl bg-[#111522]/95 border border-[#272437] hover:border-[#8B5CF6]/50 shadow-card-subtle transition-all duration-300 backdrop-blur-md`}
                    style={{
                      transform: reducedMotion
                        ? undefined
                        : `translate3d(${mouseTilt.x * -6}px, ${mouseTilt.y * -6}px, 0)`,
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-[#171B2A] border border-[#272437] flex items-center justify-center">
                        <Icon className={`w-4 h-4 ${mod.color}`} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#F8FAFC]">{mod.label}</div>
                        <div className="text-[10px] text-[#9CA3AF]">{mod.sub}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
