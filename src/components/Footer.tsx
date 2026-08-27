import React from 'react';
import { Dumbbell, Instagram, MessageCircle, Heart, ArrowUp } from 'lucide-react';
import { COACH_DATA } from '../data/coachData';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 border-t border-cyan-500/20 pt-12 pb-24 lg:pb-12 text-slate-400 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-cyan-400 flex items-center justify-center bg-slate-950 shadow-lg shadow-cyan-500/20 shrink-0">
                <img 
                  src="/coach.jpg" 
                  alt="الكابتن فولكوف شادو" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=150&q=80';
                  }}
                />
              </div>
              <div>
                <span className="text-xl font-black text-white uppercase font-heading block">
                  VOLKOV TEAM
                </span>
                <span className="text-xs text-cyan-400 font-bold">
                  فولكوف شادو • أكاديمية اللياقة والقوة
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              منصة رياضية عربية متكاملة تهدف إلى نشر ثقافة كمال الأجسام الطبيعية المبنية على العلوم، حساب السعرات الدقيق، وهندسة التمارين الحركية.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={COACH_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:brightness-110 text-white font-bold text-xs shadow-md shadow-pink-600/20 transition-all cursor-pointer"
              >
                <div className="w-5 h-5 rounded-full overflow-hidden border border-white/80 shrink-0">
                  <img 
                    src="/coach.jpg" 
                    alt="الكابتن فولكوف" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <Instagram className="w-4 h-4 text-white" />
                <span>متابعة الكابتن {COACH_DATA.handle} على إنستغرام</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              روابط سريعة
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  الرئيسية
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('toolkit')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  أدوات الجيم ومؤقت الراحة
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('planner')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  المخطط الذكي للبرامج
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('nutrition')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  الأنظمة الغذائية (31+ دايت)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('exercises')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  مكتبة التمارين الحركية GIF
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('encyclopedia')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  الموسوعة العلمية
                </button>
              </li>
            </ul>
          </div>

          {/* Training Ethos */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              شعار الفريق
            </h4>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs space-y-2">
              <p className="text-cyan-300 font-bold">
                "طريق القوة، العرق، وتجاوز الألم"
              </p>
              <p className="text-slate-400 leading-relaxed">
                كل تغيير جسدي يبدأ بقرار وانضباط يومي في المطبخ والجيم.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-1 text-slate-500">
            <span>تم التصميم والتطوير لـ</span>
            <strong className="text-slate-300">Volkov Shadow Fitness</strong>
            <span>• {new Date().getFullYear()}</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 transition-colors cursor-pointer"
          >
            <span>العودة لأعلى الصفحة</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
