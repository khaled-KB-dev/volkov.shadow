import React from 'react';
import { Home, Sparkles, Utensils, Dumbbell, BookOpen, Timer } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', label: 'الرئيسية', icon: Home },
    { id: 'toolkit', label: 'أدوات الجيم', icon: Timer },
    { id: 'planner', label: 'المخطط', icon: Sparkles },
    { id: 'nutrition', label: 'التغذية', icon: Utensils },
    { id: 'exercises', label: 'التمارين', icon: Dumbbell },
    { id: 'encyclopedia', label: 'الموسوعة', icon: BookOpen },
  ];

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-gray-950/95 backdrop-blur-xl border-t border-cyan-500/20 py-1 px-2 safe-area-pb">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all duration-200 cursor-pointer min-w-[56px] ${
                isActive
                  ? 'text-cyan-400 font-extrabold scale-105'
                  : 'text-slate-400 hover:text-slate-200 font-medium'
              }`}
            >
              <div className={`p-1 rounded-lg transition-colors ${
                isActive ? 'bg-cyan-500/20 text-cyan-400' : 'bg-transparent'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] mt-0.5 whitespace-nowrap leading-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
