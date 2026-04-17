import React from 'react';
import { COLORS } from '../../../../constants/colors';

const HABITS = [
  { id: 'exercise', name: 'Exercise', emoji: '🏃' },
  { id: 'sleep', name: '8hr Sleep', emoji: '😴' },
  { id: 'water', name: 'Hydration', emoji: '💧' },
  { id: 'meditate', name: 'Meditation', emoji: '🧘' },
  { id: 'eating', name: 'Healthy Eating', emoji: '🥗' },
  { id: 'reading', name: 'Reading', emoji: '📖' },
];

export default function HabitGrid({ selected = [], onToggle }) {
  return (
    <div className="mt-8">
      <h4 className="text-[11px] font-bold tracking-widest mb-4" style={{ color: COLORS.textSecondary }}>
        WHAT HAVE YOU DONE TODAY?
      </h4>
      <div className="grid grid-cols-2 gap-3">
        {HABITS.map((habit) => {
          const isSelected = selected.includes(habit.id);
          
          return (
            <button
              key={habit.id}
              onClick={() => onToggle(habit.id)}
              className="flex items-center gap-3 p-4 rounded-xl transition-all active:scale-95"
              style={{ 
                backgroundColor: isSelected ? COLORS.primary : COLORS.border,
              }}
            >
              <span className="text-xl">{habit.emoji}</span>
              <span 
                className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-white'}`}
              >
                {habit.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
