import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  icon?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className = '', title, icon }) => {
  return (
    <div className={`bg-black/50 border border-white/10 rounded-xl p-6 shadow-lg hover:border-[#ccff00]/30 transition-all relative overflow-hidden group backdrop-blur-sm ${className}`}>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
      {title && (
        <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3 relative z-10">
          {icon && <span className="text-[#ccff00]">{icon}</span>}
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
