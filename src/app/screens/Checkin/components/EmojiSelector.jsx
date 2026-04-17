import React from 'react';
import { COLORS } from '../../../../constants/colors';

const STATES = [
  { id: 'DRAINED', emoji: '😴', label: 'DRAINED', range: [1, 2] },
  { id: 'LOW', emoji: '😔', label: 'LOW', range: [3, 4] },
  { id: 'OKAY', emoji: '😐', label: 'OKAY', range: [5, 6] },
  { id: 'GOOD', emoji: '😊', label: 'GOOD', range: [7, 8] },
  { id: 'PEAK', emoji: '🚀', label: 'PEAK', range: [9, 10] },
];

export default function EmojiSelector({ value, onSelect }) {
  const getActiveId = () => {
    if (value <= 2) return 'DRAINED';
    if (value <= 4) return 'LOW';
    if (value <= 6) return 'OKAY';
    if (value <= 8) return 'GOOD';
    return 'PEAK';
  };

  const activeId = getActiveId();

  return (
    <div className="flex justify-between items-end mt-6">
      {STATES.map((state) => {
        const isActive = state.id === activeId;
        
        return (
          <button
            key={state.id}
            onClick={() => onSelect(state.range[0])}
            className="flex flex-col items-center gap-1 transition-all"
          >
            <span 
              className={`transition-all duration-300 ${isActive ? 'text-4xl' : 'text-3xl opacity-40 grayscale'}`}
            >
              {state.emoji}
            </span>
            <span 
              className="text-[10px] font-bold"
              style={{ color: isActive ? COLORS.primary : COLORS.textSecondary }}
            >
              {state.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
