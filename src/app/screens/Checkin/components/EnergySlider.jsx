import React from 'react';
import { COLORS } from '../../../../constants/colors';

export default function EnergySlider({ value, onChange }) {
  return (
    <div className="mt-8">
      <div className="flex items-baseline gap-3 mb-6">
        <span className="text-6xl font-bold transition-all" style={{ color: COLORS.primary }}>
          {value}
        </span>
        <span className="text-sm font-bold tracking-widest" style={{ color: COLORS.textSecondary }}>
          ENERGY LEVEL
        </span>
      </div>

      <div className="relative w-full h-8 flex items-center">
        {/* Track with gradient look */}
        <div className="absolute inset-x-0 h-1.5 rounded-full flex overflow-hidden">
          <div className="h-full bg-red-500 w-1/4" />
          <div className="h-full bg-orange-400 w-1/4" />
          <div className="h-full bg-yellow-400 w-1/4" />
          <div className="h-full bg-green-500 w-1/4" />
        </div>

        <input 
          type="range"
          min="1"
          max="10"
          step="1"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="absolute inset-x-0 w-full h-full opacity-0 cursor-pointer z-10"
        />

        {/* Custom Thumb */}
        <div 
          className="absolute w-8 h-8 rounded-full border-4 border-[#1A1A1A] transition-all duration-100 ease-out pointer-events-none"
          style={{ 
            backgroundColor: COLORS.primary,
            left: `calc(${(value - 1) * (100 / 9)}% - 16px)`
          }}
        />
      </div>
    </div>
  );
}
