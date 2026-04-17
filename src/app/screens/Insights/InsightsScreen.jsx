import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { COLORS } from '../../../constants/colors';
import { getAllCheckins } from '../../../data/storage';
import { hasEnoughData, calculatePeakHours, calculateLowestDay } from '../../../services/insights';
import EmptyState from '../../components/EmptyState';
import PeakHoursCard from './components/PeakHoursCard';
import LowestDayCard from './components/LowestDayCard';
import InsightCountdown from './components/InsightCountdown';

export default function InsightsScreen() {
  const [allCheckins, setAllCheckins] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const [uniqueDatesCount, setUniqueDatesCount] = useState(0);

  useEffect(() => {
    const load = async () => {
      const checkins = await getAllCheckins();
      setAllCheckins(checkins);
      setIsReady(hasEnoughData(checkins));
      setUniqueDatesCount(new Set(checkins.map(c => c.date)).size);
    };
    load();
  }, []);

  const peak = calculatePeakHours(allCheckins);
  const lowest = calculateLowestDay(allCheckins);

  return (
    <div className="flex-1 bg-[#0D0D0D] min-h-screen pb-24 px-4 overflow-y-auto">
      <div className="pt-6 mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-base font-bold text-white tracking-widest">YOUR GOLDEN HOURS</h1>
          <p className="text-xs font-medium" style={{ color: COLORS.textSecondary }}>BASED ON {uniqueDatesCount} DAYS OF DATA</p>
        </div>
        <div className="w-10 h-10 rounded-full flex items-center justify-center">
          <Calendar size={20} color={COLORS.primary} />
        </div>
      </div>

      {!isReady ? (
        <div className="mt-12">
          <EmptyState 
            icon={() => <div className="text-6xl">🌲</div>}
            title="Track for 7 days to unlock your insights"
            subtitle="Keep checking in daily — you're almost there!"
          />
          <div className="px-6">
            <InsightCountdown daysTracked={uniqueDatesCount} />
          </div>
        </div>
      ) : (
        <>
          <PeakHoursCard peakWindow={peak?.slot} />
          <LowestDayCard dayName={lowest?.day} avgScore={lowest?.avgEnergy} />
          <InsightCountdown daysTracked={7} />
        </>
      )}
    </div>
  );
}
