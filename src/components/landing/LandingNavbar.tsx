import React, { useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';
import { Page } from '../../types';
import { NexusLogo } from '../common/NexusLogo';

interface LandingNavbarProps {
  setPage: (p: Page) => void;
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ setPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Platform', href: '#platform' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Resources', href: '#resources' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#08080D]/85 backdrop-blur-xl border-b border-[#272437]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-left"
        >
          <NexusLogo size="md" badge="OS" />
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8 text-xs font-medium text-[#9CA3AF]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#F8FAFC] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => setPage('login')}
            className="px-4 py-2 text-xs font-medium text-[#9CA3AF] hover:text-[#F8FAFC] transition"
          >
            Sign In
          </button>
          <button
            onClick={() => setPage('signup')}
            className="px-5 py-2.5 text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:opacity-95 text-white rounded-xl shadow-glow-primary transition flex items-center gap-1.5 active:scale-95"
          >
            <span>Get Started</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl bg-[#111522] text-[#9CA3AF] hover:text-white border border-[#272437]"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0D101A] border-b border-[#272437] px-6 py-5 space-y-4">
          <div className="space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-[#9CA3AF] hover:text-white transition"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-[#272437] flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setPage('login');
              }}
              className="w-full py-2.5 rounded-xl bg-[#111522] border border-[#272437] text-xs font-semibold text-[#F8FAFC]"
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setPage('signup');
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-xs font-semibold text-white shadow-glow-primary"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
