import React from 'react';
import { BookOpen, Check, X, AlertTriangle, ArrowLeft } from 'lucide-react';
import { ENCYCLOPEDIA_CHAPTERS } from '../data/encyclopediaData';

interface EncyclopediaSectionProps {
  onNavigateToPlanner: () => void;
  onNavigateToNutrition: () => void;
}

export const EncyclopediaSection: React.FC<EncyclopediaSectionProps> = ({
  onNavigateToPlanner,
  onNavigateToNutrition,
}) => {
  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
      {/* Header */}
      <header className="max-w-3xl mb-10 md:mb-14 text-right border-b border-zinc-900 pb-8">
        <div className="flex items-center gap-2 text-zinc-400 text-xs font-medium tracking-wider uppercase mb-3">
          <BookOpen className="w-4 h-4" />
          <span>المرجع التدريبي والعلمي</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          الموسوعة التدريبية
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
          مرجع عملي منظم يغطي ميكانيكا الحركات الأساسية، التمارين المركبة، أسس التغذية المحسوبة، الوقاية من الإصابات، وآليات الاستشفاء العضلي.
        </p>
      </header>

      {/* Chapter Index Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-14">
        {ENCYCLOPEDIA_CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            onClick={() => scrollToChapter(ch.id)}
            className="group relative h-28 sm:h-32 rounded-xl overflow-hidden border border-zinc-800 hover:border-white/70 transition-colors text-right flex flex-col justify-between p-3 cursor-pointer bg-zinc-950"
          >
            <img
              src={ch.imageUrl}
              alt={ch.title}
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-35 group-hover:opacity-50 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />

            <span className="relative z-10 font-mono-num text-xs text-zinc-400 group-hover:text-white transition-colors">
              0{ch.chapterNumber}
            </span>
            <span className="relative z-10 text-xs font-semibold text-white leading-snug line-clamp-2">
              {ch.title.split(':')[0].replace(/الفصل.*?:/, '').trim()}
            </span>
          </button>
        ))}
      </div>

      {/* Chapters */}
      <div className="space-y-12 md:space-y-16">
        {ENCYCLOPEDIA_CHAPTERS.map((chapter) => (
          <article
            key={chapter.id}
            id={chapter.id}
            className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-8 md:p-10 text-right scroll-mt-24"
          >
            {/* Chapter Header */}
            <div className="border-b border-zinc-800 pb-5 mb-7">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono-num text-xs font-semibold text-black bg-white px-2.5 py-1 rounded">
                  0{chapter.chapterNumber}
                </span>
                <span className="text-xs text-zinc-500">
                  الفصل {chapter.chapterNumber} من {ENCYCLOPEDIA_CHAPTERS.length}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                {chapter.title}
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {chapter.subtitle}
              </p>
            </div>

            {/* Body & Image */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-8">
              <div className="lg:col-span-5 order-first lg:order-last">
                <figure className="rounded-xl overflow-hidden border border-zinc-800 bg-black">
                  <img
                    src={chapter.imageUrl}
                    alt={chapter.title}
                    className="w-full h-56 sm:h-64 object-cover grayscale"
                  />
                  <figcaption className="px-3 py-2 text-[11px] text-zinc-500 border-t border-zinc-900">
                    {chapter.imageCaption}
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                  {chapter.introduction}
                </p>

                {chapter.keyPoints && chapter.keyPoints.length > 0 && (
                  <div className="pt-2">
                    <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                      المبادئ الأساسية
                    </h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300 border-t border-zinc-900 pt-3">
                      {chapter.keyPoints.map((point, pIdx) => (
                        <li key={pIdx} className="leading-relaxed flex items-start gap-2.5">
                          <span className="font-mono-num text-zinc-600 text-xs mt-0.5 shrink-0">
                            {String(pIdx + 1).padStart(2, '0')}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Deep Content */}
            {chapter.deepContent && chapter.deepContent.length > 0 && (
              <div className="grid grid-cols-1 gap-3 mb-8">
                {chapter.deepContent.map((item, dIdx) => (
                  <div
                    key={dIdx}
                    className="p-4 sm:p-5 rounded-xl bg-black border border-zinc-900 space-y-1.5"
                  >
                    <h4 className="text-sm sm:text-base font-semibold text-white">
                      {item.heading}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Do & Avoid Columns */}
            {chapter.dos && chapter.donts && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 sm:p-5 rounded-xl bg-black border border-zinc-800">
                  <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-zinc-900">
                    <Check className="w-4 h-4 text-white" />
                    <h4 className="text-sm font-semibold text-white">ممارسات موصى بها</h4>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                    {chapter.dos.map((d, dIdx) => (
                      <li key={dIdx} className="leading-relaxed flex items-start gap-2">
                        <span className="text-zinc-500 mt-1 shrink-0">—</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-black border border-zinc-800">
                  <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-zinc-900">
                    <X className="w-4 h-4 text-zinc-400" />
                    <h4 className="text-sm font-semibold text-zinc-300">أخطاء يجب تجنبها</h4>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-400">
                    {chapter.donts.map((d, dIdx) => (
                      <li key={dIdx} className="leading-relaxed flex items-start gap-2">
                        <span className="text-zinc-600 mt-1 shrink-0">—</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Practical Notes */}
            {chapter.proTips && chapter.proTips.length > 0 && (
              <div className="p-4 sm:p-5 rounded-xl bg-zinc-900/70 border border-zinc-800 text-xs sm:text-sm text-zinc-200 mb-7 space-y-1.5">
                <span className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                  ملاحظة تنفيذية
                </span>
                {chapter.proTips.map((tip, tIdx) => (
                  <p key={tIdx} className="leading-relaxed">{tip}</p>
                ))}
              </div>
            )}

            {/* Chapter Footer Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-zinc-900">
              <span className="text-xs text-zinc-500">
                تطبيق هذه المبادئ ضمن خطة أسبوعية محسوبة:
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={onNavigateToNutrition}
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-black hover:bg-zinc-900 text-xs font-medium text-zinc-200 border border-zinc-800 cursor-pointer transition-colors"
                >
                  الأنظمة الغذائية
                </button>
                <button
                  onClick={onNavigateToPlanner}
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 text-xs font-semibold text-black cursor-pointer transition-colors inline-flex items-center gap-1.5"
                >
                  <span>إعداد الخطة</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Neutral Disclaimer */}
      <div className="mt-14 bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 text-right max-w-3xl mx-auto">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-white mb-1.5">تنويه طبي وتدريبي</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              المحتوى التدريبي والغذائي في هذه الموسوعة مخصص للأغراض التعليمية والإرشادية العامة ولا يغني عن الاستشارة الطبية المتخصصة. يُنصح بمراجعة طبيب أو أخصائي تغذية قبل بدء برامج عالية الشدة أو أنظمة عجز حراري صارمة، خصوصاً عند وجود إصابات سابقة أو حالات صحية مزمنة.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
