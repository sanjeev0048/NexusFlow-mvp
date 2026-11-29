import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'accent' | 'neutral';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
  dot = false,
}) => {
  const styles: Record<string, { bg: string; text: string; border: string; dotColor: string }> = {
    default: {
      bg: 'bg-[#171522]',
      text: 'text-[#9292A5]',
      border: 'border-[#272437]',
      dotColor: 'bg-[#9292A5]',
    },
    success: {
      bg: 'bg-[#22C55E]/10',
      text: 'text-[#22C55E]',
      border: 'border-[#22C55E]/25',
      dotColor: 'bg-[#22C55E]',
    },
    warning: {
      bg: 'bg-[#F59E0B]/10',
      text: 'text-[#F59E0B]',
      border: 'border-[#F59E0B]/25',
      dotColor: 'bg-[#F59E0B]',
    },
    danger: {
      bg: 'bg-[#EF4444]/10',
      text: 'text-[#EF4444]',
      border: 'border-[#EF4444]/25',
      dotColor: 'bg-[#EF4444]',
    },
    info: {
      bg: 'bg-sky-500/10',
      text: 'text-sky-300',
      border: 'border-sky-500/25',
      dotColor: 'bg-sky-400',
    },
    purple: {
      bg: 'bg-[#8B5CF6]/15',
      text: 'text-[#A855F7]',
      border: 'border-[#8B5CF6]/30',
      dotColor: 'bg-[#8B5CF6]',
    },
    accent: {
      bg: 'bg-[#A855F7]/15',
      text: 'text-[#C084FC]',
      border: 'border-[#A855F7]/30',
      dotColor: 'bg-[#A855F7]',
    },
    neutral: {
      bg: 'bg-white/[0.04]',
      text: 'text-[#9292A5]',
      border: 'border-[#272437]',
      dotColor: 'bg-[#9292A5]',
    },
  };

  const current = styles[variant] || styles.default;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border tracking-tight ${current.bg} ${current.text} ${current.border} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${current.dotColor} animate-pulse`} />}
      {children}
    </span>
  );
};
