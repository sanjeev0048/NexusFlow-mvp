import React from 'react';

interface NexusLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  badge?: string;
}

export const NexusLogo: React.FC<NexusLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  badge,
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
    xl: 'w-12 h-12',
  }[size];

  const textSizes = {
    sm: 'text-sm sm:text-base',
    md: 'text-base sm:text-lg',
    lg: 'text-lg sm:text-xl',
    xl: 'text-xl sm:text-2xl',
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none group cursor-pointer ${className}`}>
      {/* Minimal geometric N symbol */}
      <div className={`relative ${iconSizes} rounded-xl bg-[#11111B] border border-[#272437] shadow-card-subtle flex items-center justify-center p-1.5 transition-all duration-300 group-hover:border-[#8B5CF6]/50 group-hover:shadow-glow-primary`}>
        {/* Subtle interior glow */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 via-transparent to-[#A855F7]/20 pointer-events-none" />

        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10 transition-transform duration-300 group-hover:scale-105"
        >
          <path d="M5 4.5V19.5" stroke="#8B5CF6" strokeWidth="2.75" strokeLinecap="round" />
          <path d="M5 5.5L19 18.5" stroke="url(#nexus-grad)" strokeWidth="2.75" strokeLinecap="round" />
          <path d="M19 4.5V19.5" stroke="#A855F7" strokeWidth="2.75" strokeLinecap="round" />
          <defs>
            <linearGradient id="nexus-grad" x1="5" y1="5.5" x2="19" y2="18.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#A855F7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className={`font-bold tracking-tight text-[#F8FAFC] font-sans ${textSizes}`}>
              Nexus<span className="text-[#8B5CF6]">Flow</span>
            </span>
            {badge && (
              <span className="text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-[#171522] text-[#9292A5] border border-[#272437]">
                {badge}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
