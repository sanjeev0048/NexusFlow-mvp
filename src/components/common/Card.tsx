import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  elevated?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hoverable = false, 
  elevated = false,
  ...props 
}) => (
  <div 
    className={`rounded-2xl border transition-all duration-200 ${
      elevated 
        ? 'bg-[#171522] border-[#272437] shadow-card-elevated' 
        : 'bg-[#11111B] border-[#272437] shadow-card-subtle'
    } ${
      hoverable 
        ? 'hover:border-[#8B5CF6]/40 hover:shadow-card-elevated hover:bg-[#171522] transition-all' 
        : ''
    } ${className}`}
    {...props}
  >
    {children}
  </div>
);
