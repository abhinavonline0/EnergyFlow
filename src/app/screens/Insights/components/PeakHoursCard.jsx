import React from 'react';
import { Zap } from 'lucide-react';
import { COLORS } from '../../../../constants/colors';

export default function PeakHoursCard({ peakWindow = '9AM-12PM', focusScore = '94%' }) {
  const bars = [0.2, 0.4, 0.6, 0.9, 1, 0.9, 0.6, 0.4, 0.2, 0.1, 0.1, 0.1];

  return (
    <div className="p-5 rounded-3xl border" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#1D9E7520]">
          <Zap size={20} color={COLORS.primary} strokeWidth={2.5} />
        </div>
        <span className="text-[11px] font-bold tracking-widest" style={{ color: COLORS.textSecondary }}>YOUR PEAK HOURS</span>
      </div>

      <h2 className="text-2xl font-bold text-white leading-tight">
        You're most energetic<br/>
        <span style={{ color: COLORS.primary }}>{peakWindow}</span>
      </h2>
      <p className="text-sm mt-1 mb-8" style={{ color: COLORS.textSecondary }}>Schedule deep work here</p>

      <div className="flex justify-between items-end h-24 gap-1.5 mb-3">
        {bars.map((h, i) => (
          <div 
            key={i} 
            className="flex-1 rounded-t-sm transition-all duration-700" 
            style={{ 
              height: `${h * 100}%`, 
              backgroundColor: h >= 0.8 ? COLORS.primary : h >= 0.4 ? COLORS.amber : '#2A2A2A'
            }} 
          />
        ))}
      </div>

      <div className="flex justify-between items-center mb-10 px-0.5">
        <span className="text-[10px] font-bold" style={{ color: COLORS.textTertiary }}>6AM</span>
        <span className="text-[10px] font-bold" style={{ color: COLORS.textTertiary }}>12PM</span>
        <span className="text-[10px] font-bold" style={{ color: COLORS.textTertiary }}>6PM</span>
        <span className="text-[10px] font-bold" style={{ color: COLORS.textTertiary }}>10PM</span>
      </div>

      <div className="flex justify-between pt-6 border-t" style={{ borderColor: COLORS.border }}>
        <div>
          <p className="text-[10px] font-bold tracking-widest mb-1" style={{ color: COLORS.textSecondary }}>OPTIMAL WINDOW</p>
          <p className="text-sm font-bold" style={{ color: COLORS.primary }}>09:00 AM — 12:00 PM</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold tracking-widest mb-1" style={{ color: COLORS.textSecondary }}>FOCUS SCORE</p>
          <p className="text-xl font-bold text-white">{focusScore}</p>
        </div>
      </div>
    </div>
  );
}
