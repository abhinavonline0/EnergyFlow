import React from 'react';
import { COLORS } from '../../../../constants/colors';
import { TIME_SLOTS } from '../../../../utils/timeSlots';

export default function DayDetailCard({ date, checkins = [] }) {
  if (!date) return null;

  const displayDate = new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const avgEnergy = checkins.length > 0 
    ? (checkins.reduce((acc, curr) => acc + curr.energy, 0) / checkins.length).toFixed(1)
    : '0';

  const isToday = date === new Date().toISOString().split('T')[0];

  const habits = Array.from(new Set(checkins.flatMap(c => c.habits)));
  const habitMap = {
    exercise: { name: 'Exercise', emoji: '🏃' },
    sleep: { name: '8hr Sleep', emoji: '😴' },
    water: { name: 'Water', emoji: '💧' },
    meditate: { name: 'Meditate', emoji: '🧘' },
    eating: { name: 'Healthy Eating', emoji: '🥗' },
    reading: { name: 'Reading', emoji: '📖' },
  };

  return (
    <div 
      className="mt-6 p-5 rounded-[24px]"
      style={{ backgroundColor: COLORS.surface }}
    >
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-bold text-white">{displayDate}</h3>
          <span className="text-xl font-bold" style={{ color: COLORS.primary }}>— {avgEnergy}</span>
        </div>
        {isToday && (
          <span className="text-[11px] font-bold tracking-widest" style={{ color: COLORS.textSecondary }}>TODAY</span>
        )}
      </div>

      <div className="flex justify-between items-end gap-2 h-24 mb-10 px-2">
        {TIME_SLOTS.map((slot) => {
          const checkin = checkins.find(c => c.timeSlot === slot.id);
          const energy = checkin ? checkin.energy : 0;
          const barHeight = (energy / 10) * 80;
          
          let color = '#2A2A2A';
          if (energy >= 7) color = COLORS.primary;
          else if (energy >= 4) color = COLORS.amber;
          else if (energy > 0) color = '#8B2020';

          return (
            <div key={slot.id} className="flex flex-col items-center flex-1">
              <div 
                className="w-1.5 rounded-full transition-all duration-500"
                style={{ height: `${barHeight}px`, backgroundColor: color }}
              />
              <span className="text-[10px] mt-2 font-bold" style={{ color: COLORS.textSecondary }}>{slot.label.toLowerCase()}</span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2">
        {habits.map(h => {
          const info = habitMap[h];
          if (!info) return null;
          return (
            <div 
              key={h}
              className="px-3 py-1.5 rounded-full flex items-center gap-1.5"
              style={{ backgroundColor: COLORS.primaryLight }}
            >
              <span className="text-xs">{info.name}</span>
              <span className="text-xs">{info.emoji}</span>
            </div>
          );
        })}
        {habits.length === 0 && (
          <p className="text-[11px] font-medium italic" style={{ color: COLORS.textSecondary }}>No habits tracked this day</p>
        )}
      </div>
    </div>
  );
}
