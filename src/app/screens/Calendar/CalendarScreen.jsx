import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, ArrowLeft } from 'lucide-react';
import { COLORS } from '../../../constants/colors';
import { getAllCheckins, getStreak } from '../../../data/storage';
import StatsRow from './components/StatsRow';
import EnergyCalendarGrid from './components/EnergyCalendarGrid';
import DayDetailCard from './components/DayDetailCard';

export default function CalendarScreen() {
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [allCheckins, setAllCheckins] = useState([]);
  const [streak, setStreak] = useState(0);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const loadData = async () => {
      const checkins = await getAllCheckins();
      const s = await getStreak();
      setAllCheckins(checkins);
      setStreak(s);
    };
    loadData();
  }, []);

  const changeMonth = (delta) => {
    let newMonth = currentMonth + delta;
    let newYear = currentYear;
    if (newMonth < 0) {
      newMonth = 11;
      newYear -= 1;
    } else if (newMonth > 11) {
      newMonth = 0;
      newYear += 1;
    }
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  };

  const monthName = new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Map checkins to date averages for the calendar
  const calendarData = {};
  allCheckins.forEach(c => {
    if (!calendarData[c.date]) calendarData[c.date] = [];
    calendarData[c.date].push(c.energy);
  });
  
  const calendarAvgs = {};
  Object.keys(calendarData).forEach(date => {
    const vals = calendarData[date];
    calendarAvgs[date] = vals.reduce((a, b) => a + b, 0) / vals.length;
  });

  const selectedDayCheckins = allCheckins.filter(c => c.date === selectedDate);

  return (
    <div className="flex-1 bg-[#0D0D0D] min-h-screen pb-24 px-4 overflow-y-auto">
      <div className="pt-6 mb-8 flex justify-between items-center">
        <div className="w-10 h-10 rounded-full flex items-center justify-center">
          <ArrowLeft size={24} color={COLORS.primary} />
        </div>
        <h1 className="text-xl font-bold text-white">Energy Calendar</h1>
        <div className="w-10 h-10 rounded-full flex items-center justify-center">
          <CalendarIcon size={24} color={COLORS.primary} />
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <button onClick={() => changeMonth(-1)} className="p-2">
          <ChevronLeft color="white" />
        </button>
        <h2 className="text-lg font-bold text-white">{monthName}</h2>
        <button onClick={() => changeMonth(1)} className="p-2">
          <ChevronRight color="white" />
        </button>
      </div>

      <StatsRow streak={streak} />

      <EnergyCalendarGrid 
        month={currentMonth} 
        year={currentYear} 
        data={calendarAvgs} 
        selectedDate={selectedDate}
        onDateSelect={setSelectedDate}
      />

      <DayDetailCard date={selectedDate} checkins={selectedDayCheckins} />
    </div>
  );
}
