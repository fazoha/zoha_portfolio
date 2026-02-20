
import React from 'react';
import { MapAreaContent } from '../types';

interface TooltipProps {
  content: MapAreaContent | null;
  position: { x: number; y: number };
}

export const Tooltip: React.FC<TooltipProps> = ({ content, position }) => {
  if (!content) return null;

  return (
    <div 
      className="fixed z-50 pointer-events-none transition-opacity duration-200"
      style={{ 
        left: position.x + 15, 
        top: position.y + 15,
        transform: 'translate(0, -50%)' 
      }}
    >
      <div className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-xl rounded-lg p-3 min-w-[200px]">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">{content.icon}</span>
          <h3 className="font-bold text-slate-800">{content.title}</h3>
        </div>
        <p className="text-xs text-slate-500 italic mb-2">{content.subtitle}</p>
        <p className="text-sm text-slate-600 line-clamp-2">{content.description}</p>
        <div className="mt-2 text-[10px] font-semibold text-blue-500 uppercase tracking-wider">Click to Explore</div>
      </div>
    </div>
  );
};
