import React, { useState, useEffect } from 'react';
import BottomTabs from './BottomTabs';
import { COLORS } from '../../constants/colors';

export default function RootNavigator() {
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkOnboarding = async () => {
      const complete = localStorage.getItem('onboarding_complete');
      if (complete === 'true') {
        setOnboardingComplete(true);
      }
      setLoading(false);
    };
    checkOnboarding();
  }, []);

  const handleGetStarted = () => {
    localStorage.setItem('onboarding_complete', 'true');
    setOnboardingComplete(true);
  };

  if (loading) return <div className="flex-1 bg-black" />;

  if (!onboardingComplete) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#0D0D0D] min-h-screen">
        <div className="w-24 h-24 mb-8 flex items-center justify-center rounded-3xl" style={{ backgroundColor: COLORS.primaryLight }}>
          <span className="text-5xl">⚡</span>
        </div>
        <h1 className="text-3xl font-bold mb-4 text-white">Welcome to EnergyFlow</h1>
        <p className="text-lg mb-12" style={{ color: COLORS.textSecondary }}>
          Master your circadian rhythm and optimize your daily focus.
        </p>
        <button
          onClick={handleGetStarted}
          className="w-full max-w-xs py-4 rounded-2xl font-bold text-lg transition-transform active:scale-95"
          style={{ backgroundColor: COLORS.primary, color: 'white' }}
        >
          Get Started
        </button>
      </div>
    );
  }

  return <BottomTabs />;
}
