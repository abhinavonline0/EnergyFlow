import React from 'react';
import { COLORS } from '../../../../constants/colors';
import { generateCalendarDays } from '../../../../utils/helpers';

export default function EnergyCalendarGrid({ month, year, data = {}, selectedDate, onDateSelect }) {
  const days = generateCalendarDays(month, year);
  const weekdayLabels = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  const today = new Date().toISOString().split('T')[0];

  const getEnergyColor = (avg) => {
    if (avg >= 7) return COLORS.primary;
    if (avg >= 4) return COLORS.amber;
    return '#8B2020';
  };

  return (
    <div className="mt-6 p-4 rounded-3xl bg-[#131313]">
      <div className="grid grid-cols-7 mb-4">
        {weekdayLabels.map(label => (
          <span key={label} className="text-center text-[11px] font-bold" style={{ color: COLORS.textSecondary }}>{label}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-3">
        {days.map((dayObj, index) => {
          if (!dayObj.day) return <div key={`empty-${index}`} />;
          
          const dateStr = dayObj.date;
          const energyValue = data[dateStr];
          const isToday = dateStr === today;
          const isSelected = dateStr === selectedDate;
          const hasData = energyValue !== undefined;

          return (
            <div key={dateStr} className="flex justify-center">
              <button 
                onClick={() => onDateSelect(dateStr)}
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all relative ${isSelected ? 'ring-2 ring-white ring-inset' : ''} ${isToday ? 'ring-1 ring-white/40 ring-inset' : ''}`}
                style={{ 
                  backgroundColor: hasData ? getEnergyColor(energyValue) : 'transparent',
                  border: hasData ? 'none' : `1px solid ${COLORS.border}`
                }}
              >
                <span 
                  className="text-sm font-bold"
                  style={{ color: hasData ? 'white' : COLORS.textSecondary }}
                >
                  {dayObj.day}
                </span>
                {energyValue !== undefined && (
                   <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-white opacity-40" />
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center gap-6 mt-8">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#8B2020' }} />
          <span className="text-[11px] font-bold" style={{ color: COLORS.textSecondary }}>LOW (1-3)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS.amber }} />
          <span className="text-[11px] font-bold" style={{ color: COLORS.textSecondary }}>MID (4-6)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS.primary }} />
          <span className="text-[11px] font-bold" style={{ color: COLORS.textSecondary }}>HIGH (7-10)</span>
        </div>
      </div>
    </div>
  );
}
