import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Dumbbell,
  Utensils,
  Scale,
  Smartphone,
  Instagram,
  SlidersHorizontal,
  BookOpen,
} from 'lucide-react';
import { COACH_DATA } from '../data/coachData';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface HomeHeroProps {
  onNavigate: (tab: string, subTool?: string, focusSection?: 'calories' | 'water' | 'faq') => void;
  onOpenInstallModal?: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ onNavigate, onOpenInstallModal }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Quick Calorie Estimator state
  const [quickWeight, setQuickWeight] = useState<string>('75');
  const [quickGoal, setQuickGoal] = useState<'cut' | 'maintain' | 'bulk'>('cut');
  const [quickResult, setQuickResult] = useState<{
    calories: number;
    protein: number;
    water: number;
  } | null>(null);

  const heroSlides = [
    {
      src: MEDIA_ASSETS.deadlift,
      label: 'تدريب القوة',
      title: 'برامج تدريب مبنية على القياس والتدرج في الأحمال',
      quote: 'النتائج المستدامة تُبنى بالانضباط اليومي، لا بالحماس المؤقت.',
    },
    {
      src: MEDIA_ASSETS.barbellRack,
      label: 'بناء الأجسام الطبيعي',
      title: 'هيكلة أسبوعية واضحة دون تعقيد أو عشوائية',
      quote: 'ثبّت الأساسيات ووثّق تقدمك في كل جلسة تدريب.',
    },
    {
      src: MEDIA_ASSETS.nutrition,
      label: 'التغذية الدقيقة',
      title: 'أكثر من 31 خطة غذائية محسوبة السعرات والبروتين',
      quote: 'التغذية المنظمة تحدد جودة النتيجة داخل الصالة وخارجها.',
    },
    {
      src: MEDIA_ASSETS.handsGrip,
      label: 'المتابعة والتوثيق',
      title: 'سجل الأوزان والتزام ثلاثين يوماً محفوظة في جهازك',
      quote: 'ما يُقاس بدقة يمكن تطويره أسبوعاً بعد أسبوع.',
    },
  ];

  const switchSlide = (nextIndex: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(nextIndex);
      setIsTransitioning(false);
    }, 180);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setIsTransitioning(false);
      }, 220);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleQuickCalc = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(quickWeight) || 75;
    let factor = 32;
    if (quickGoal === 'cut') factor = 26;
    if (quickGoal === 'bulk') factor = 37;
    const calories = Math.round((w * factor) / 10) * 10;
    const protein = Math.round(w * (quickGoal === 'cut' ? 2.2 : 1.9));
    const water = Number((w * 0.042).toFixed(1));
    setQuickResult({ calories, protein, water });
  };

  const directoryCards = [
    {
      index: '01',
      title: 'مكتبة التمارين',
      subtitle: 'شرح الأداء الحركي والعضلات المستهدفة والأخطاء الشائعة.',
      image: MEDIA_ASSETS.handsGrip,
      action: () => onNavigate('exercises'),
    },
    {
      index: '02',
      title: 'الأنظمة الغذائية',
      subtitle: 'جداول وجبات محسوبة بالغرام والسعرات لمختلف الأهداف.',
      image: MEDIA_ASSETS.nutrition,
      action: () => onNavigate('nutrition'),
    },
    {
      index: '03',
      title: 'سجل الأوزان',
      subtitle: 'جدول من 10 صفوف لتوثيق التمارين والأوزان وحفظها محلياً.',
      image: MEDIA_ASSETS.barbellRack,
      action: () => onNavigate('toolkit', 'weight_tracker'),
    },
    {
      index: '04',
      title: 'برنامج الالتزام',
      subtitle: 'تتبع يومي لمدة 30 يوماً مع بطاقة أداء قابلة للمشاركة.',
      image: MEDIA_ASSETS.deadlift,
      action: () => onNavigate('toolkit', 'streak'),
    },
  ];

  const caseStudies = [
    {
      goal: 'تنشيف وحرق دهون',
      duration: '12 أسبوعاً',
      beforeWeight: '92 كغ',
      beforeFat: '26%',
      afterWeight: '77 كغ',
      afterFat: '11%',
      name: 'عادل م.',
      role: 'متدرب عن بُعد',
      summary: 'التزام بعجز سعرات معتدل، 10,000 خطوة يومياً، وتثبيت شدة التمارين الأساسية للحفاظ على الكتلة العضلية.',
    },
    {
      goal: 'تضخيم نظيف',
      duration: '16 أسبوعاً',
      beforeWeight: '63 كغ',
      beforeFat: '13%',
      afterWeight: '75 كغ',
      afterFat: '15%',
      name: 'يوسف ك.',
      role: 'رياضي طبيعي',
      summary: 'فائض سعرات محسوب مع تدرج أسبوعي في ضغط الصدر والسكوات أدى إلى رفع الكتلة العضلية وثبات الأداء.',
    },
  ];

  const activeSlide = heroSlides[currentSlide];

  return (
    <div className="bg-black text-zinc-100">

      {/* 1. Full-bleed Monochrome Editorial Hero */}
      <section className="relative min-h-[78vh] sm:min-h-[82vh] flex items-end overflow-hidden border-b border-zinc-900">
        {/* Background synchronized photographs with gentle Ken Burns */}
        <div className="absolute inset-0 bg-black overflow-hidden">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.label}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-center grayscale contrast-110 brightness-[0.55] ${
                  idx === currentSlide ? 'animate-ken-burns' : ''
                }`}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/30" />
        </div>

        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pb-16">
          <div className="max-w-3xl">
            {/* Quiet unboxed kicker */}
            <div className="flex items-center gap-2.5 text-xs text-zinc-400 mb-5 font-medium">
              <span>{activeSlide.label}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num text-zinc-300">
                0{currentSlide + 1} / 0{heroSlides.length}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold text-white leading-[1.18] tracking-tight mb-5">
              VOLKOV.SHADOW
            </h1>

            <p
              className={`text-lg sm:text-2xl text-zinc-200 font-normal leading-relaxed max-w-2xl mb-3 transition-opacity duration-200 ${
                isTransitioning ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {activeSlide.title}
            </p>

            <p
              className={`text-sm sm:text-base text-zinc-400 max-w-xl mb-9 transition-opacity duration-200 ${
                isTransitioning ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {activeSlide.quote}
            </p>

            {/* Primary CTA + Secondary Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10">
              <button
                onClick={() => onNavigate('planner')}
                className="px-6 py-3.5 rounded-lg bg-white text-black hover:bg-zinc-200 text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 min-h-[48px]"
              >
                <span>إعداد خطتك التدريبية</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('toolkit')}
                className="px-6 py-3.5 rounded-lg border border-zinc-700 hover:border-zinc-400 bg-black/50 backdrop-blur-sm text-white text-sm font-medium transition-colors cursor-pointer flex items-center justify-center gap-2 min-h-[48px]"
              >
                <SlidersHorizontal className="w-4 h-4 text-zinc-300" />
                <span>أدوات التدريب</span>
              </button>
            </div>

            {/* Minimal slide controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => switchSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)}
                  className="w-9 h-9 rounded-lg border border-zinc-800 hover:border-zinc-500 bg-black/60 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="الشريحة السابقة"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => switchSlide((currentSlide + 1) % heroSlides.length)}
                  className="w-9 h-9 rounded-lg border border-zinc-800 hover:border-zinc-500 bg-black/60 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="الشريحة التالية"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {heroSlides.map((s, idx) => (
                  <button
                    key={s.label}
                    onClick={() => switchSlide(idx)}
                    aria-label={s.label}
                    className={`h-[2px] transition-all duration-200 cursor-pointer ${
                      idx === currentSlide ? 'w-10 bg-white' : 'w-5 bg-zinc-700 hover:bg-zinc-500'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Platform Directory (4 Editorial Cards) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-zinc-900">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs text-zinc-500 mb-2">أقسام المنصة</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              كل ما تحتاجه للتدريب المنظم
            </h2>
          </div>
          <button
            onClick={() => onNavigate('encyclopedia')}
            className="text-sm text-zinc-400 hover:text-white inline-flex items-center gap-2 cursor-pointer transition-colors self-start sm:self-auto"
          >
            <BookOpen className="w-4 h-4" />
            <span>قراءة الموسوعة العلمية</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {directoryCards.map((card) => (
            <button
              key={card.index}
              onClick={card.action}
              className="group text-right rounded-2xl overflow-hidden border border-zinc-800 hover:border-zinc-500 bg-zinc-950 transition-colors duration-200 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <span className="font-mono-num text-xs text-zinc-500 block mb-1.5">
                    {card.index}.
                  </span>
                  <h3 className="text-base font-semibold text-white mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>
                <span className="text-xs text-zinc-300 group-hover:text-white inline-flex items-center gap-1.5 transition-colors pt-1">
                  <span>فتح القسم</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Quick Calorie & Protein Estimator */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-zinc-500">تقدير أولي سريع</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              احسب احتياجك اليومي من السعرات والبروتين
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
              أداة تقدير سريعة حسب وزن جسمك وهدفك الحالي. للحصول على خطة تدريب وتغذية مفصلة بناءً على الطول والعمر ومستوى النشاط، انتقل إلى صفحة البرامج.
            </p>
            <div className="flex items-center gap-5 pt-2 text-xs text-zinc-400">
              <button
                onClick={() => onNavigate('planner', undefined, 'calories')}
                className="hover:text-white underline underline-offset-4 decoration-zinc-700 cursor-pointer transition-colors"
              >
                حاسبة السعرات التفصيلية
              </button>
              <button
                onClick={() => onNavigate('planner', undefined, 'water')}
                className="hover:text-white underline underline-offset-4 decoration-zinc-700 cursor-pointer transition-colors"
              >
                حاسبة الماء
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleQuickCalc} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-2">الوزن الحالي (كغ)</label>
                  <input
                    type="number"
                    min="35"
                    max="220"
                    value={quickWeight}
                    onChange={(e) => setQuickWeight(e.target.value)}
                    className="w-full h-11 px-4 rounded-lg bg-black border border-zinc-800 focus:border-white text-white font-mono-num text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs text-zinc-400 mb-2">الهدف</label>
                  <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-black border border-zinc-800">
                    {[
                      { id: 'cut', label: 'تنشيف' },
                      { id: 'maintain', label: 'ثبات' },
                      { id: 'bulk', label: 'تضخيم' },
                    ].map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setQuickGoal(g.id as any)}
                        className={`h-9 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          quickGoal === g.id
                            ? 'bg-white text-black font-semibold'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-white text-black hover:bg-zinc-200 text-sm font-semibold transition-colors cursor-pointer"
              >
                حساب الاحتياج التقديري
              </button>
            </form>

            {quickResult && (
              <div className="mt-6 pt-6 border-t border-zinc-800 grid grid-cols-3 gap-4 animate-fadeIn">
                <div>
                  <span className="text-xs text-zinc-500 block mb-1">السعرات</span>
                  <strong className="text-xl sm:text-2xl font-semibold text-white font-mono-num">
                    {quickResult.calories}
                  </strong>
                  <span className="text-xs text-zinc-500 block">سعرة / يوم</span>
                </div>
                <div>
                  <span className="text-xs text-zinc-500 block mb-1">البروتين</span>
                  <strong className="text-xl sm:text-2xl font-semibold text-white font-mono-num">
                    {quickResult.protein} غ
                  </strong>
                  <span className="text-xs text-zinc-500 block">يومياً</span>
                </div>
                <div>
                  <span className="text-xs text-zinc-500 block mb-1">الماء</span>
                  <strong className="text-xl sm:text-2xl font-semibold text-white font-mono-num">
                    {quickResult.water} لتر
                  </strong>
                  <span className="text-xs text-zinc-500 block">يومياً</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Training Methodology (3 hairline-divided columns) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-zinc-900">
        <div className="mb-12">
          <p className="text-xs text-zinc-500 mb-2">منهجية العمل</p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
            ثلاث ركائز للتطور المستمر
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {COACH_DATA.highlights.map((item) => (
            <div key={item.index} className="pt-5 border-t border-zinc-800 space-y-3">
              <span className="font-mono-num text-xs text-zinc-500 block">{item.index}</span>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Documented Progress Samples */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-zinc-900">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs text-zinc-500 mb-2">نماذج النتائج</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              أمثلة لتحولات موثّقة بالأرقام
            </h2>
          </div>
          <button
            onClick={() => onNavigate('toolkit', 'streak')}
            className="text-sm text-zinc-400 hover:text-white inline-flex items-center gap-2 cursor-pointer transition-colors self-start sm:self-auto"
          >
            <span>بدء برنامج الـ 30 يوماً</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudies.map((cs) => (
            <div
              key={cs.name}
              className="p-6 sm:p-7 rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-4">
                  <span>{cs.goal}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cs.duration}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-zinc-900 mb-4">
                  <div>
                    <span className="text-xs text-zinc-500 block mb-1">قبل</span>
                    <div className="text-lg font-semibold text-zinc-300 font-mono-num">
                      {cs.beforeWeight}
                    </div>
                    <span className="text-xs text-zinc-500 font-mono-num">دهون {cs.beforeFat}</span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 block mb-1">بعد</span>
                    <div className="text-lg font-semibold text-white font-mono-num">
                      {cs.afterWeight}
                    </div>
                    <span className="text-xs text-zinc-400 font-mono-num">دهون {cs.afterFat}</span>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">{cs.summary}</p>
              </div>

              <div className="text-xs text-zinc-500">
                <strong className="text-zinc-200 font-medium">{cs.name}</strong>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{cs.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Coach Profile & PWA Install */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-900 shrink-0">
              <img
                src="/coach.jpg"
                alt={COACH_DATA.name}
                className="w-full h-full object-cover grayscale contrast-110"
              />
            </div>

            <div className="space-y-2.5">
              <div className="text-xs text-zinc-500">{COACH_DATA.tagline}</div>
              <h2 className="text-2xl font-semibold text-white">{COACH_DATA.name}</h2>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-lg">{COACH_DATA.bio}</p>
              <div className="pt-1">
                <a
                  href={COACH_DATA.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-white hover:text-zinc-300 border border-zinc-800 hover:border-zinc-600 px-4 py-2 rounded-lg transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span dir="ltr">{COACH_DATA.handle}</span>
                </a>
              </div>
            </div>
          </div>

          {onOpenInstallModal && (
            <div className="lg:col-span-5 p-6 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-3">
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <Smartphone className="w-4 h-4 text-zinc-400" />
                <span>تثبيت التطبيق على الهاتف</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                أضف المنصة إلى شاشتك الرئيسية للوصول السريع إلى سجل الأوزان ومؤقت الراحة بدون إنترنت.
              </p>
              <button
                onClick={onOpenInstallModal}
                className="w-full h-10 rounded-lg border border-zinc-700 hover:border-white hover:bg-white hover:text-black text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                عرض خطوات التثبيت
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Secondary Quick Strip on Small Devices */}
      <section className="sr-only">
        <Dumbbell />
        <Utensils />
        <Scale />
      </section>
    </div>
  );
};
