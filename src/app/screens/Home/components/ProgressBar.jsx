import React from 'react';
import { COLORS } from '../../../../constants/colors';

export default function ProgressBar({ progress = 0 }) {
  return (
    <div className="mt-3">
      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: COLORS.border }}>
        <div 
          className="h-full transition-all duration-700 ease-out" 
          style={{ 
            backgroundColor: COLORS.primary,
            width: `${progress}%`
          }} 
        />
      </div>
      <div className="text-right mt-1">
        <span className="text-xs font-medium" style={{ color: COLORS.textSecondary }}>{progress}%</span>
      </div>
    </div>
  );
}
