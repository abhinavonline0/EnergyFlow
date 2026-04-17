import React from 'react';
import { COLORS } from '../../../../constants/colors';

export default function EnergyPeakCard({ peakTime = '11:00 AM' }) {
  const bars = [0.3, 0.5, 0.4, 0.6, 0.8, 1, 0.7];

  return (
    <div 
      className="flex-1 p-4 rounded-2xl border"
      style={{ 
        backgroundColor: COLORS.surface, 
        borderColor: COLORS.border,
        borderWidth: '0.5px'
      }}
    >
      <div className="flex items-end gap-0.5 mb-2 h-6">
        {bars.map((height, i) => (
          <div 
            key={i} 
            className="w-1 rounded-t-[1px]" 
            style={{ 
              height: `${height * 100}%`, 
              backgroundColor: COLORS.amber,
              opacity: height === 1 ? 1 : 0.6
            }} 
          />
        ))}
      </div>
      <p className="text-[10px] font-bold tracking-wider text-uppercase mb-1" style={{ color: COLORS.textSecondary }}>
        ENERGY PEAK
      </p>
      <p className="text-xl font-bold text-white leading-none">{peakTime}</p>
    </div>
  );
}
