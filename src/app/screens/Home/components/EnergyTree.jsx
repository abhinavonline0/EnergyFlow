import React from 'react';
import { COLORS } from '../../../../constants/colors';

export default function EnergyTree({ progress = 40 }) {
  return (
    <div 
      className="p-5 rounded-2xl border relative overflow-hidden"
      style={{ 
        backgroundColor: COLORS.surface,
        borderColor: COLORS.border,
        borderWidth: '0.5px'
      }}
    >
      <div className="w-full h-[140px] flex items-center justify-center mb-4 rounded-xl overflow-hidden relative" style={{ background: 'radial-gradient(circle at center, #1D9E7540 0%, transparent 70%)' }}>
        <div 
           className="w-[60px] h-[80px]" 
           style={{ backgroundColor: COLORS.primary, clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} 
        />
        <img 
          src="https://picsum.photos/seed/sapling/400/400" 
          alt="Sapling" 
          className="absolute inset-0 w-full h-full object-contain mix-blend-screen opacity-60"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-xl font-bold text-white leading-tight">Your Energy Tree</h2>
          <p className="text-[13px]" style={{ color: COLORS.textSecondary }}>Growing steadily today</p>
        </div>
        <div className="flex items-baseline md:gap-1">
          <span className="text-[32px] font-bold" style={{ color: COLORS.primary }}>{progress}</span>
          <span className="text-lg" style={{ color: COLORS.textSecondary }}>/100</span>
        </div>
      </div>

      <div className="mt-3">
        <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: COLORS.border }}>
          <div 
            className="h-full rounded-full transition-all duration-1000" 
            style={{ 
              backgroundColor: COLORS.primary,
              width: `${progress}%`
            }} 
          />
        </div>
        <div className="text-right mt-1">
          <span className="text-[12px]" style={{ color: COLORS.textSecondary }}>{progress}%</span>
        </div>
      </div>
    </div>
  );
}
