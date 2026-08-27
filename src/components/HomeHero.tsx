import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Dumbbell, Utensils, Sparkles, BookOpen, Instagram, Flame, Activity, ShieldCheck, Zap, ChevronLeft, CheckCircle2, Download, Smartphone, Scale, Timer, Droplets, Trophy } from 'lucide-react';
import { COACH_DATA } from '../data/coachData';

import heroGymImg from '../assets/images/hero_gym_cinematic_1787595590432.jpg';
import heroShadowImg from '../assets/images/hero_shadow_beast_1787595605371.jpg';
import heroNutritionImg from '../assets/images/hero_nutrition_discipline_1787595623871.jpg';
import heroWeightsImg from '../assets/images/hero_iron_weights_1787595638317.jpg';

interface HomeHeroProps {
  onNavigate: (tab: string) => void;
  onOpenInstallModal?: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ onNavigate, onOpenInstallModal }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isAnimatingQuote, setIsAnimatingQuote] = useState(false);

  // Quick BMI calculator state
  const [quickWeight, setQuickWeight] = useState<string>('');
  const [quickHeight, setQuickHeight] = useState<string>('');
  const [quickGoal, setQuickGoal] = useState<'cutting' | 'bulking' | 'strength'>('cutting');
  const [quickResult, setQuickResult] = useState<{
    bmi: number;
    status: string;
    targetCalories: number;
    protein: number;
    water: number;
  } | null>(null);

  const heroSlides = [
    {
      src: heroGymImg,
      tag: '🔥 كسر الأرقام القياسية',
      title: 'تدريب احترافي بأعلى معايير الشدة والتركيز',
      subtitle: 'VOLKOV SHADOW HEAVY TRAINING',
      quote: 'الألم مؤقت.. لكن الفخر بالإنجاز والجسد القوي يستمر للأبد.',
      color: 'from-cyan-500/20 to-blue-500/20 border-cyan-400/50 text-cyan-300',
    },
    {
      src: heroShadowImg,
      tag: '⚡ كتلة عضلية نقية',
      title: 'بناء الأجسام الطبيعي بدون هرمونات أو منشطات',
      subtitle: '100% NATURAL ATHLETE PROTOCOL',
      quote: 'العضلات لا تُبنى بالكلام.. تُبنى بالحديد والانضباط اليومي.',
      color: 'from-amber-500/20 to-orange-500/20 border-amber-400/50 text-amber-300',
    },
    {
      src: heroNutritionImg,
      tag: '🥗 تغذية وحساب سعرات دقيق',
      title: '31+ نظام غذائي علمي محسوب الماكروز والبروتين',
      subtitle: 'HIGH PROTEIN PRECISION NUTRITION',
      quote: 'المطبخ يصنع 70% من النتيجة.. احسب جراماتك واعتني بوقود عضلاتك.',
      color: 'from-emerald-500/20 to-teal-500/20 border-emerald-400/50 text-emerald-300',
    },
    {
      src: heroWeightsImg,
      tag: '🏋️‍♂️ جدول أوزان التمارين والستريك',
      title: 'سجل أوزانك وتابع تطورك في كل جولة بالجيم',
      subtitle: 'PROGRESSIVE OVERLOAD TRACKER',
      quote: 'الزيادة التدريجية في الأوزان هي سر النمو العضلي المستمر.',
      color: 'from-blue-500/20 to-indigo-500/20 border-blue-400/50 text-blue-300',
    },
    {
      src: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1920&auto=format&fit=crop',
      tag: '🏆 لا أعذار في صالة الحديد',
      title: 'الانضباط اليومي هو الفرق بين الهاوي والبطل الحقيقي',
      subtitle: 'UNSTOPPABLE BEAST DISCIPLINE',
      quote: 'عندما تفكر في الاستسلام.. تذكر لماذا بدأت رحلتك أول مرة.',
      color: 'from-rose-500/20 to-red-500/20 border-rose-400/50 text-rose-300',
    },
    {
      src: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1920&auto=format&fit=crop',
      tag: '⚔️ منطقة تجاوز الحدود القصوى',
      title: 'اصنع نسختك الأفضل وتفوق على نفسك كل يوم',
      subtitle: 'BEYOND HUMAN LIMITS',
      quote: 'أنت في منافسة مع شخص واحد فقط: نفسك في الأمس.',
      color: 'from-purple-500/20 to-pink-500/20 border-purple-400/50 text-purple-300',
    },
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setIsAnimatingQuote(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setIsAnimatingQuote(false);
      }, 300);
    }, 4500);
    return () => clearInterval(slideTimer);
  }, [heroSlides.length]);

  const handleNextSlide = () => {
    setIsAnimatingQuote(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      setIsAnimatingQuote(false);
    }, 200);
  };

  const handlePrevSlide = () => {
    setIsAnimatingQuote(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
      setIsAnimatingQuote(false);
    }, 200);
  };

  const handleSelectSlide = (idx: number) => {
    if (idx === currentSlide) return;
    setIsAnimatingQuote(true);
    setTimeout(() => {
      setCurrentSlide(idx);
      setIsAnimatingQuote(false);
    }, 200);
  };

  const handleQuickCalc = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(quickWeight);
    const h = parseFloat(quickHeight);
    if (!w || !h || w <= 0 || h <= 0) return;

    const heightInMeters = h / 100;
    const bmi = +(w / (heightInMeters * heightInMeters)).toFixed(1);
    let status = 'وزن مثالي';
    if (bmi < 18.5) status = 'نحافة (تحتاج زيادة وزن)';
    else if (bmi >= 25 && bmi < 30) status = 'وزن زائد (تنشيف مثالي)';
    else if (bmi >= 30) status = 'سمنة (تنشيف وحرق دهون)';

    const bmr = 10 * w + 6.25 * h - 5 * 24 + 5;
    let targetCalories = Math.round(bmr * 1.35);
    if (quickGoal === 'cutting') targetCalories -= 450;
    else if (quickGoal === 'bulking') targetCalories += 450;
    else targetCalories += 150;

    const protein = Math.round(w * 2.1);
    const water = +(w * 0.038).toFixed(1);

    setQuickResult({ bmi, status, targetCalories, protein, water });
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden">
      {/* Dynamic Background Slideshow with Smooth Crossfade */}
      <div className="absolute inset-0 -z-20 overflow-hidden bg-slate-950">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out transform ${
              index === currentSlide ? 'opacity-100 scale-105 filter brightness-95 contrast-105' : 'opacity-0 scale-100 pointer-events-none'
            }`}
            style={{ backgroundImage: `url('${slide.src}')` }}
          />
        ))}
      </div>

      {/* Dark Gradient Overlay for Maximum Legibility & Cinematic Atmosphere */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-950/75 via-gray-950/65 to-gray-950" />

      {/* Hero Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-16 pb-12 w-full text-center">
        
        {/* Slideshow Progress & Controls Header Badge */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <button
            onClick={handlePrevSlide}
            className="p-2 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-white cursor-pointer transition-all active:scale-95 shadow-lg backdrop-blur-md"
            title="الصورة السابقة"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-2xl bg-gradient-to-r ${heroSlides[currentSlide].color} border shadow-lg shadow-cyan-500/10 tracking-wide backdrop-blur-md transition-all duration-300`}>
            <Flame className="w-4 h-4 text-cyan-400 fill-cyan-400 animate-pulse" />
            <span className="font-extrabold text-xs md:text-sm">{heroSlides[currentSlide].tag}</span>
            <span className="text-slate-500">•</span>
            <span className="font-mono text-cyan-400 text-xs font-black">{currentSlide + 1} / {heroSlides.length}</span>
          </div>

          <button
            onClick={handleNextSlide}
            className="p-2 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-white cursor-pointer transition-all active:scale-95 shadow-lg backdrop-blur-md"
            title="الصورة التالية"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Hero Main Titles - Fluid Responsive Typography */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase font-heading leading-tight mb-2 drop-shadow-2xl">
          فولكوف تيم <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">VOLKOV</span>
        </h1>
        
        {/* Dynamic Title tied to Slide */}
        <div className="h-10 sm:h-12 flex items-center justify-center mb-3">
          <p className={`text-base sm:text-xl md:text-2xl font-extrabold text-cyan-300 tracking-wide uppercase drop-shadow-md transition-all duration-300 transform ${
            isAnimatingQuote ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
          }`}>
            {heroSlides[currentSlide].title}
          </p>
        </div>

        {/* Dynamic Slide Dots Indicator */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectSlide(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentSlide
                  ? 'w-10 bg-gradient-to-r from-cyan-400 to-blue-500 shadow-md shadow-cyan-500/50'
                  : 'w-2.5 bg-slate-700 hover:bg-slate-500'
              }`}
              title={`عرض شريحة ${idx + 1}`}
            />
          ))}
        </div>

        {/* Dynamic Rotating Slogan Box */}
        <div className="min-h-14 sm:min-h-16 flex items-center justify-center mb-8 px-4">
          <div
            className={`max-w-2xl px-6 py-2.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 backdrop-blur-md text-sm sm:text-lg md:text-xl font-bold text-slate-200 transition-all duration-300 transform drop-shadow shadow-lg ${
              isAnimatingQuote ? 'opacity-0 translate-y-2 scale-95' : 'opacity-100 translate-y-0 scale-100'
            }`}
          >
            "{heroSlides[currentSlide].quote}"
          </div>
        </div>

        {/* Primary Action Buttons Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto mb-12">
          
          <button
            onClick={() => onNavigate('planner')}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-base md:text-lg transition-all transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/30 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 fill-black" />
            <span>ابدأ تصميم خطتك الذكية</span>
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => onNavigate('toolkit')}
            className="w-full sm:w-auto px-5 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-amber-500/40 hover:border-amber-400 text-amber-400 hover:text-amber-300 font-bold text-sm sm:text-base transition-all transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
          >
            <Scale className="w-5 h-5" />
            <span>جدول الأوزان ومؤقت الجولات</span>
          </button>

          <button
            onClick={() => onNavigate('exercises')}
            className="w-full sm:w-auto px-5 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-emerald-500/40 hover:border-emerald-400 text-emerald-400 hover:text-emerald-300 font-bold text-sm sm:text-base transition-all transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
          >
            <Dumbbell className="w-5 h-5" />
            <span>تمارين GIF الحركية</span>
          </button>

          <button
            onClick={() => onNavigate('nutrition')}
            className="w-full sm:w-auto px-5 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-blue-500/40 hover:border-blue-400 text-blue-400 hover:text-blue-300 font-bold text-sm sm:text-base transition-all transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
          >
            <Utensils className="w-5 h-5" />
            <span>31+ نظام غذائي</span>
          </button>

        </div>

        {/* Visual Cards Grid Showcase for Main Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-14 text-right">
          
          {/* Card 1: Exercises */}
          <div
            onClick={() => onNavigate('exercises')}
            className="group relative rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 cursor-pointer hover:-translate-y-1 shadow-lg bg-slate-900"
          >
            <div className="h-32 overflow-hidden relative">
              <img
                src={heroGymImg}
                alt="تمارين الجيم"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-cyan-500 text-slate-950 font-black text-[10px]">
                GIF حركي
              </span>
            </div>
            <div className="p-3.5 bg-slate-950/90">
              <div className="flex items-center gap-2 mb-1">
                <Dumbbell className="w-4 h-4 text-cyan-400" />
                <h4 className="text-sm font-black text-white group-hover:text-cyan-300 transition-colors">مكتبة التمارين التفاعلية</h4>
              </div>
              <p className="text-xs text-slate-400 line-clamp-2">شرح الأداء الحركي الصحيح والعضلات المستهدفة بالفيديو والصور.</p>
            </div>
          </div>

          {/* Card 2: Nutrition */}
          <div
            onClick={() => onNavigate('nutrition')}
            className="group relative rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/50 transition-all duration-300 cursor-pointer hover:-translate-y-1 shadow-lg bg-slate-900"
          >
            <div className="h-32 overflow-hidden relative">
              <img
                src={heroNutritionImg}
                alt="الأنظمة الغذائية"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-black text-[10px]">
                31+ نظام
              </span>
            </div>
            <div className="p-3.5 bg-slate-950/90">
              <div className="flex items-center gap-2 mb-1">
                <Utensils className="w-4 h-4 text-amber-400" />
                <h4 className="text-sm font-black text-white group-hover:text-amber-300 transition-colors">الأنظمة الغذائية الذكية</h4>
              </div>
              <p className="text-xs text-slate-400 line-clamp-2">جداول تغذية كاملة بالجرامات والماكروز للتنشيف أو التضخيم.</p>
            </div>
          </div>

          {/* Card 3: Weight Tracker & Toolkit */}
          <div
            onClick={() => onNavigate('toolkit')}
            className="group relative rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500/50 transition-all duration-300 cursor-pointer hover:-translate-y-1 shadow-lg bg-slate-900"
          >
            <div className="h-32 overflow-hidden relative">
              <img
                src={heroWeightsImg}
                alt="أدوات الجيم وجدول الأوزان"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-blue-500 text-white font-black text-[10px]">
                توليد 10 أوزان
              </span>
            </div>
            <div className="p-3.5 bg-slate-950/90">
              <div className="flex items-center gap-2 mb-1">
                <Scale className="w-4 h-4 text-blue-400" />
                <h4 className="text-sm font-black text-white group-hover:text-blue-300 transition-colors">جدول الأوزان والمؤقت</h4>
              </div>
              <p className="text-xs text-slate-400 line-clamp-2">سجل أوزان تمارينك العشرة ومؤقت الراحة الصوتي المباشر.</p>
            </div>
          </div>

          {/* Card 4: 30-Day Beast Challenge */}
          <div
            onClick={() => onNavigate('toolkit')}
            className="group relative rounded-2xl overflow-hidden border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 cursor-pointer hover:-translate-y-1 shadow-lg bg-slate-900"
          >
            <div className="h-32 overflow-hidden relative">
              <img
                src={heroShadowImg}
                alt="تحدي الـ 30 يوما"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-emerald-500 text-slate-950 font-black text-[10px]">
                تحدي 30 يوم 🔥
              </span>
            </div>
            <div className="p-3.5 bg-slate-950/90">
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="w-4 h-4 text-emerald-400" />
                <h4 className="text-sm font-black text-white group-hover:text-emerald-300 transition-colors">بطاقة الوحش والستريك</h4>
              </div>
              <p className="text-xs text-slate-400 line-clamp-2">توليد بطاقة إنجاز للجيم قابلة للمشاركة على إنستغرام.</p>
            </div>
          </div>

        </div>

        {/* PWA Install Promotion Card */}
        {onOpenInstallModal && (
          <div className="max-w-3xl mx-auto mb-10 p-4 rounded-2xl bg-gradient-to-r from-cyan-950/60 via-slate-900/80 to-blue-950/60 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-right shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-500/40">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-sm font-black text-white block">
                  ثبّت منصة Volkov على شاشة هاتفك لسهولة الوصول بالجيم! 📲
                </strong>
                <span className="text-xs text-slate-300">
                  يعمل كتطبيق جوال كامل مع مؤقت الراحة وسجل التمارين بدون متصفح.
                </span>
              </div>
            </div>

            <button
              onClick={onOpenInstallModal}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs whitespace-nowrap flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20 cursor-pointer transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>تثبيت التطبيق الآن</span>
            </button>
          </div>
        )}

        {/* Quick Instant Assessment Card */}
        <div className="max-w-3xl mx-auto bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-5 sm:p-7 text-right shadow-2xl shadow-black/80 mb-16">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                حاسبة التقدير السريع للمؤشرات الحيوية
              </h3>
            </div>
            <span className="text-xs text-slate-400 hidden sm:inline">أدخل وزنك وطولك لتقدير سريع</span>
          </div>

          <form onSubmit={handleQuickCalc} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">الوزن الحالي (كغ)</label>
              <input
                type="number"
                value={quickWeight}
                onChange={(e) => setQuickWeight(e.target.value)}
                placeholder="مثال: 75"
                min="35"
                max="250"
                required
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">الطول (سم)</label>
              <input
                type="number"
                value={quickHeight}
                onChange={(e) => setQuickHeight(e.target.value)}
                placeholder="مثال: 178"
                min="100"
                max="230"
                required
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">الهدف</label>
              <select
                value={quickGoal}
                onChange={(e: any) => setQuickGoal(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
              >
                <option value="cutting">🔥 تنشيف وحرق دهون</option>
                <option value="bulking">⚡ ضخامة عضلية صافية</option>
                <option value="strength">💪 زيادة القوة العضلية</option>
              </select>
            </div>

            <div className="sm:col-span-3 mt-1">
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all cursor-pointer shadow-md shadow-cyan-500/20"
              >
                احسب مؤشر كتلة الجسم (BMI) والسعرات التقريبية
              </button>
            </div>
          </form>

          {quickResult && (
            <div className="mt-5 pt-4 border-t border-slate-800 animate-fadeIn">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <span className="block text-[11px] text-slate-400">مؤشر الكتلة (BMI)</span>
                  <span className="text-base font-extrabold text-cyan-400">{quickResult.bmi}</span>
                  <span className="block text-[10px] text-slate-400 truncate">{quickResult.status}</span>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <span className="block text-[11px] text-slate-400">السعرات المستهدفة</span>
                  <span className="text-base font-extrabold text-amber-400">~{quickResult.targetCalories} سعرة</span>
                  <span className="block text-[10px] text-slate-400">يومياً</span>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <span className="block text-[11px] text-slate-400">البروتين اليومي</span>
                  <span className="text-base font-extrabold text-emerald-400">~{quickResult.protein} غرام</span>
                  <span className="block text-[10px] text-slate-400">للبناء والترميم</span>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <span className="block text-[11px] text-slate-400">احتياج الماء</span>
                  <span className="text-base font-extrabold text-sky-400">~{quickResult.water} لتر</span>
                  <span className="block text-[10px] text-slate-400">مع التمرين</span>
                </div>
              </div>

              <div className="mt-3 flex justify-end">
                <button
                  onClick={() => onNavigate('planner')}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>عرض الجدول الكامل والتمارين المخصصة لهذا الهدف</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Feature Highlights Triad */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-right mb-16">
          {COACH_DATA.highlights.map((h, i) => (
            <div
              key={i}
              className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="text-3xl mb-3">{h.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{h.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>

        {/* Transformations & Discipline Challenge Section (NEW) */}
        <div className="max-w-5xl mx-auto mb-16 space-y-6 text-right">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-extrabold text-xs mb-1.5">
                <Flame className="w-3.5 h-3.5" />
                <span>قصص نجاح أبطال فولكوف تيم</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-heading">
                التحولات الأسطورية وتحديات الانضباط
              </h3>
            </div>
            
            <button
              onClick={() => onNavigate('toolkit')}
              className="px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <span>ابدأ تحدي الـ 30 يوماً الآن</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Transformation Story 1 */}
            <div className="bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-3xl p-5 shadow-xl transition-all space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                  تنشيف وحرق دهون 🔥
                </span>
                <span className="text-xs text-slate-400 font-bold">12 أسبوع</span>
              </div>
              
              <div className="my-2 p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-around text-center">
                <div>
                  <span className="text-[10px] text-slate-400 block">قبل</span>
                  <strong className="text-sm font-black text-rose-400">92 كغ (26% دهون)</strong>
                </div>
                <div className="text-slate-600 font-bold">➔</div>
                <div>
                  <span className="text-[10px] text-slate-400 block">بعد</span>
                  <strong className="text-sm font-black text-emerald-400">77 كغ (11% دهون)</strong>
                </div>
              </div>

              <h4 className="text-sm font-black text-white">الكابتن عادل (31 سنة)</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                "بفضل نظام الـ PPL وحساب العجز السعري الذكي في المنصة، تخلصت من دهون البطن المستعصية وحققت أول عضلات بطن بارزة في حياتي بدون حرمان."
              </p>
            </div>

            {/* Transformation Story 2 */}
            <div className="bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-3xl p-5 shadow-xl transition-all space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                  ضخامة عضلية نقية ⚡
                </span>
                <span className="text-xs text-slate-400 font-bold">16 أسبوع</span>
              </div>
              
              <div className="my-2 p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-around text-center">
                <div>
                  <span className="text-[10px] text-slate-400 block">قبل</span>
                  <strong className="text-sm font-black text-slate-400">63 كغ (نحافة)</strong>
                </div>
                <div className="text-slate-600 font-bold">➔</div>
                <div>
                  <span className="text-[10px] text-slate-400 block">بعد</span>
                  <strong className="text-sm font-black text-cyan-400">75 كغ (كتلة صلبة)</strong>
                </div>
              </div>

              <h4 className="text-sm font-black text-white">المقاتل يوسف (22 سنة)</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                "كنت أعاني من صعوبة اكتساب الوزن لسنوات، جدول السعرات العالية مع بروتوكول الكرياتين زاد ذراعي 4 سم ورفع البنش بريس من 45 إلى 90 كغ!"
              </p>
            </div>

            {/* Monthly Challenge Card */}
            <div className="bg-gradient-to-br from-cyan-950/50 via-slate-900 to-blue-950/50 border border-cyan-500/50 rounded-3xl p-5 shadow-xl transition-all space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                  تحدي الشهر الحالي 🏆
                </span>
                <span className="text-xs font-bold text-amber-400">30 يوماً انضباط</span>
              </div>

              <h4 className="text-base font-black text-white">تحدي الـ 30 يوماً بلا انقطاع (Iron Habit)</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                4 عادات يومية حاسمة: التمرين، التغذية المحسوبة، 3 لتر ماء، والنوم 7+ ساعات. التزم وشارك بطاقة وحش الجيم على إنستغرام مع إشارة للكابتن فولكوف.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('toolkit')}
                  className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs cursor-pointer shadow-md shadow-cyan-500/20 transition-all"
                >
                  فتح لوحة التحدي والستريك 🔥
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Coach Spotlight Section */}
        <div className="max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 text-right shadow-2xl shadow-black/80">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            
            {/* Coach Image / Avatar */}
            <div className="relative shrink-0">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-3 border-cyan-400 shadow-xl shadow-cyan-500/30 bg-slate-950">
                <img
                  src="/coach.jpg"
                  alt="الكابتن فولكوف شادو"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to high quality athletic photo if local image fails
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=80';
                  }}
                />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-cyan-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full border border-black shadow">
                NATURAL
              </div>
            </div>

            {/* Coach Info */}
            <div className="flex-1 text-center sm:text-right">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
                    {COACH_DATA.name}
                  </h3>
                  <span className="text-sm font-bold text-cyan-400 tracking-wide">
                    {COACH_DATA.handle}
                  </span>
                </div>

                <a
                  href={COACH_DATA.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-md shadow-pink-600/30 transition-all cursor-pointer self-center sm:self-auto"
                >
                  <div className="w-5 h-5 rounded-full overflow-hidden border border-white/80 shrink-0">
                    <img 
                      src="/coach.jpg" 
                      alt="الكابتن فولكوف" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <Instagram className="w-4 h-4" />
                  <span>تابعني على إنستغرام</span>
                </a>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {COACH_DATA.bio}
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  برامج علمية مجربة
                </span>
                <span className="inline-flex items-center gap-1 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  تغذية طبيعية 100%
                </span>
                <span className="inline-flex items-center gap-1 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  متابعة التطور والأوزان
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
