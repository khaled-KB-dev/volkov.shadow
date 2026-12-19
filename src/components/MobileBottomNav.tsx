import React from 'react';
import { Home, SlidersHorizontal, ClipboardList, Utensils, Dumbbell } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', label: 'الرئيسية', icon: Home },
    { id: 'toolkit', label: 'الأدوات', icon: SlidersHorizontal },
    { id: 'planner', label: 'البرامج', icon: ClipboardList },
    { id: 'nutrition', label: 'التغذية', icon: Utensils },
    { id: 'exercises', label: 'التمارين', icon: Dumbbell },
  ];

  return (
    <nav
      aria-label="التنقل السفلي"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-black/95 backdrop-blur-md border-t border-zinc-800/90 pb-safe"
    >
      <div className="grid grid-cols-5 h-15">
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
              className={`relative flex flex-col items-center justify-center min-h-[44px] cursor-pointer transition-colors duration-150 ${
                isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <span
                className={`absolute top-0 inset-x-4 h-[1.5px] bg-white transition-opacity duration-150 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <Icon className="w-[19px] h-[19px]" strokeWidth={isActive ? 2.1 : 1.7} />
              <span className={`text-[10px] mt-1 whitespace-nowrap leading-none ${isActive ? 'font-semibold' : 'font-normal'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
