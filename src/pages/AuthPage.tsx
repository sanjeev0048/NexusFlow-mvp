import React, { useState } from 'react';
import {
  Shield, UserCheck, Briefcase, Sparkles, Lock, Mail, Eye, EyeOff,
  CheckCircle2, Workflow, TrendingUp, BellRing, ArrowRight, Loader2
} from 'lucide-react';
import { Page, UserRole } from '../types';
import { useAuth } from '../context/AuthContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { NexusLogo } from '../components/common/NexusLogo';

interface AuthPageProps {
  mode: 'login' | 'signup';
  setPage: (p: Page) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ mode, setPage }) => {
  const { loginWithEmail, signUpWithEmail, loginAsDemoUser, isSupabaseActive } = useAuth();

  const [email, setEmail] = useState('demo@nexusflow.io');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('Alex Morgan');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (mode === 'signup' && name.trim().length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Please enter a valid corporate email address.';
    }
    if (!forgotMode && password.length < 6) {
      return 'Password must be at least 6 characters long.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validationErr = validate();
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setLoading(true);
    try {
      if (forgotMode) {
        if (isSupabaseConfigured && supabase) {
          const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email);
          if (resetErr) throw resetErr;
        }
        setResetSent(true);
        setLoading(false);
        return;
      }

      if (mode === 'signup') {
        const res = await signUpWithEmail(name, email, password);
        if (res.error) setError(res.error);
        else setPage('dashboard');
      } else {
        const res = await loginWithEmail(email, password);
        if (res.error) setError(res.error);
        else setPage('dashboard');
      }
    } catch (err: any) {
      setError(err?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    if (isSupabaseConfigured && supabase) {
      setLoading(true);
      const { error: oauthErr } = await supabase.auth.signInWithOAuth({ provider: 'google' });
      if (oauthErr) {
        setError(oauthErr.message);
        setLoading(false);
      }
    } else {
      setError('Google OAuth requires Supabase configuration. Use Email or Instant Demo Personas below.');
    }
  };

  const handleDemoLogin = (role: UserRole) => {
    loginAsDemoUser(role);
    setPage('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#08080D] text-[#F8FAFC] flex flex-col lg:flex-row font-sans overflow-hidden">
      {/* LEFT PANEL – 40% Marketing Visual */}
      <div className="relative lg:w-[42%] bg-[#0B0D16] border-b lg:border-b-0 lg:border-r border-[#272437] p-8 lg:p-10 flex flex-col justify-between overflow-hidden">
        {/* Ambient Purple & Blue Lighting */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#8B5CF6]/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/15 blur-[110px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none" />

        {/* Top Logo */}
        <div className="relative z-10 flex items-center justify-between">
          <button onClick={() => setPage('landing')} className="text-left">
            <NexusLogo size="md" badge="OS" />
          </button>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#171522] border border-[#272437] text-[#A855F7]">
            Enterprise v2.4
          </span>
        </div>

        {/* Center Hero Copy & Floating 3D Executive Visual */}
        <div className="relative z-10 my-8 lg:my-6 space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight leading-[1.15] text-[#F8FAFC]">
              Your Entire Business.
              <br />
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-sky-400 bg-clip-text text-transparent">
                One Intelligent Ecosystem.
              </span>
            </h1>
            <p className="text-sm text-[#9292A5] max-w-md leading-relaxed">
              Connect your customers, teams, finance and operations through one intelligent platform.
            </p>
          </div>

          {/* Interactive Floating Business Ecosystem Showcase */}
          <div className="relative h-64 sm:h-72 rounded-2xl bg-[#11111B]/90 border border-[#272437] p-4 overflow-hidden shadow-card-elevated">
            {/* Glowing Connection Lines SVG */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 420 260" fill="none">
              <path
                d="M 110 70 C 170 70, 175 130, 210 130"
                stroke="url(#conn-purple)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M 210 130 C 250 130, 265 65, 315 65"
                stroke="url(#conn-blue)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M 210 130 C 250 130, 260 195, 305 195"
                stroke="url(#conn-purple)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <defs>
                <linearGradient id="conn-purple" x1="0" y1="0" x2="1" y2="0">
                  <stop stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#A855F7" />
                </linearGradient>
                <linearGradient id="conn-blue" x1="0" y1="0" x2="1" y2="0">
                  <stop stopColor="#A855F7" />
                  <stop offset="1" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
            </svg>

            {/* Central 3D-Styled Executive Portrait Card */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/30 via-[#171522] to-sky-500/20 border border-[#8B5CF6]/50 shadow-glow-primary flex items-center justify-center overflow-hidden">
                {/* Stylized 3D Executive Silhouette */}
                <svg viewBox="0 0 80 80" className="w-16 h-16">
                  <defs>
                    <linearGradient id="execSuit" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#4F46E5" />
                    </linearGradient>
                    <radialGradient id="execSkin" cx="50%" cy="40%" r="55%">
                      <stop offset="0%" stopColor="#FDE6D8" />
                      <stop offset="100%" stopColor="#D6A993" />
                    </radialGradient>
                  </defs>
                  <circle cx="40" cy="28" r="14" fill="url(#execSkin)" />
                  <path d="M26 24 C26 14, 54 14, 54 24 C51 18, 29 18, 26 24 Z" fill="#1E1B2E" />
                  <path d="M16 74 C16 54, 64 54, 64 74 Z" fill="url(#execSuit)" />
                  <path d="M35 54 L40 66 L45 54 Z" fill="#F8FAFC" />
                </svg>
                <span className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#22C55E] ring-2 ring-[#11111B]" />
              </div>
              <span className="mt-1.5 text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#171522] border border-[#272437] text-[#F8FAFC]">
                FlowAI Orchestrator
              </span>
            </div>

            {/* Floating CRM Notification Card */}
            <div className="absolute top-4 left-4 z-20 w-44 p-2.5 rounded-xl bg-[#171522]/95 border border-[#272437] shadow-card-subtle animate-floatSlow">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 rounded-md bg-[#8B5CF6]/20 text-[#A855F7] flex items-center justify-center">
                  <BellRing className="w-3 h-3" />
                </div>
                <span className="text-[10px] font-semibold text-[#F8FAFC]">CRM Lead Alert</span>
              </div>
              <div className="text-[11px] text-[#9292A5]">Acme Corp • \$45k Deal</div>
              <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-mono text-[#22C55E]">
                <span>Hot Score 94/100</span>
              </div>
            </div>

            {/* Floating AI Insights Card */}
            <div className="absolute top-4 right-4 z-20 w-40 p-2.5 rounded-xl bg-[#171522]/95 border border-[#272437] shadow-card-subtle">
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3 h-3 text-[#A855F7]" />
                <span className="text-[10px] font-semibold text-[#F8FAFC]">FlowAI Insight</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#22C55E]">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+24.8% Pipeline</span>
              </div>
            </div>

            {/* Floating Automation Activity Card */}
            <div className="absolute bottom-4 right-4 z-20 w-48 p-2.5 rounded-xl bg-[#171522]/95 border border-[#272437] shadow-card-subtle">
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-[#F8FAFC]">
                  <Workflow className="w-3 h-3 text-[#8B5CF6]" />
                  Auto-Qualification
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              </div>
              <div className="text-[10px] text-[#9292A5]">Synced 14 leads to Finance &amp; Slack</div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Footer */}
        <div className="relative z-10 flex items-center justify-between text-[11px] text-[#9292A5] pt-4 border-t border-[#272437]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>SOC2 Type II Ready</span>
          </span>
          <span className="font-mono">99.99% Uptime SLA</span>
        </div>
      </div>

      {/* RIGHT PANEL – 60% Centered Authentication Card */}
      <div className="flex-1 lg:w-[58%] flex items-center justify-center p-6 sm:p-10 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[360px] bg-[#8B5CF6]/10 blur-[140px] pointer-events-none rounded-full" />

        <div className="w-full max-w-md bg-[#11111B] border border-[#272437] rounded-2xl p-7 sm:p-8 shadow-card-elevated relative z-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#F8FAFC] tracking-tight">
              {forgotMode
                ? 'Reset Password'
                : mode === 'login'
                ? 'Welcome Back'
                : 'Create Your Account'}
            </h2>
            <p className="text-xs text-[#9292A5] mt-1">
              {forgotMode
                ? 'Enter your corporate email to receive recovery instructions.'
                : isSupabaseActive
                ? 'Sign in to your NexusFlow cloud workspace.'
                : 'Running in Local Demo Mode — instant workspace access.'}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#EF4444] text-xs">
              {error}
            </div>
          )}

          {resetSent && (
            <div className="mb-4 p-3 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>If an account exists for {email}, recovery instructions have been sent.</span>
            </div>
          )}

          {/* Google Login */}
          {!forgotMode && (
            <>
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#171522] hover:bg-[#1E1B2E] border border-[#272437] hover:border-[#8B5CF6]/40 text-xs font-semibold text-[#F8FAFC] flex items-center justify-center gap-2.5 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z" />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="my-5 flex items-center gap-3 text-[11px] text-[#9292A5]">
                <div className="flex-1 h-[1px] bg-[#272437]" />
                <span>or continue with email</span>
                <div className="flex-1 h-[1px] bg-[#272437]" />
              </div>
            </>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && !forgotMode && (
              <div>
                <label className="block text-xs font-medium text-[#9292A5] mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full px-3.5 py-2.5 bg-[#08080D] border border-[#272437] rounded-xl text-sm text-[#F8FAFC] placeholder-[#9292A5]/50 focus:outline-none focus:border-[#8B5CF6] transition"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#9292A5] mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#9292A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@nexusflow.io"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#08080D] border border-[#272437] rounded-xl text-sm text-[#F8FAFC] placeholder-[#9292A5]/50 focus:outline-none focus:border-[#8B5CF6] transition"
                />
              </div>
            </div>

            {!forgotMode && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-[#9292A5]">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(true);
                        setError(null);
                      }}
                      className="text-xs text-[#A855F7] hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#9292A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-[#08080D] border border-[#272437] rounded-xl text-sm text-[#F8FAFC] placeholder-[#9292A5]/50 focus:outline-none focus:border-[#8B5CF6] transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9292A5] hover:text-[#F8FAFC]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:opacity-95 disabled:opacity-50 text-white font-semibold text-sm shadow-glow-primary flex items-center justify-center gap-2 transition active:scale-[0.99]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>
                    {forgotMode
                      ? 'Send Reset Link'
                      : mode === 'login'
                      ? 'Sign In to NexusFlow'
                      : 'Create Workspace'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {forgotMode && (
              <button
                type="button"
                onClick={() => {
                  setForgotMode(false);
                  setResetSent(false);
                  setError(null);
                }}
                className="w-full text-xs text-[#9292A5] hover:text-[#F8FAFC] py-1"
              >
                Back to Sign In
              </button>
            )}
          </form>

          {/* Instant Demo Sign-In Personas */}
          {!forgotMode && (
            <div className="mt-6 pt-5 border-t border-[#272437]">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[#9292A5] text-center mb-2.5">
                Quick Demo Access
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('admin')}
                  className="p-2 rounded-xl bg-[#171522] hover:border-[#8B5CF6]/50 border border-[#272437] text-center transition group"
                >
                  <Shield className="w-4 h-4 mx-auto text-[#8B5CF6] mb-1 group-hover:scale-110 transition-transform" />
                  <span className="block text-[11px] font-semibold text-[#F8FAFC]">Admin</span>
                  <span className="block text-[9px] text-[#9292A5]">VP Ops</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('sales')}
                  className="p-2 rounded-xl bg-[#171522] hover:border-[#A855F7]/50 border border-[#272437] text-center transition group"
                >
                  <Briefcase className="w-4 h-4 mx-auto text-[#A855F7] mb-1 group-hover:scale-110 transition-transform" />
                  <span className="block text-[11px] font-semibold text-[#F8FAFC]">Sales</span>
                  <span className="block text-[9px] text-[#9292A5]">Account Exec</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('hr')}
                  className="p-2 rounded-xl bg-[#171522] hover:border-[#22C55E]/50 border border-[#272437] text-center transition group"
                >
                  <UserCheck className="w-4 h-4 mx-auto text-[#22C55E] mb-1 group-hover:scale-110 transition-transform" />
                  <span className="block text-[11px] font-semibold text-[#F8FAFC]">HR Lead</span>
                  <span className="block text-[9px] text-[#9292A5]">People Ops</span>
                </button>
              </div>
            </div>
          )}

          {/* Signup / Login Switch */}
          <div className="mt-5 text-center text-xs text-[#9292A5]">
            {mode === 'login' ? (
              <p>
                New to NexusFlow?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(false);
                    setPage('signup');
                  }}
                  className="text-[#A855F7] hover:underline font-semibold"
                >
                  Create an account
                </button>
              </p>
            ) : (
              <p>
                Already have a workspace?{' '}
                <button
                  type="button"
                  onClick={() => setPage('login')}
                  className="text-[#A855F7] hover:underline font-semibold"
                >
                  Sign in
                </button>
              </p>
            )}
          </div>

          {/* Security Message */}
          <div className="mt-5 pt-4 border-t border-[#272437] flex items-center justify-center gap-1.5 text-[11px] text-[#9292A5]">
            <Lock className="w-3 h-3 text-[#22C55E]" />
            <span>Protected by 256-bit TLS encryption &amp; tenant isolation</span>
          </div>
        </div>
      </div>
    </div>
  );
};
