import React from 'react';
import { TrendingUp } from 'lucide-react';
import { COLORS } from '../../../../constants/colors';

export default function ConsistencyCard({ percent = '+12%' }) {
  return (
    <div 
      className="flex-1 p-4 rounded-2xl border flex flex-col justify-between"
      style={{ 
        backgroundColor: COLORS.surface, 
        borderColor: COLORS.border,
        borderWidth: '0.5px'
      }}
    >
      <div className="flex items-center justify-start">
        <div style={{ color: COLORS.primary, fontSize: '18px', fontWeight: 700 }}>↗</div>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-wider text-uppercase mb-1" style={{ color: COLORS.textSecondary }}>
          CONSISTENCY
        </p>
        <p className="text-xl font-bold text-white leading-none">{percent}</p>
      </div>
    </div>
  );
}
