import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { COLORS } from '../../../constants/colors';
import { formatDate, getTodayString } from '../../../utils/helpers';
import { getCheckinsByDate, getStreak, getTreeProgress } from '../../../data/storage';
import EnergyTree from './components/EnergyTree';
import CheckinSlots from './components/CheckinSlots';
import QuickHabits from './components/QuickHabits';
import EnergyPeakCard from './components/EnergyPeakCard';
import ConsistencyCard from './components/ConsistencyCard';
import CheckinModal from '../Checkin/CheckinModal';

export default function HomeScreen() {
  const [todaysCheckins, setTodaysCheckins] = useState([]);
  const [streak, setStreak] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadData = async () => {
    const today = getTodayString();
    const checkins = await getCheckinsByDate(today);
    const s = await getStreak();
    const p = await getTreeProgress();
    
    setTodaysCheckins(checkins);
    setStreak(s);
    setProgress(p);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDataUpdate = () => {
    loadData();
  };

  return (
    <div className="flex-1 bg-[#0D0D0D] min-h-screen pb-24 px-4 overflow-y-auto relative no-scrollbar flex flex-col gap-5">
      <div className="pt-4 flex justify-between items-center">
        <div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold" style={{ color: COLORS.primary }}>EnergyFlow</h1>
            <p className="text-[13px] font-medium" style={{ color: COLORS.textSecondary }}>{formatDate(new Date())}</p>
          </div>
        </div>
        
        <div 
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border bg-[#1A1A1A] border-[#2A2A2A]"
        >
          <span className="text-sm">🔥</span>
          <span className="text-sm font-semibold text-white">{streak} Days</span>
        </div>
      </div>

      <EnergyTree progress={progress} />
      
      <div className="flex flex-col gap-3">
        <CheckinSlots todaysCheckins={todaysCheckins} />
      </div>
      
      <div className="flex flex-col gap-3">
        <QuickHabits />
      </div>

      <div className="grid grid-cols-2 gap-3 pb-4">
        <EnergyPeakCard />
        <ConsistencyCard />
      </div>

      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full flex items-center justify-center z-40 transition-all active:scale-95"
        style={{ 
          backgroundColor: COLORS.primary,
          boxShadow: '0 8px 16px rgba(29, 158, 117, 0.4)'
        }}
      >
        <Plus color="white" size={28} strokeWidth={2} />
      </button>

      {isModalOpen && (
        <CheckinModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleDataUpdate}
        />
      )}
    </div>
  );
}
