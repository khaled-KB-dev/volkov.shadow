import React, { useState } from 'react';
import { Dumbbell, Utensils, BookOpen, Sparkles, Home, Menu, X, Instagram, Share2, Flame, Timer, Download, Smartphone, Droplets, Scale, Calculator } from 'lucide-react';
import { COACH_DATA } from '../data/coachData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string, subTool?: string, focusSection?: 'calories' | 'water' | 'faq') => void;
  onOpenQuickPlanner: () => void;
  onOpenInstallModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  onOpenQuickPlanner,
  onOpenInstallModal 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'الرئيسية', icon: Home },
    { id: 'toolkit', label: 'أدوات الجيم', icon: Timer, badge: 'جديد' },
    { id: 'planner', label: 'المخطط الذكي', icon: Sparkles },
    { id: 'nutrition', label: 'الأنظمة الغذائية', icon: Utensils, badge: '31+ نظام' },
    { id: 'exercises', label: 'تمارين GIF', icon: Dumbbell, badge: 'متحرك' },
    { id: 'encyclopedia', label: 'الموسوعة العلمية', icon: BookOpen },
  ];

  const handleNavClick = (id: string, subTool?: string, focusSection?: 'calories' | 'water' | 'faq') => {
    setActiveTab(id, subTool, focusSection);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-md border-b border-cyan-500/20 shadow-lg shadow-black/40 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-15 sm:h-16 md:h-18 gap-2">
          
          {/* Brand zone */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 sm:gap-2.5 text-right group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg p-0.5 shrink-0"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-2xl overflow-hidden border-2 border-cyan-400 shadow-md shadow-cyan-500/30 group-hover:scale-105 transition-all shrink-0 bg-slate-950 ring-2 ring-cyan-500/20">
              <img 
                src="/coach.jpg" 
                alt="الكابتن فولكوف شادو" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=150&q=80';
                }}
              />
            </div>
            <div className="flex flex-col text-right">
              <span className="text-sm sm:text-base md:text-xl font-black tracking-wide text-white uppercase font-heading group-hover:text-cyan-400 transition-colors whitespace-nowrap">
                VOLKOV.SHADOW
              </span>
              <span className="hidden sm:block text-[10px] md:text-xs font-semibold text-cyan-400 tracking-wider">
                منصة الأبطال والقوة
              </span>
            </div>
          </button>

          {/* Desktop Nav Links zone */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-sm font-bold transition-all duration-200 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/80 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                      isActive ? 'bg-cyan-500 text-black' : 'bg-slate-800 text-cyan-300 border border-cyan-500/30'
                    }`}>
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Action Zone: Install on Phone + Instagram + Free Plan Button */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
            {onOpenInstallModal && (
              <button
                onClick={onOpenInstallModal}
                className="px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 hover:text-cyan-200 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-sm transition-all whitespace-nowrap"
                title="تثبيت التطبيق على هاتفك"
              >
                <Smartphone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>تثبيت في الهاتف 📲</span>
              </button>
            )}

            <a
              href={COACH_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative p-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-pink-500/50 transition-all cursor-pointer shrink-0 flex items-center gap-1.5 px-2"
              title="تابع المدرب على إنستغرام @volkov.shadow"
            >
              <div className="w-6 h-6 rounded-full overflow-hidden border border-pink-500/80 shrink-0">
                <img 
                  src="/coach.jpg" 
                  alt="الكابتن فولكوف" 
                  className="w-full h-full object-cover"
                />
              </div>
              <Instagram className="w-3.5 h-3.5 text-pink-400" />
            </a>

            <button
              onClick={() => {
                setActiveTab('planner');
                onOpenQuickPlanner();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="relative px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-slate-950 font-extrabold text-xs md:text-sm hover:brightness-110 active:scale-95 transition-all shadow-md shadow-amber-500/25 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Flame className="w-4 h-4 fill-black shrink-0" />
              <span>خطتك المجانية</span>
            </button>
          </div>

          {/* Mobile Action Zone: Install on Phone + Free Plan Button + 3 Lines Menu */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            {onOpenInstallModal && (
              <button
                onClick={onOpenInstallModal}
                className="px-2 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                title="تثبيت التطبيق على هاتفك"
              >
                <Smartphone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="hidden xs:inline">تثبيت</span>
              </button>
            )}

            <button
              onClick={() => {
                setActiveTab('planner');
                onOpenQuickPlanner();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
            >
              <Flame className="w-3.5 h-3.5 fill-black shrink-0" />
              <span>خطة</span>
            </button>

            {/* The 3 Lines Hamburger Menu Button (Top Left) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-cyan-500/40 text-cyan-300 hover:text-white hover:bg-slate-800 cursor-pointer shrink-0 transition-colors shadow-sm active:scale-95"
              aria-label="القائمة الرئيسية"
              title="القائمة"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-amber-400" />
              ) : (
                <Menu className="w-5 h-5 text-cyan-400 stroke-[2.5]" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu (Visible when clicking 3 Lines) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-gray-950/98 border-b border-cyan-500/20 px-4 pt-4 pb-6 space-y-3 animate-fadeIn">
          
          {/* Dedicated Direct Navigation Cards for Calorie & Water FAQ tools */}
          <div className="p-3 rounded-2xl bg-slate-900/90 border border-cyan-500/30 space-y-2">
            <div className="text-[11px] font-bold text-cyan-400 flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>أدوات الحساب المباشرة (في الأسئلة الشائعة بخطة التمرين):</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {/* Direct Calorie Calculator (Jumps directly to FAQ Macro & Calorie tool in SmartPlanner) */}
              <button
                onClick={() => handleNavClick('planner', undefined, 'calories')}
                className="p-3 rounded-xl bg-amber-950/50 hover:bg-amber-900/60 border border-amber-500/40 text-right flex flex-col gap-1 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <Calculator className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-black text-white">حساب السعرات 🧮</span>
                </div>
                <span className="text-[10px] text-slate-300 leading-tight">
                  الانتقال لحاسبة السعرات والماكروز
                </span>
              </button>

              {/* Direct Water Calculator (Jumps directly to FAQ Water tool in SmartPlanner) */}
              <button
                onClick={() => handleNavClick('planner', undefined, 'water')}
                className="p-3 rounded-xl bg-sky-950/50 hover:bg-sky-900/60 border border-sky-500/40 text-right flex flex-col gap-1 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-sky-400" />
                  <span className="text-xs font-black text-white">حساب الماء 💧</span>
                </div>
                <span className="text-[10px] text-slate-300 leading-tight">
                  الانتقال لحساب الماء حسب الوزن
                </span>
              </button>
            </div>

            {/* Direct Weight 10-Row Table Generator Card */}
            <button
              onClick={() => handleNavClick('toolkit', 'weight_tracker')}
              className="w-full p-2.5 rounded-xl bg-cyan-950/50 hover:bg-cyan-900/60 border border-cyan-500/40 text-right flex items-center justify-between cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-black text-white">جدول توليد الأوزان (10 خانات يمين ويسار)</span>
              </div>
              <span className="text-[10px] text-cyan-300 font-bold bg-cyan-500/20 px-2 py-0.5 rounded-md">
                فتح الجدول 📋
              </span>
            </button>
          </div>

          {onOpenInstallModal && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInstallModal();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-md shadow-cyan-500/25 cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>تثبيت التطبيق على هاتفك 📲</span>
            </button>
          )}

          <div className="space-y-1 pt-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                      : 'text-slate-300 hover:bg-slate-900/80 border border-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex items-center gap-3">
            <a
              href={COACH_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-900/60 via-pink-900/60 to-red-900/60 border border-pink-500/30 text-white font-bold text-center text-xs flex items-center justify-center gap-2.5"
            >
              <div className="w-5 h-5 rounded-full overflow-hidden border border-pink-400 shrink-0">
                <img 
                  src="/coach.jpg" 
                  alt="الكابتن فولكوف" 
                  className="w-full h-full object-cover"
                />
              </div>
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>إنستغرام @volkov.shadow</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
