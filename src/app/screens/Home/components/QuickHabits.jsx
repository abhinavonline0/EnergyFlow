import React, { useState } from 'react';
import { COLORS } from '../../../../constants/colors';

const QUICK_HABITS = [
  { id: 'exercise', name: 'Exercise', emoji: '🏃' },
  { id: 'sleep', name: 'Sleep', emoji: '😴' },
  { id: 'water', name: 'Water', emoji: '💧' },
  { id: 'meditate', name: 'Meditate', emoji: '🧘' },
];

export default function QuickHabits() {
  const [selected, setSelected] = useState([]);

  const toggleHabit = (id) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <h3 className="text-lg font-bold text-white mb-3">Quick Habits</h3>
      <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
        {QUICK_HABITS.map((habit) => {
          const isSelected = selected.includes(habit.id);
          
          return (
            <button
              key={habit.id}
              onClick={() => toggleHabit(habit.id)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border transition-all active:scale-95 whitespace-nowrap"
              style={{ 
                backgroundColor: isSelected ? COLORS.primaryLight : COLORS.surface,
                borderColor: isSelected ? COLORS.primary : COLORS.border,
                borderWidth: '0.5px'
              }}
            >
              <span className="text-base">{habit.emoji}</span>
              <span 
                className="text-[13px] font-medium" 
                style={{ color: isSelected ? COLORS.primary : 'white' }}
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
