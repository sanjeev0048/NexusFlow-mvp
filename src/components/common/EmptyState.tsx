import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="flex flex-col items-center justify-center text-center py-14 px-6 rounded-2xl border border-dashed border-[#272437] bg-[#11111B]/60">
    <div className="w-12 h-12 rounded-2xl bg-[#171522] border border-[#272437] flex items-center justify-center text-[#8B5CF6] mb-4 shadow-glow-primary">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-base font-semibold text-[#F8FAFC] mb-1">{title}</h3>
    <p className="text-xs text-[#9292A5] max-w-sm mb-5 leading-relaxed">{description}</p>
    {actionLabel && onAction && (
      <button
        onClick={onAction}
        className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-glow-primary hover:opacity-95 transition active:scale-95"
      >
        {actionLabel}
      </button>
    )}
  </div>
);
