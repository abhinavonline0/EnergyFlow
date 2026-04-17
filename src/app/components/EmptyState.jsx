import React from 'react';
import { COLORS } from '../../constants/colors';

export default function EmptyState({ icon: Icon, title, subtitle, ctaText, onCta }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <div className="mb-6 p-6 rounded-full" style={{ backgroundColor: COLORS.primaryLight }}>
        {Icon && <Icon size={48} color={COLORS.primary} />}
      </div>
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-sm mb-8" style={{ color: COLORS.textSecondary }}>{subtitle}</p>
      {ctaText && (
        <button
          onClick={onCta}
          className="px-8 py-3 rounded-xl font-bold transition-all active:scale-95"
          style={{ backgroundColor: COLORS.primary, color: 'white' }}
        >
          {ctaText}
        </button>
      )}
    </div>
  );
}
