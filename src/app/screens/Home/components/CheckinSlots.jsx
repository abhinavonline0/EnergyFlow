import React from 'react';
import { Check } from 'lucide-react';
import { COLORS } from '../../../../constants/colors';
import { TIME_SLOTS, getSlotState } from '../../../../utils/timeSlots';
import { motion } from 'motion/react';

export default function CheckinSlots({ todaysCheckins = [] }) {
  const completedCount = todaysCheckins.length;

  return (
    <div className="mt-2">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-bold text-white">Today's Check-ins</h3>
        <div 
          className="px-2.5 py-1 rounded-full text-[12px] font-semibold"
          style={{ backgroundColor: COLORS.primaryLight, color: COLORS.primary }}
        >
          {completedCount}/6 Completed
        </div>
      </div>

      <div className="flex justify-between items-start">
        {TIME_SLOTS.map((slot) => {
          const state = getSlotState(slot.id, todaysCheckins);
          const isCompleted = state === 'completed';
          const isActive = state === 'active';

          return (
            <div key={slot.id} className="flex flex-col items-center w-[52px] gap-2">
              <motion.div 
                animate={isActive ? { opacity: [0.8, 1, 0.8] } : {}}
                transition={isActive ? { repeat: Infinity, duration: 2 } : {}}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300`}
                style={{ 
                  backgroundColor: isCompleted ? COLORS.primary : isActive ? COLORS.primaryLight : COLORS.border,
                  border: isActive ? `2px solid ${COLORS.primary}` : 'none'
                }}
              >
                {isCompleted ? (
                  <Check size={18} color="white" strokeWidth={3} />
                ) : isActive ? (
                  <div className="w-2 h-2 rounded-full bg-[#1D9E75]" />
                ) : null}
              </motion.div>
              <span 
                className={`text-[11px] transition-colors ${isActive ? 'font-semibold' : 'font-medium'}`}
                style={{ color: isActive ? COLORS.primary : COLORS.textSecondary }}
              >
                {slot.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
