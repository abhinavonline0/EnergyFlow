import React, { useState } from 'react';
import { Zap, Calendar, TrendingUp, User } from 'lucide-react';
import HomeScreen from '../screens/Home/HomeScreen';
import CalendarScreen from '../screens/Calendar/CalendarScreen';
import InsightsScreen from '../screens/Insights/InsightsScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import { COLORS } from '../../constants/colors';

const TABS = [
  { id: 'FLOW', label: 'FLOW', icon: Zap, component: HomeScreen },
  { id: 'CALENDAR', label: 'CALENDAR', icon: Calendar, component: CalendarScreen },
  { id: 'INSIGHTS', label: 'INSIGHTS', icon: TrendingUp, component: InsightsScreen },
  { id: 'PROFILE', label: 'PROFILE', icon: User, component: ProfileScreen },
];

export default function BottomTabs() {
  const [activeTab, setActiveTab] = useState('FLOW');

  const ActiveComponent = TABS.find(t => t.id === activeTab).component;

  return (
    <div className="flex flex-col flex-1 h-screen overflow-hidden bg-[#0D0D0D]">
      <div className="flex-1 overflow-y-auto">
        <ActiveComponent />
      </div>

      <div 
        className="flex items-center justify-around border-t" 
        style={{ 
          backgroundColor: '#0D0D0D', 
          borderTopColor: '#2A2A2A',
          height: 64,
          paddingBottom: 8
        }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center relative flex-1 h-full transition-all duration-300 ${isActive ? 'text-[#1D9E75]' : 'text-[#8A8A8A]'}`}
            >
              <div className={`transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                <Icon 
                  size={20} 
                  strokeWidth={isActive ? 2.5 : 2}
                  style={{ color: isActive ? COLORS.primary : COLORS.textSecondary }}
                />
              </div>
              <span 
                className="text-[10px] mt-1 font-bold uppercase tracking-[0.5px]"
                style={{ color: isActive ? COLORS.primary : COLORS.textSecondary }}
              >
                {tab.label}
              </span>
              {isActive && (
                <div 
                  className="absolute bottom-1 w-6 h-[2px] rounded-full" 
                  style={{ backgroundColor: COLORS.primary }} 
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
