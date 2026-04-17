import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COLORS } from '../../../constants/colors';
import { getCurrentSlot as getSlotInfo } from '../../../utils/timeSlots';
import { saveCheckin, clearDraft, saveDraftCheckin, updateTreeProgress, getTreeProgress } from '../../../data/storage';
import EmojiSelector from './components/EmojiSelector';
import EnergySlider from './components/EnergySlider';
import HabitGrid from './components/HabitGrid';

export default function CheckinModal({ isOpen, onClose, onSave }) {
  const [energy, setEnergy] = useState(7);
  const [selectedHabits, setSelectedHabits] = useState([]);
  const currentSlot = getSlotInfo();

  // Save draft on energy change
  useEffect(() => {
    saveDraftCheckin({ energy, habits: selectedHabits, timeSlot: currentSlot.id });
  }, [energy, selectedHabits]);

  const handleToggleHabit = (id) => {
    setSelectedHabits(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSave = async () => {
    const checkin = {
      timeSlot: currentSlot.id,
      energy: energy,
      habits: selectedHabits,
      timestamp: Date.now(),
      date: new Date().toISOString().split('T')[0]
    };

    await clearDraft();
    await saveCheckin(checkin);
    
    // Update tree
    const currentProgress = await getTreeProgress();
    await updateTreeProgress(Math.min(100, currentProgress + 1));

    onSave();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" 
          />
          
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative bg-[#1A1A1A] rounded-t-[32px] p-6 pb-12 max-h-[90vh] overflow-y-auto"
          >
            {/* Drag handle */}
            <div className="flex justify-center mb-6">
              <div className="w-10 h-1 bg-[#4A4A4A] rounded-full" />
            </div>

            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-1">How's your energy?</h2>
                <p className="text-sm font-medium" style={{ color: COLORS.textSecondary }}>
                  {currentSlot.label} Check-in
                </p>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-[#2A2A2A]"
              >
                <X size={20} color={COLORS.textSecondary} />
              </button>
            </div>

            <EmojiSelector value={energy} onSelect={setEnergy} />
            
            <EnergySlider value={energy} onChange={setEnergy} />

            <HabitGrid selected={selectedHabits} onToggle={handleToggleHabit} />

            <div className="mt-10">
              <button
                onClick={handleSave}
                className="w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95"
                style={{ backgroundColor: COLORS.primary, color: 'white' }}
              >
                Save Check-in
              </button>
              <p className="text-center mt-3 text-[10px] font-bold tracking-widest" style={{ color: COLORS.textSecondary }}>
                TAKES LESS THAN 10 SECONDS
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
