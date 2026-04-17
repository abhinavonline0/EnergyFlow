import React from 'react';
import { COLORS } from '../../../../constants/colors';

export default function InsightCountdown({ daysTracked = 4 }) {
  const percent = (daysTracked / 7) * 100;
  
  return (
    <div className="mt-8">
      <div className="flex justify-between items-end mb-4">
        <div>
          <p className="text-[11px] font-bold tracking-widest mb-1" style={{ color: COLORS.textSecondary }}>STATUS</p>
          <h2 className="text-xl font-bold text-white leading-tight">Next insight unlocks in {7 - daysTracked} days</h2>
        </div>
        <span className="text-sm font-bold" style={{ color: COLORS.primary }}>{daysTracked}/7 DAYS</span>
      </div>

      <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: COLORS.border }}>
        <div 
          className="h-full rounded-full transition-all duration-1000" 
          style={{ width: `${percent}%`, backgroundColor: COLORS.primary }} 
        />
      </div>
    </div>
  );
}
