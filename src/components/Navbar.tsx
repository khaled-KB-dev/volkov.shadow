import React, { useState } from 'react';
import { Menu, X, Instagram, Smartphone, Calculator, Droplets, Scale, BookOpen, ChevronLeft } from 'lucide-react';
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
  onOpenInstallModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'toolkit', label: 'الأدوات' },
    { id: 'planner', label: 'البرامج' },
    { id: 'nutrition', label: 'التغذية' },
    { id: 'exercises', label: 'التمارين' },
  ];

  const handleNavClick = (id: string, subTool?: string, focusSection?: 'calories' | 'water' | 'faq') => {
    setActiveTab(id, subTool, focusSection);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-zinc-800/80 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-4 lg:gap-8">

          {/* Zone 1: Brand wordmark + rounded-square coach icon */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-right cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-lg shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden border border-zinc-700 bg-zinc-900 shrink-0">
              <img
                src="/coach.jpg"
                alt="VOLKOV.SHADOW"
                className="w-full h-full object-cover grayscale contrast-110"
              />
            </div>
            <span className="text-sm sm:text-base font-semibold tracking-wider text-white whitespace-nowrap shrink-0" dir="ltr">
              VOLKOV.SHADOW
            </span>
          </button>

          {/* Zone 2: Clean single-line text nav links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative py-1 text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-zinc-400 hover:text-white font-normal'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-[21px] h-[1.5px] bg-white transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Actions (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {onOpenInstallModal && (
              <button
                onClick={onOpenInstallModal}
                className="px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
                title="تثبيت التطبيق"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>تثبيت</span>
              </button>
            )}

            <button
              onClick={() => {
                onOpenQuickPlanner();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-2 text-xs font-semibold bg-white text-black hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              إعداد خطة
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 transition-colors cursor-pointer shrink-0 min-w-[38px] min-h-[38px] flex items-center justify-center"
              aria-label="القائمة"
              title="المزيد والأدوات السريعة"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Action Zone: Install + Plan + 3-line Menu */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            {onOpenInstallModal && (
              <button
                onClick={onOpenInstallModal}
                className="h-9 px-2.5 rounded-lg border border-zinc-800 text-zinc-200 hover:text-white text-xs font-medium flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                title="تثبيت التطبيق"
              >
                <Smartphone className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">تثبيت</span>
              </button>
            )}

            <button
              onClick={() => {
                onOpenQuickPlanner();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="h-9 px-3 rounded-lg bg-white text-black text-xs font-semibold flex items-center cursor-pointer whitespace-nowrap shrink-0"
            >
              خطة
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-9 w-9 rounded-lg border border-zinc-800 text-zinc-200 hover:text-white flex items-center justify-center cursor-pointer shrink-0"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Drawer Menu (Direct FAQ calculators, Weight table, Encyclopedia, Instagram) */}
      {mobileMenuOpen && (
        <div className="bg-zinc-950 border-t border-zinc-800/80 border-b animate-fadeIn">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">

            {/* Quick Calculators & Weight Log */}
            <div>
              <p className="text-xs font-medium text-zinc-500 mb-3">وصول مباشر</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  onClick={() => handleNavClick('planner', undefined, 'calories')}
                  className="p-3.5 rounded-xl bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800 text-right flex items-center justify-between gap-3 cursor-pointer transition-colors min-h-[56px]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Calculator className="w-4 h-4 text-zinc-300 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-sm font-medium text-white block truncate">حاسبة السعرات</span>
                      <span className="text-xs text-zinc-500 block truncate">الأسئلة الشائعة في البرامج</span>
                    </div>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-zinc-600 shrink-0" />
                </button>

                <button
                  onClick={() => handleNavClick('planner', undefined, 'water')}
                  className="p-3.5 rounded-xl bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800 text-right flex items-center justify-between gap-3 cursor-pointer transition-colors min-h-[56px]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Droplets className="w-4 h-4 text-zinc-300 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-sm font-medium text-white block truncate">حاسبة الماء</span>
                      <span className="text-xs text-zinc-500 block truncate">الاحتياج اليومي حسب الوزن</span>
                    </div>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-zinc-600 shrink-0" />
                </button>

                <button
                  onClick={() => handleNavClick('toolkit', 'weight_tracker')}
                  className="p-3.5 rounded-xl bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800 text-right flex items-center justify-between gap-3 cursor-pointer transition-colors min-h-[56px]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Scale className="w-4 h-4 text-zinc-300 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-sm font-medium text-white block truncate">سجل الأوزان</span>
                      <span className="text-xs text-zinc-500 block truncate">جدول من 10 صفوف محفوظ محلياً</span>
                    </div>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-zinc-600 shrink-0" />
                </button>
              </div>
            </div>

            {/* Sections */}
            <div className="border-t border-zinc-800/80 pt-4 divide-y divide-zinc-900">
              {[
                ...navLinks,
                { id: 'encyclopedia', label: 'الموسوعة العلمية' },
              ].map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full flex items-center justify-between py-3 text-sm cursor-pointer transition-colors ${
                      isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {link.id === 'encyclopedia' && <BookOpen className="w-4 h-4 text-zinc-500" />}
                      {link.label}
                    </span>
                    <ChevronLeft className="w-4 h-4 text-zinc-600" />
                  </button>
                );
              })}
            </div>

            {/* Footer actions inside drawer */}
            <div className="border-t border-zinc-800/80 pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              {onOpenInstallModal && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenInstallModal();
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-white text-black text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>تثبيت التطبيق على الهاتف</span>
                </button>
              )}

              <a
                href={COACH_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl border border-zinc-800 hover:border-zinc-600 text-zinc-200 text-xs font-medium flex items-center justify-center gap-2.5 transition-colors"
              >
                <div className="w-5 h-5 rounded-md overflow-hidden border border-zinc-700 shrink-0">
                  <img
                    src="/coach.jpg"
                    alt="VOLKOV.SHADOW"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <Instagram className="w-4 h-4 text-zinc-400" />
                <span dir="ltr">{COACH_DATA.handle}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
