import React from 'react';
import { Instagram, ArrowUp } from 'lucide-react';
import { COACH_DATA } from '../data/coachData';

interface FooterProps {
  onNavigate: (tab: string, subTool?: string, focusSection?: 'calories' | 'water' | 'faq') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-zinc-900 pt-14 pb-24 lg:pb-12 text-zinc-400 text-right">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-zinc-700 bg-zinc-900 shrink-0">
                <img
                  src="/coach.jpg"
                  alt="VOLKOV.SHADOW"
                  className="w-full h-full object-cover grayscale contrast-110"
                />
              </div>
              <div>
                <span className="text-base font-semibold text-white block tracking-wider" dir="ltr">
                  VOLKOV.SHADOW
                </span>
                <span className="text-xs text-zinc-500">
                  تدريب القوة وبناء الأجسام الطبيعي
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md">
              منصة عربية متخصصة في تنظيم التدريب وحساب الاحتياجات الغذائية وتوثيق التقدم الرياضي وفق أسس علمية واضحة.
            </p>

            <a
              href={COACH_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 hover:border-zinc-500 text-zinc-200 hover:text-white text-xs font-medium transition-colors"
            >
              <Instagram className="w-4 h-4 text-zinc-400" />
              <span dir="ltr">{COACH_DATA.handle}</span>
            </a>
          </div>

          {/* Navigation Mirror */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-200 mb-4">الأقسام</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
                  الرئيسية
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('toolkit')} className="hover:text-white transition-colors cursor-pointer">
                  أدوات التدريب
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('planner')} className="hover:text-white transition-colors cursor-pointer">
                  البرامج وحساب الاحتياج
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('nutrition')} className="hover:text-white transition-colors cursor-pointer">
                  الأنظمة الغذائية
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('exercises')} className="hover:text-white transition-colors cursor-pointer">
                  مكتبة التمارين
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('encyclopedia')} className="hover:text-white transition-colors cursor-pointer">
                  الموسوعة العلمية
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Tools */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-200 mb-4">أدوات سريعة</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => onNavigate('toolkit', 'weight_tracker')} className="hover:text-white transition-colors cursor-pointer">
                  سجل الأوزان (10 صفوف)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('toolkit', 'streak')} className="hover:text-white transition-colors cursor-pointer">
                  برنامج الالتزام (30 يوماً)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('planner', undefined, 'calories')} className="hover:text-white transition-colors cursor-pointer">
                  حاسبة السعرات
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('planner', undefined, 'water')} className="hover:text-white transition-colors cursor-pointer">
                  حاسبة الماء
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="text-zinc-300 font-medium" dir="ltr">VOLKOV.SHADOW</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{new Date().getFullYear()}</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>العودة للأعلى</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
