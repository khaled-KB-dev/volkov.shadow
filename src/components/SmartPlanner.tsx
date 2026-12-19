import React, { useState, useEffect } from 'react';
import {
  Dumbbell, Copy, Share2, Check, RefreshCw, AlertTriangle,
  ChevronDown, ChevronUp, Droplets, Calculator, SlidersHorizontal,
} from 'lucide-react';
import { READY_WORKOUT_SYSTEMS } from '../data/workoutSplitsData';

interface SmartPlannerProps {
  onNavigateToExercises?: () => void;
  initialFocusSection?: 'calories' | 'water' | 'faq' | null;
}

interface GeneratedPlan {
  age: number;
  weight: number;
  height: number;
  bmr: number;
  targetCalories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  waterLiters: number;
  goalLabel: string;
  expLabel: string;
  days: number;
  stepsGoal: string;
  cardioProtocol: string;
  workoutSchedule: { day: string; title: string; exercises: string; notes: string }[];
}

export const SmartPlanner: React.FC<SmartPlannerProps> = ({
  onNavigateToExercises,
  initialFocusSection = null,
}) => {
  const [age, setAge] = useState<string>('24');
  const [weight, setWeight] = useState<string>('75');
  const [height, setHeight] = useState<string>('178');
  const [experience, setExperience] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [goal, setGoal] = useState<'cutting' | 'bulking' | 'strength'>('cutting');
  const [days, setDays] = useState<number>(4);

  const [formError, setFormError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan | null>(null);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  const [selectedSystem, setSelectedSystem] = useState<'ppl' | 'arnold' | 'upper'>('ppl');
  const [selectedSplitDays, setSelectedSplitDays] = useState<string>('4 أيام');
  const [copiedSplitNotification, setCopiedSplitNotification] = useState<boolean>(false);

  const [calcCalories, setCalcCalories] = useState<string>('2500');
  const [mealBreakdown, setMealBreakdown] = useState<{ protein: number; carbs: number; fats: number } | null>(null);

  const [waterWeight, setWaterWeight] = useState<string>('75');
  const [waterResult, setWaterResult] = useState<string | null>(null);

  const [oneRmWeight, setOneRmWeight] = useState<string>('80');
  const [oneRmReps, setOneRmReps] = useState<string>('8');
  const [oneRmResult, setOneRmResult] = useState<number | null>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    if (initialFocusSection === 'calories') {
      setOpenFaq(1);
      setTimeout(() => {
        const el = document.getElementById('faq-calories-tool');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    } else if (initialFocusSection === 'water') {
      setOpenFaq(2);
      setTimeout(() => {
        const el = document.getElementById('faq-water-tool');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    } else if (initialFocusSection === 'faq') {
      setTimeout(() => {
        const el = document.getElementById('faq-section-main');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [initialFocusSection]);

  useEffect(() => {
    const savedAge = localStorage.getItem('vs_age');
    const savedWeight = localStorage.getItem('vs_weight');
    const savedHeight = localStorage.getItem('vs_height');
    const savedExp = localStorage.getItem('vs_exp');
    const savedGoal = localStorage.getItem('vs_goal');
    const savedDays = localStorage.getItem('vs_days');

    if (savedAge) setAge(savedAge);
    if (savedWeight) setWeight(savedWeight);
    if (savedHeight) setHeight(savedHeight);
    if (savedExp === 'beginner' || savedExp === 'intermediate' || savedExp === 'advanced') {
      setExperience(savedExp);
    }
    if (savedGoal === 'cutting' || savedGoal === 'bulking' || savedGoal === 'strength') {
      setGoal(savedGoal);
    }
    if (savedDays) {
      const parsed = parseInt(savedDays, 10);
      if ([3, 4, 5, 6].includes(parsed)) setDays(parsed);
    }
  }, []);

  const handleSelectSystem = (sysKey: 'ppl' | 'arnold' | 'upper') => {
    setSelectedSystem(sysKey);
    const availableDays = Object.keys(READY_WORKOUT_SYSTEMS[sysKey].daysData);
    if (!availableDays.includes(selectedSplitDays) && availableDays.length > 0) {
      setSelectedSplitDays(availableDays[0]);
    }
  };

  const handleGeneratePlan = (e: React.FormEvent) => {
    e.preventDefault();
    const a = parseFloat(age);
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!a || !w || !h || a < 12 || a > 90 || w < 30 || w > 250 || h < 100 || h > 230) {
      setFormError('يرجى إدخال قيم صحيحة للعمر والوزن والطول.');
      return;
    }

    setFormError(null);
    localStorage.setItem('vs_age', age);
    localStorage.setItem('vs_weight', weight);
    localStorage.setItem('vs_height', height);
    localStorage.setItem('vs_exp', experience);
    localStorage.setItem('vs_goal', goal);
    localStorage.setItem('vs_days', days.toString());

    setIsGenerating(true);

    setTimeout(() => {
      const bmr = Math.round(10 * w + 6.25 * h - 5 * a + 5);

      let multiplier = 1.35;
      if (days === 4) multiplier = 1.45;
      else if (days === 5) multiplier = 1.55;
      else if (days >= 6) multiplier = 1.65;

      let targetCalories = Math.round(bmr * multiplier);
      let goalLabel = '';
      let stepsGoal = '10,000 خطوة يومياً';
      let cardioProtocol = '';

      if (goal === 'cutting') {
        targetCalories -= 450;
        goalLabel = 'تنشيف وخفض دهون';
        stepsGoal = '12,000 - 15,000 خطوة يومياً';
        cardioProtocol = '15 إلى 25 دقيقة مشي على ميل متوسط بعد التمرين مباشرة 3 إلى 4 مرات أسبوعياً.';
      } else if (goal === 'bulking') {
        targetCalories += 400;
        goalLabel = 'زيادة عضلية صافية';
        stepsGoal = '8,000 - 10,000 خطوة يومياً';
        cardioProtocol = '10 إلى 15 دقيقة مشي خفيف مرتين أسبوعياً للحفاظ على صحة القلب وحساسية الإنسولين.';
      } else {
        targetCalories += 200;
        goalLabel = 'تطوير القوة البدنية';
        stepsGoal = '10,000 خطوة يومياً';
        cardioProtocol = 'إحماء ديناميكي وإطالات حركية للمفاصل دون إجهاد مخازن الجليكوجين.';
      }

      const proteinGrams = Math.round(w * 2.2);
      const fatGrams = Math.round((targetCalories * 0.22) / 9);
      const carbsGrams = Math.max(0, Math.round((targetCalories - (proteinGrams * 4 + fatGrams * 9)) / 4));
      const waterLiters = +(w * 0.038).toFixed(1);

      const expLabel = experience === 'beginner' ? 'مبتدئ' : experience === 'intermediate' ? 'متوسط' : 'متقدم';

      let workoutSchedule: { day: string; title: string; exercises: string; notes: string }[] = [];

      if (experience === 'beginner') {
        if (days === 3) {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'كامل الجسم (A)', exercises: 'ضغط الصدر بالبار + سحب عالي للظهر + سكوات + سمانة', notes: '3 جولات × 10-12 تكراراً مع تركيز كامل على الأداء' },
            { day: 'اليوم الثاني', title: 'راحة واستشفاء', exercises: 'مشي خفيف 6,000 خطوة + ترطيب كافٍ', notes: 'يوم راحة لدعم الاستشفاء' },
            { day: 'اليوم الثالث', title: 'كامل الجسم (B)', exercises: 'ضغط صدر علوي بالدمبل + سحب أرضي كابل + دفع الأرجل + بلانك', notes: '3 جولات × 10-12 تكراراً' },
            { day: 'اليوم الرابع', title: 'راحة واستشفاء', exercises: 'إطالات خفيفة', notes: 'استشفاء عضلي' },
            { day: 'اليوم الخامس', title: 'كامل الجسم (C)', exercises: 'ضغط أكتاف دمبل + بايسبس بالبار + ترايسبس كابل + رفرفة خلفي', notes: '3 جولات × 12 تكراراً' },
            { day: 'اليوم السادس والسابع', title: 'راحة كاملة', exercises: 'نوم منتظم وتغذية متوازنة', notes: 'استعداد للأسبوع التالي' },
          ];
        } else {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'الجزء العلوي (A)', exercises: 'ضغط الصدر بالبار + سحب عالي للظهر + ضغط أكتاف + بايسبس وترايسبس', notes: '3 جولات × 10-12 تكراراً' },
            { day: 'اليوم الثاني', title: 'الجزء السفلي (A)', exercises: 'سكوات بالبار + دفع الأرجل + مرجحة فخذ خلفي + سمانة + بطن', notes: '3-4 جولات × 10-12 تكراراً' },
            { day: 'اليوم الثالث', title: 'راحة نشطة', exercises: 'مشي خفيف وإطالات', notes: 'استشفاء' },
            { day: 'اليوم الرابع', title: 'الجزء العلوي (B)', exercises: 'ضغط صدر علوي دمبل + سحب أرضي كابل + رفرفة جانبي + ذراعان', notes: '3 جولات × 12 تكراراً' },
            { day: 'اليوم الخامس', title: 'الجزء السفلي والوسط', exercises: 'طعن أمامي + ديدليفت خفيف + رفع الأرجل معلقاً', notes: '3 جولات × 12 تكراراً' },
            { day: 'اليوم السادس والسابع', title: 'راحة كاملة', exercises: 'استشفاء وتغذية متوازنة', notes: 'نوم 7 إلى 9 ساعات' },
          ];
        }
      } else if (experience === 'intermediate') {
        if (days === 3) {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'دفع (Push)', exercises: 'ضغط صدر بار مستوي + ضغط علوي دمبل + رفرفة جانبي + ترايسبس بار', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الثاني', title: 'سحب (Pull)', exercises: 'ديدليفت + سحب عالي للظهر + سحب بار منحني + بايسبس بالبار', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الثالث', title: 'أرجل وبطن (Legs & Core)', exercises: 'سكوات بالبار + دفع الأرجل + مرجحة فخذ خلفي + سمانة + رفع الأرجل', notes: '4 جولات × 10-12 تكراراً' },
          ];
        } else if (days === 4) {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'الجزء العلوي (قوة)', exercises: 'ضغط الصدر بالبار + سحب بار منحني + ضغط أكتاف + ترايسبس كابل', notes: '4 جولات × 6-8 تكرارات' },
            { day: 'اليوم الثاني', title: 'الجزء السفلي (قوة)', exercises: 'سكوات بالبار + ديدليفت روماني + سمانة واقفاً + بلانك', notes: '4 جولات × 6-8 تكرارات' },
            { day: 'اليوم الثالث', title: 'راحة واستشفاء', exercises: 'مشي 10,000 خطوة وإطالات', notes: 'استشفاء نشط' },
            { day: 'اليوم الرابع', title: 'الجزء العلوي (تضخيم)', exercises: 'ضغط صدر علوي دمبل + سحب عالي كابل + رفرفة جانبي وخلفي + ذراعان', notes: '3-4 جولات × 10-12 تكراراً' },
            { day: 'اليوم الخامس', title: 'الجزء السفلي (تضخيم)', exercises: 'دفع الأرجل + طعن أمامي بالدمبل + مرجحة فخذ خلفي + رفع الأرجل', notes: '3-4 جولات × 12-15 تكراراً' },
          ];
        } else if (days === 5) {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'دفع (A)', exercises: 'ضغط الصدر بالبار + ضغط علوي دمبل + رفرفة جانبي + ترايسبس بار', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الثاني', title: 'سحب (A)', exercises: 'سحب عالي للظهر + سحب أرضي كابل + سحب دمبل مفرد + بايسبس بار', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الثالث', title: 'أرجل وبطن', exercises: 'سكوات بالبار + دفع الأرجل + مرجحة فخذ خلفي + سمانة + بطن', notes: '4 جولات × 10-12 تكراراً' },
            { day: 'اليوم الرابع', title: 'دفع (B)', exercises: 'تجميع دمبل + المتوازي للصدر + ضغط أكتاف + ترايسبس كابل', notes: '3-4 جولات × 10-12 تكراراً' },
            { day: 'اليوم الخامس', title: 'سحب (B)', exercises: 'ديدليفت + سحب بار منحني + بايسبس هامر + بايسبس على المسند', notes: '4 جولات × 8-10 تكرارات' },
          ];
        } else {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'دفع (A) — قوة', exercises: 'ضغط الصدر بالبار + ضغط علوي دمبل + رفرفة جانبي + ترايسبس بار', notes: '4 جولات × 6-8 تكرارات' },
            { day: 'اليوم الثاني', title: 'سحب (A) — قوة', exercises: 'ديدليفت + سحب عالي للظهر + سحب بار منحني + بايسبس بار', notes: '4 جولات × 6-8 تكرارات' },
            { day: 'اليوم الثالث', title: 'أرجل (A) — تركيز أمامي', exercises: 'سكوات بالبار + دفع الأرجل + طعن أمامي + سمانة', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الرابع', title: 'دفع (B) — حجم تدريبي', exercises: 'ضغط صدر دمبل مستوي + فتح الصدر + ضغط أكتاف + ترايسبس كابل', notes: '3-4 جولات × 10-12 تكراراً' },
            { day: 'اليوم الخامس', title: 'سحب (B) — حجم تدريبي', exercises: 'سحب عالي كابل + سحب دمبل مفرد + بايسبس كابل + بايسبس هامر', notes: '3-4 جولات × 10-12 تكراراً' },
            { day: 'اليوم السادس', title: 'أرجل (B) — تركيز خلفي وبطن', exercises: 'ديدليفت روماني + مرجحة فخذ خلفي + رفع الأرجل + تمارين بطن', notes: '4 جولات × 10-12 تكراراً' },
          ];
        }
      } else {
        workoutSchedule = [
          { day: 'اليوم الأول', title: 'الصدر والترابيس', exercises: 'ضغط الصدر بالبار + ضغط علوي دمبل + المتوازي + فتح الصدر', notes: '4-5 جولات مع تدرج مدروس بالأحمال' },
          { day: 'اليوم الثاني', title: 'الظهر والمنطقة السفلية', exercises: 'ديدليفت + سحب عالي للظهر + سحب بار منحني + سحب أرضي', notes: '4-5 جولات بتحكم كامل في المسار' },
          { day: 'اليوم الثالث', title: 'الأرجل', exercises: 'سكوات بالبار + دفع الأرجل + مرجحة فخذ خلفي + سمانة واقفاً', notes: '4-5 جولات × 8-12 تكراراً' },
          { day: 'اليوم الرابع', title: 'الأكتاف', exercises: 'ضغط أكتاف دمبل + رفرفة جانبي كابل + رفرفة خلفي + سحب عمودي', notes: '4 جولات × 10-12 تكراراً' },
          { day: 'اليوم الخامس', title: 'الذراعان والوسط', exercises: 'بايسبس بار + ترايسبس بار + بايسبس هامر + ترايسبس كابل + رفع الأرجل', notes: '3-4 جولات بفترات راحة منظمة' },
          { day: 'اليوم السادس', title: 'نقاط الضعف والكارديو', exercises: 'صدر علوي + عرض الظهر + 25 دقيقة كارديو متوسط الشدة', notes: 'تركيز على التوازن العضلي' },
        ];
      }

      setGeneratedPlan({
        age: a,
        weight: w,
        height: h,
        bmr,
        targetCalories,
        proteinGrams,
        carbsGrams,
        fatGrams,
        waterLiters,
        goalLabel,
        expLabel,
        days,
        stepsGoal,
        cardioProtocol,
        workoutSchedule,
      });

      setIsGenerating(false);
      setTimeout(() => {
        const resEl = document.getElementById('planner-results');
        if (resEl) resEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 500);
  };

  const buildPlanText = () => {
    if (!generatedPlan) return '';
    const lines = [
      'VOLKOV.SHADOW | البرنامج التدريبي والغذائي',
      'الحساب: @volkov.shadow',
      '',
      `الهدف: ${generatedPlan.goalLabel}`,
      `المستوى: ${generatedPlan.expLabel} (${generatedPlan.days} أيام أسبوعياً)`,
      `السعرات المستهدفة: ${generatedPlan.targetCalories} سعرة/يوم`,
      `البروتين: ${generatedPlan.proteinGrams} غ | الكربوهيدرات: ${generatedPlan.carbsGrams} غ | الدهون: ${generatedPlan.fatGrams} غ`,
      `الماء: ${generatedPlan.waterLiters} لتر يومياً`,
      `الخطوات: ${generatedPlan.stepsGoal}`,
      '',
      'جدول التمارين الأسبوعي:',
      ...generatedPlan.workoutSchedule.map(
        (item) => `${item.day} — ${item.title}: ${item.exercises} (${item.notes})`
      ),
      '',
      `الكارديو: ${generatedPlan.cardioProtocol}`,
    ];
    return lines.join('\n');
  };

  const handleCopyPlan = () => {
    const text = buildPlanText();
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2500);
    });
  };

  const whatsappHref = generatedPlan
    ? `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `خطة VOLKOV.SHADOW\nالهدف: ${generatedPlan.goalLabel}\nالمستوى: ${generatedPlan.expLabel} (${generatedPlan.days} أيام)\nالسعرات: ${generatedPlan.targetCalories} سعرة | البروتين: ${generatedPlan.proteinGrams} غ\nالماء: ${generatedPlan.waterLiters} لتر | الخطوات: ${generatedPlan.stepsGoal}`
      )}`
    : '#';

  const handleCalcMealMacros = () => {
    const cal = parseFloat(calcCalories);
    if (!cal || cal <= 0) return;
    setMealBreakdown({
      protein: Math.round((cal * 0.30) / 4),
      carbs: Math.round((cal * 0.50) / 4),
      fats: Math.round((cal * 0.20) / 9),
    });
  };

  const handleCalcWater = () => {
    const w = parseFloat(waterWeight);
    if (!w || w <= 0) return;
    const base = (w * 0.038).toFixed(1);
    const max = (parseFloat(base) + 0.5).toFixed(1);
    setWaterResult(`${base} إلى ${max} لتر`);
  };

  const handleCalcOneRm = () => {
    const w = parseFloat(oneRmWeight);
    const r = parseFloat(oneRmReps);
    if (!w || !r || w <= 0 || r <= 0) return;
    setOneRmResult(Math.round(w * (1 + r / 30)));
  };

  const handleCopyReadySplit = (sysKey: 'ppl' | 'arnold' | 'upper', daysKey: string) => {
    const sys = READY_WORKOUT_SYSTEMS[sysKey];
    const rows = sys.daysData[daysKey] || [];
    const lines = [
      `VOLKOV.SHADOW | ${sys.nameArabic} (${daysKey})`,
      '',
      ...rows.map((d) => {
        const extra = d.recommendedExercises ? ` — ${d.recommendedExercises.join('، ')}` : '';
        return `${d.day} (${d.focus}): ${d.target}${extra}`;
      }),
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopiedSplitNotification(true);
      setTimeout(() => setCopiedSplitNotification(false), 2500);
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
      {/* Header */}
      <header className="max-w-3xl mb-10 text-right border-b border-zinc-900 pb-8">
        <div className="flex items-center gap-2 text-zinc-400 text-xs font-medium tracking-wider uppercase mb-3">
          <SlidersHorizontal className="w-4 h-4" />
          <span>إعداد البرنامج</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          مولّد الخطة التدريبية
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
          أدخل بياناتك الأساسية لحساب السعرات وتوزيع المغذيات وجدول التمارين الأسبوعي المناسب لمستواك وعدد أيامك.
        </p>
      </header>

      {/* Form */}
      <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-8 mb-12 text-right">
        <form onSubmit={handleGeneratePlan} noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-6">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">العمر (سنوات)</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="24"
                min="12"
                max="90"
                className="w-full min-h-[44px] bg-black border border-zinc-800 focus:border-white rounded-xl px-4 py-2.5 text-white font-mono-num text-sm focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">الوزن (كغ)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="75"
                min="30"
                max="250"
                className="w-full min-h-[44px] bg-black border border-zinc-800 focus:border-white rounded-xl px-4 py-2.5 text-white font-mono-num text-sm focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">الطول (سم)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="178"
                min="100"
                max="230"
                className="w-full min-h-[44px] bg-black border border-zinc-800 focus:border-white rounded-xl px-4 py-2.5 text-white font-mono-num text-sm focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">المستوى التدريبي</label>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value as 'beginner' | 'intermediate' | 'advanced')}
                className="w-full min-h-[44px] bg-black border border-zinc-800 focus:border-white rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none transition-colors cursor-pointer"
              >
                <option value="beginner">مبتدئ (أقل من 6 أشهر)</option>
                <option value="intermediate">متوسط (6 أشهر - سنتان)</option>
                <option value="advanced">متقدم (أكثر من سنتين)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">الهدف الأساسي</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value as 'cutting' | 'bulking' | 'strength')}
                className="w-full min-h-[44px] bg-black border border-zinc-800 focus:border-white rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none transition-colors cursor-pointer"
              >
                <option value="cutting">تنشيف وخفض دهون</option>
                <option value="bulking">زيادة عضلية صافية</option>
                <option value="strength">تطوير القوة البدنية</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">أيام التمرين أسبوعياً</label>
              <select
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value, 10))}
                className="w-full min-h-[44px] bg-black border border-zinc-800 focus:border-white rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none transition-colors cursor-pointer"
              >
                <option value={3}>3 أيام أسبوعياً</option>
                <option value={4}>4 أيام أسبوعياً</option>
                <option value={5}>5 أيام أسبوعياً</option>
                <option value={6}>6 أيام أسبوعياً</option>
              </select>
            </div>
          </div>

          {formError && (
            <div className="mb-4 p-3 rounded-lg bg-black border border-zinc-600 text-xs text-zinc-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isGenerating}
            className="w-full min-h-[48px] py-3 px-6 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-sm sm:text-base transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>جاري إعداد الخطة...</span>
              </>
            ) : (
              <span>توليد البرنامج</span>
            )}
          </button>
        </form>
      </section>

      {/* Generated Results */}
      {generatedPlan && (
        <section
          id="planner-results"
          className="bg-zinc-950 border border-zinc-700 rounded-2xl p-5 sm:p-8 mb-12 text-right animate-fadeIn scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5 mb-6">
            <div>
              <p className="text-xs text-zinc-400 mb-1">
                {generatedPlan.expLabel} · {generatedPlan.days} أيام أسبوعياً
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {generatedPlan.goalLabel}
              </h2>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleCopyPlan}
                className="flex-1 sm:flex-initial min-h-[44px] px-4 rounded-lg bg-white hover:bg-zinc-200 text-black font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                {copiedNotification ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedNotification ? 'تم النسخ' : 'نسخ البرنامج'}</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial min-h-[44px] px-4 rounded-lg bg-black hover:bg-zinc-900 text-white font-medium text-xs sm:text-sm border border-zinc-700 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>مشاركة</span>
              </a>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
            {[
              { label: 'السعرات', value: `${generatedPlan.targetCalories}`, unit: 'سعرة/يوم' },
              { label: 'البروتين', value: `${generatedPlan.proteinGrams}g`, unit: 'يومياً' },
              { label: 'الكربوهيدرات', value: `${generatedPlan.carbsGrams}g`, unit: 'يومياً' },
              { label: 'الدهون', value: `${generatedPlan.fatGrams}g`, unit: 'يومياً' },
              { label: 'الماء', value: `${generatedPlan.waterLiters}L`, unit: 'يومياً' },
              { label: 'الخطوات', value: generatedPlan.stepsGoal.split(' ')[0], unit: 'خطوة/يوم' },
            ].map((stat) => (
              <div key={stat.label} className="bg-black p-4 rounded-xl border border-zinc-800 text-center">
                <span className="block text-[11px] text-zinc-500 mb-1">{stat.label}</span>
                <span className="font-mono-num text-xl font-bold text-white">{stat.value}</span>
                <span className="block text-[10px] text-zinc-500 mt-0.5">{stat.unit}</span>
              </div>
            ))}
          </div>

          {/* Warmup Notice */}
          <div className="bg-black border border-zinc-800 p-4 rounded-xl mb-6 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              <strong className="text-white font-medium">الإحماء والسلامة:</strong> خصّص 5 إلى 8 دقائق للإحماء الديناميكي للمفاصل قبل كل جلسة، مع جولتين تمهيديتين بوزن خفيف قبل الجولات الفعلية.
            </p>
          </div>

          {/* Schedule */}
          <div className="mb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-zinc-300" />
                <span>الجدول الأسبوعي ({generatedPlan.days} أيام)</span>
              </h3>
              {onNavigateToExercises && (
                <button
                  onClick={onNavigateToExercises}
                  className="text-xs text-zinc-300 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  عرض التمارين في المكتبة
                </button>
              )}
            </div>

            <div className="divide-y divide-zinc-900 border border-zinc-800 rounded-xl bg-black overflow-hidden">
              {generatedPlan.workoutSchedule.map((item, idx) => (
                <div key={idx} className="p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-num text-xs text-zinc-500">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <strong className="text-sm text-white">{item.day}</strong>
                      <span className="text-xs text-zinc-400">· {item.title}</span>
                    </div>
                    <span className="text-xs text-zinc-500">{item.notes}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed pr-7">
                    {item.exercises}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cardio */}
          <div className="bg-black p-4 rounded-xl border border-zinc-800 mb-6">
            <h4 className="text-sm font-semibold text-white mb-1">بروتوكول الكارديو والنشاط</h4>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {generatedPlan.cardioProtocol} الهدف اليومي للنشاط: <strong className="text-zinc-200">{generatedPlan.stepsGoal}</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2.5">
            <button
              onClick={handleCopyPlan}
              className="w-full sm:flex-1 min-h-[44px] px-5 rounded-lg bg-white hover:bg-zinc-200 text-black font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Copy className="w-4 h-4" />
              <span>نسخ البرنامج بالكامل</span>
            </button>
            <button
              onClick={() => {
                setGeneratedPlan(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto min-h-[44px] px-6 rounded-lg bg-black hover:bg-zinc-900 text-zinc-300 font-medium text-sm border border-zinc-800 cursor-pointer"
            >
              تعديل البيانات
            </button>
          </div>
        </section>
      )}

      {/* Ready Workout Splits */}
      <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-8 mb-12 text-right">
        <div className="flex items-end justify-between gap-4 border-b border-zinc-900 pb-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">الجداول الجاهزة</h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              تقسيمات أسبوعية معتمدة من 3 إلى 6 أيام.
            </p>
          </div>
          <span className="font-mono-num text-xs text-zinc-500 hidden sm:inline">3–6 DAYS</span>
        </div>

        {/* System Tabs */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {(['ppl', 'arnold', 'upper'] as const).map((sysKey) => {
            const sys = READY_WORKOUT_SYSTEMS[sysKey];
            const isActive = selectedSystem === sysKey;
            return (
              <button
                key={sysKey}
                onClick={() => handleSelectSystem(sysKey)}
                className={`min-h-[44px] px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-black'
                    : 'bg-black text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {sys.name}
              </button>
            );
          })}
        </div>

        {/* Days Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1 scrollbar-none">
          {Object.keys(READY_WORKOUT_SYSTEMS[selectedSystem].daysData).map((dKey) => {
            const isActive = selectedSplitDays === dKey;
            return (
              <button
                key={dKey}
                onClick={() => setSelectedSplitDays(dKey)}
                className={`min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-zinc-800 text-white border border-zinc-600'
                    : 'bg-black text-zinc-400 hover:text-white border border-zinc-900'
                }`}
              >
                {dKey}
              </button>
            );
          })}
        </div>

        {/* Split Display */}
        <div className="bg-black rounded-xl p-4 sm:p-5 border border-zinc-800">
          <div className="flex items-start justify-between gap-3 border-b border-zinc-900 pb-3.5 mb-4">
            <div>
              <h3 className="text-base font-bold text-white">
                {READY_WORKOUT_SYSTEMS[selectedSystem].nameArabic} · {selectedSplitDays}
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                {READY_WORKOUT_SYSTEMS[selectedSystem].description}
              </p>
            </div>
            <button
              onClick={() => handleCopyReadySplit(selectedSystem, selectedSplitDays)}
              className="min-h-[38px] px-3 rounded-lg bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              {copiedSplitNotification ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSplitNotification ? 'تم النسخ' : 'نسخ'}</span>
            </button>
          </div>

          <div className="divide-y divide-zinc-900">
            {(READY_WORKOUT_SYSTEMS[selectedSystem].daysData[selectedSplitDays] || []).map((row, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 py-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-num text-xs text-zinc-500 w-5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <strong className="text-sm text-white">{row.day}</strong>
                  <span className="text-xs sm:text-sm text-zinc-400">· {row.focus}</span>
                </div>
                <span className="text-xs text-zinc-300 pr-7 sm:pr-0">{row.target}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Calculators Section (exact IDs preserved for Navbar drawer deep-links) */}
      <section
        id="faq-section-main"
        className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-8 text-right scroll-mt-20"
      >
        <div className="flex items-center gap-2 border-b border-zinc-900 pb-4 mb-6">
          <Calculator className="w-5 h-5 text-zinc-300" />
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            الأسئلة الشائعة والحاسبات السريعة
          </h2>
        </div>

        <div className="space-y-3">
          {/* FAQ 1: Calories / Macros Calculator */}
          <div
            id="faq-calories-tool"
            className="bg-black border border-zinc-800 rounded-xl overflow-hidden scroll-mt-24"
          >
            <button
              onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
              className="w-full min-h-[52px] p-4 flex items-center justify-between gap-3 text-right font-semibold text-sm sm:text-base text-white hover:bg-zinc-950 transition-colors cursor-pointer"
            >
              <span>حاسبة السعرات وتوزيع المغذيات اليومية</span>
              {openFaq === 1 ? (
                <ChevronUp className="w-4 h-4 text-zinc-300 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0" />
              )}
            </button>

            {openFaq === 1 && (
              <div className="p-4 pt-3 border-t border-zinc-900 text-sm text-zinc-400 animate-fadeIn space-y-3">
                <p>أدخل السعرات اليومية المستهدفة لحساب توزيع البروتين والكربوهيدرات والدهون:</p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="number"
                    value={calcCalories}
                    onChange={(e) => setCalcCalories(e.target.value)}
                    placeholder="2500"
                    className="flex-1 min-h-[44px] bg-zinc-950 border border-zinc-800 rounded-lg px-4 text-sm font-mono-num text-white focus:outline-none focus:border-white"
                  />
                  <button
                    onClick={handleCalcMealMacros}
                    className="min-h-[44px] px-6 bg-white hover:bg-zinc-200 text-black font-semibold rounded-lg text-sm transition-colors cursor-pointer"
                  >
                    حساب التوزيع
                  </button>
                </div>

                {mealBreakdown && (
                  <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 grid grid-cols-3 gap-2 text-center mt-2">
                    <div>
                      <span className="block text-[11px] text-zinc-500 mb-1">البروتين (30%)</span>
                      <strong className="font-mono-num text-white text-base">{mealBreakdown.protein}g</strong>
                    </div>
                    <div className="border-x border-zinc-800">
                      <span className="block text-[11px] text-zinc-500 mb-1">الكربوهيدرات (50%)</span>
                      <strong className="font-mono-num text-white text-base">{mealBreakdown.carbs}g</strong>
                    </div>
                    <div>
                      <span className="block text-[11px] text-zinc-500 mb-1">الدهون (20%)</span>
                      <strong className="font-mono-num text-white text-base">{mealBreakdown.fats}g</strong>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* FAQ 2: Water Calculator */}
          <div
            id="faq-water-tool"
            className="bg-black border border-zinc-800 rounded-xl overflow-hidden scroll-mt-24"
          >
            <button
              onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
              className="w-full min-h-[52px] p-4 flex items-center justify-between gap-3 text-right font-semibold text-sm sm:text-base text-white hover:bg-zinc-950 transition-colors cursor-pointer"
            >
              <span>حاسبة الاحتياج اليومي للماء حسب الوزن</span>
              {openFaq === 2 ? (
                <ChevronUp className="w-4 h-4 text-zinc-300 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0" />
              )}
            </button>

            {openFaq === 2 && (
              <div className="p-4 pt-3 border-t border-zinc-900 text-sm text-zinc-400 animate-fadeIn space-y-3">
                <p>أدخل وزنك بالكيلوغرام لحساب الكمية اليومية المناسبة من الماء مع التمرين:</p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="number"
                    value={waterWeight}
                    onChange={(e) => setWaterWeight(e.target.value)}
                    placeholder="75"
                    className="flex-1 min-h-[44px] bg-zinc-950 border border-zinc-800 rounded-lg px-4 text-sm font-mono-num text-white focus:outline-none focus:border-white"
                  />
                  <button
                    onClick={handleCalcWater}
                    className="min-h-[44px] px-6 bg-white hover:bg-zinc-200 text-black font-semibold rounded-lg text-sm transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Droplets className="w-4 h-4" />
                    <span>حساب الماء</span>
                  </button>
                </div>

                {waterResult && (
                  <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 text-center mt-2">
                    <span className="text-[11px] text-zinc-500 block mb-1">الكمية اليومية الموصى بها</span>
                    <strong className="font-mono-num text-white text-lg font-bold">{waterResult}</strong>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* FAQ 3: 1RM Calculator */}
          <div className="bg-black border border-zinc-800 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
              className="w-full min-h-[52px] p-4 flex items-center justify-between gap-3 text-right font-semibold text-sm sm:text-base text-white hover:bg-zinc-950 transition-colors cursor-pointer"
            >
              <span>حاسبة أقصى وزن تقديري لتكرار واحد (1RM)</span>
              {openFaq === 3 ? (
                <ChevronUp className="w-4 h-4 text-zinc-300 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0" />
              )}
            </button>

            {openFaq === 3 && (
              <div className="p-4 pt-3 border-t border-zinc-900 text-sm text-zinc-400 animate-fadeIn space-y-3">
                <p>أدخل الوزن المرفوع وعدد التكرارات الصحيحة لحساب التقدير وفق معادلة إيبلي:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="number"
                    value={oneRmWeight}
                    onChange={(e) => setOneRmWeight(e.target.value)}
                    placeholder="الوزن (كغ)"
                    className="min-h-[44px] bg-zinc-950 border border-zinc-800 rounded-lg px-4 text-sm font-mono-num text-white focus:outline-none focus:border-white"
                  />
                  <input
                    type="number"
                    value={oneRmReps}
                    onChange={(e) => setOneRmReps(e.target.value)}
                    placeholder="التكرارات (مثال: 8)"
                    max="15"
                    className="min-h-[44px] bg-zinc-950 border border-zinc-800 rounded-lg px-4 text-sm font-mono-num text-white focus:outline-none focus:border-white"
                  />
                </div>
                <button
                  onClick={handleCalcOneRm}
                  className="w-full min-h-[44px] bg-white hover:bg-zinc-200 text-black font-semibold rounded-lg text-sm transition-colors cursor-pointer"
                >
                  حساب 1RM
                </button>

                {oneRmResult !== null && (
                  <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 text-center mt-2">
                    <span className="text-[11px] text-zinc-500 block mb-1">التقدير الأقصى لتكرار واحد</span>
                    <strong className="font-mono-num text-white text-xl font-bold">{oneRmResult} كغ</strong>
                    <span className="text-[11px] text-zinc-500 block mt-1">
                      مرجع لتحديد نسب الأحمال في الجولات (70% – 85%).
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
