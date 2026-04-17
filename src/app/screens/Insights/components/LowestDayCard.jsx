import React from 'react';
import { ArrowDown } from 'lucide-react';
import { COLORS } from '../../../../constants/colors';

export default function LowestDayCard({ dayName = 'Monday', avgScore = 5.2 }) {
  return (
    <div 
      className="mt-4 p-5 rounded-2xl flex items-start gap-4"
      style={{ 
        backgroundColor: COLORS.surface, 
        borderLeft: `4px solid ${COLORS.amber}`
      }}
    >
      <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 bg-[#2A2A2A]">
        <ArrowDown size={20} color={COLORS.amber} strokeWidth={3} />
      </div>
      <div>
        <h3 className="text-white font-bold text-[15px]">
          {dayName}s are your lowest energy day 
          <span style={{ color: COLORS.amber }}> — avg {avgScore}/10</span>
        </h3>
        <p className="text-sm mt-1" style={{ color: COLORS.textSecondary }}>Plan light tasks on this day</p>
      </div>
    </div>
  );
}
