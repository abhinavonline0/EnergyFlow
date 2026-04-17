import React from 'react';
import { COLORS } from '../../../../constants/colors';

export default function StatsCards({ totalCheckins = 0, streak = 0, firstDate }) {
  const daysTracked = firstDate 
    ? Math.ceil((new Date() - new Date(firstDate)) / (1000 * 60 * 60 * 24)) 
    : 0;

  return (
    <div className="flex gap-2">
      <div className="flex-1 p-4 rounded-2xl border" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
        <p className="text-[10px] font-bold tracking-widest mb-1" style={{ color: COLORS.textSecondary }}>CHECK-INS</p>
        <p className="text-xl font-bold text-white">{totalCheckins}</p>
      </div>
      <div className="flex-1 p-4 rounded-2xl border" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
        <p className="text-[10px] font-bold tracking-widest mb-1" style={{ color: COLORS.textSecondary }}>STREAK</p>
        <p className="text-xl font-bold text-white tracking-tighter">{streak} Days</p>
      </div>
      <div className="flex-1 p-4 rounded-2xl border" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
        <p className="text-[10px] font-bold tracking-widest mb-1" style={{ color: COLORS.textSecondary }}>TRACKED</p>
        <p className="text-xl font-bold text-white leading-tight">{daysTracked} Days</p>
      </div>
    </div>
  );
}
