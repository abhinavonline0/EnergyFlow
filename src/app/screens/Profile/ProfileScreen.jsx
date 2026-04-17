import React, { useState, useEffect } from 'react';
import { COLORS } from '../../../constants/colors';
import { getAllCheckins, getStreak } from '../../../data/storage';
import StatsCards from './components/StatsCards';
import BadgeGrid from './components/BadgeGrid';
import EmptyState from '../../components/EmptyState';

export default function ProfileScreen() {
  const [data, setData] = useState({ checkins: [], streak: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const checkins = await getAllCheckins();
      const streak = await getStreak();
      setData({ checkins, streak });
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return null;

  const hasData = data.checkins.length > 0;
  const firstCheckinDate = hasData ? data.checkins[0].date : null;

  return (
    <div className="flex-1 bg-[#0D0D0D] min-h-screen pb-24 px-4 overflow-y-auto">
      <div className="pt-6 mb-8">
        <h1 className="text-2xl font-bold text-white">Profile</h1>
      </div>

      {!hasData ? (
        <EmptyState 
          icon={() => <div className="text-6xl">👤</div>}
          title="No data yet"
          subtitle="Start tracking to earn badges and see your stats!"
          ctaText="Start Tracking"
          onCta={() => window.location.reload()} // Just a simple reset for web demo
        />
      ) : (
        <>
          <StatsCards 
            totalCheckins={data.checkins.length} 
            streak={data.streak} 
            firstDate={firstCheckinDate} 
          />
          <BadgeGrid />
        </>
      )}
    </div>
  );
}
