import React, { useState } from 'react';
import { BookOpen, CheckCircle2, XCircle, Sparkles, AlertTriangle, ShieldCheck, Moon, Dumbbell, Flame, Zap, ArrowLeft, ChevronLeft } from 'lucide-react';
import { ENCYCLOPEDIA_CHAPTERS, EncyclopediaChapter } from '../data/encyclopediaData';

interface EncyclopediaSectionProps {
  onNavigateToPlanner: () => void;
  onNavigateToNutrition: () => void;
}

export const EncyclopediaSection: React.FC<EncyclopediaSectionProps> = ({
  onNavigateToPlanner,
  onNavigateToNutrition,
}) => {
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Main Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-extrabold text-xs md:text-sm mb-4">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span>الموسوعة العلمية الشاملة للياقة والتمارين والوقاية</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase font-heading mb-3">
          موسوعة فولكوف شادو الرياضية
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          دليلك العلمي المحترف لإتقان هندسة الحركات، التمارين المركبة، التغذية المحسوبة، الوقاية من الإصابات والاستشفاء العضلي العميق.
        </p>
      </div>

      {/* Table of Contents (TOC) Visual Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-14">
        {ENCYCLOPEDIA_CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            onClick={() => scrollToChapter(ch.id)}
            className="group relative h-28 sm:h-32 rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-400/80 transition-all duration-300 text-center flex flex-col items-center justify-center p-2.5 cursor-pointer shadow-lg shadow-black/60 hover:-translate-y-1 hover:shadow-cyan-500/20"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url('${ch.imageUrl}')` }}
            />
            <div className="absolute inset-0 bg-slate-950/80 group-hover:bg-slate-950/70 transition-colors" />

            <span className="relative z-10 text-xs font-black text-cyan-400 mb-1">
              الفصل {ch.chapterNumber}
            </span>
            <span className="relative z-10 text-xs sm:text-sm font-extrabold text-white leading-tight line-clamp-2 px-1">
              {ch.title.split(':')[0].replace(/الفصل.*?:/, '').trim()}
            </span>
          </button>
        ))}
      </div>

      {/* Chapters Detailed Content */}
      <div className="space-y-14">
        {ENCYCLOPEDIA_CHAPTERS.map((chapter) => (
          <article
            key={chapter.id}
            id={chapter.id}
            className="bg-slate-900/90 backdrop-blur-md border border-slate-800 hover:border-cyan-500/40 rounded-3xl p-6 sm:p-9 shadow-2xl shadow-black/80 text-right transition-all"
          >
            {/* Chapter Header */}
            <div className="border-b border-slate-800 pb-5 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 font-black text-sm flex items-center justify-center">
                  {chapter.chapterNumber}
                </span>
                <span className="text-xs font-bold text-cyan-400 tracking-wider uppercase">
                  الفصل الأكاديمي {chapter.chapterNumber}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-heading mb-2">
                {chapter.title}
              </h2>
              <p className="text-sm text-cyan-300 font-medium">
                {chapter.subtitle}
              </p>
            </div>

            {/* Content & Image Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-8">
              
              {/* Image banner */}
              <div className="lg:col-span-5 order-first lg:order-last">
                <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-xl">
                  <img
                    src={chapter.imageUrl}
                    alt={chapter.title}
                    className="w-full h-56 sm:h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-2 inset-x-2 text-center text-[11px] text-slate-300 font-medium px-2 bg-slate-950/70 backdrop-blur-sm rounded-lg py-1">
                    {chapter.imageCaption}
                  </span>
                </div>
              </div>

              {/* Text content */}
              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {chapter.introduction}
                </p>

                {/* Key Points */}
                {chapter.keyPoints && (
                  <div className="space-y-2 pt-2">
                    <strong className="text-xs font-bold text-cyan-400 uppercase tracking-wide block mb-1">
                      الركائز والمبادئ العلمية:
                    </strong>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pr-4 list-disc">
                      {chapter.keyPoints.map((point, pIdx) => (
                        <li key={pIdx} className="leading-relaxed">{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

            </div>

            {/* Deep Content Details if present (e.g. Squat, Deadlift, Bench Press, Injuries) */}
            {chapter.deepContent && (
              <div className="space-y-3 mb-8">
                {chapter.deepContent.map((item, dIdx) => (
                  <div
                    key={dIdx}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800/90 text-right space-y-1.5"
                  >
                    <h4 className="text-sm sm:text-base font-bold text-cyan-400 font-heading">
                      {item.heading}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* DOs & DONTs Comparative Columns */}
            {chapter.dos && chapter.donts && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {/* DOs */}
                <div className="p-4 sm:p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <h4 className="text-sm font-bold text-emerald-400">ما يجب فعله والالتزام به</h4>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pr-4 list-disc">
                    {chapter.dos.map((d, dIdx) => (
                      <li key={dIdx} className="leading-relaxed">{d}</li>
                    ))}
                  </ul>
                </div>

                {/* DONTs */}
                <div className="p-4 sm:p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30">
                  <div className="flex items-center gap-2 mb-3">
                    <XCircle className="w-5 h-5 text-rose-400" />
                    <h4 className="text-sm font-bold text-rose-400">أخطاء قاتلة تجنبها تماماً</h4>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pr-4 list-disc">
                    {chapter.donts.map((d, dIdx) => (
                      <li key={dIdx} className="leading-relaxed">{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Pro Tips Box */}
            {chapter.proTips && chapter.proTips.length > 0 && (
              <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-xs sm:text-sm text-cyan-200 flex items-start gap-3 mb-6">
                <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  {chapter.proTips.map((tip, tIdx) => (
                    <p key={tIdx}>{tip}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Inline Action Route for chapter */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
              <span className="text-xs text-slate-400">
                تريد تطبيق هذه المبادئ في خطتك اليومية؟
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={onNavigateToNutrition}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-cyan-400 border border-slate-700 cursor-pointer transition-colors"
                >
                  عرض الأنظمة الغذائية
                </button>
                <button
                  onClick={onNavigateToPlanner}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-xs font-black text-slate-950 cursor-pointer transition-colors shadow-md shadow-cyan-500/20"
                >
                  حساب خطتك الذكية
                </button>
              </div>
            </div>

          </article>
        ))}
      </div>

      {/* Official Medical Disclaimer Box */}
      <div className="mt-16 bg-slate-900/90 border-2 border-rose-500/30 rounded-3xl p-6 sm:p-8 text-center text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl mx-auto shadow-2xl">
        <AlertTriangle className="w-8 h-8 text-rose-400 mx-auto mb-2" />
        <h3 className="text-base font-bold text-rose-400 mb-2">إخلاء مسؤولية طبي ورياضي رسمي</h3>
        <p>
          المعلومات، الأنظمة الغذائية، والبرامج التدريبية المذكورة في هذه الموسوعة هي لأغراض تعليمية وإرشادية عامة تستند إلى العلوم الرياضية. يُنصح باستشارة الطبيب أو أخصائي التغذية قبل البدء في أي حمية قاسية أو رفع أوزان ثقيلة في حال وجود إصابات مسبقة أو مشاكل في المفاصل.
        </p>
      </div>

    </div>
  );
};
