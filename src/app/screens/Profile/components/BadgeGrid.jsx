import React from 'react';
import { Trophy, Medal, Award } from 'lucide-react';
import { COLORS } from '../../../../constants/colors';

const BADGES = [
  { id: 1, name: 'Week Champion', condition: '7 Day Streak', icon: Trophy, unlocked: true },
  { id: 2, name: 'Habit Master', condition: 'Complete 50 Habits', icon: Medal, unlocked: false },
  { id: 3, name: 'Energy Expert', condition: '30 Days Tracking', icon: Award, unlocked: false },
];

export default function BadgeGrid() {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-bold text-white mb-4">Your Badges</h3>
      <div className="grid grid-cols-2 gap-3">
        {BADGES.map((badge) => {
          const Icon = badge.icon;
          return (
            <div 
              key={badge.id}
              className={`p-5 rounded-3xl border flex flex-col items-center text-center transition-all ${badge.unlocked ? '' : 'opacity-40 grayscale'}`}
              style={{ 
                backgroundColor: COLORS.surface, 
                borderColor: COLORS.border
              }}
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                style={{ backgroundColor: badge.unlocked ? COLORS.primaryLight : '#2A2A2A' }}
              >
                <Icon size={32} color={badge.unlocked ? COLORS.primary : COLORS.textTertiary} />
              </div>
              <h4 className="text-sm font-bold text-white mb-1">{badge.name}</h4>
              <p className="text-[10px] font-medium" style={{ color: COLORS.textSecondary }}>{badge.condition}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
