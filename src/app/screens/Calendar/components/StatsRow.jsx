import React from 'react';
import { COLORS } from '../../../../constants/colors';

export default function StatsRow({ avgScore = 7.2, bestDay = 'Apr 8', streak = 12 }) {
  return (
    <div className="flex gap-2 mt-4">
      <div className="flex-1 p-4 rounded-2xl border" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
        <p className="text-[10px] font-bold tracking-widest mb-1" style={{ color: COLORS.textSecondary }}>AVG ENERGY</p>
        <p className="text-2xl font-bold" style={{ color: COLORS.primary }}>{avgScore}</p>
      </div>
      <div className="flex-1 p-4 rounded-2xl border" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
        <p className="text-[10px] font-bold tracking-widest mb-1" style={{ color: COLORS.textSecondary }}>BEST DAY</p>
        <p className="text-2xl font-bold" style={{ color: COLORS.amber }}>{bestDay}</p>
      </div>
      <div className="flex-1 p-4 rounded-2xl border" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
        <p className="text-[10px] font-bold tracking-widest mb-1" style={{ color: COLORS.textSecondary }}>STREAK</p>
        <p className="text-xl font-bold text-white">{streak} days</p>
      </div>
    </div>
  );
}
