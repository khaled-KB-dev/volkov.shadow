import React, { useState, useEffect } from 'react';
import { Sparkles, Dumbbell, Utensils, Copy, Share2, Check, RefreshCw, AlertTriangle, ChevronDown, ChevronUp, Droplets, Calculator, Target, Zap, Shield, Flame, Activity } from 'lucide-react';
import { READY_WORKOUT_SYSTEMS } from '../data/workoutSplitsData';

interface SmartPlannerProps {
  onNavigateToExercises?: () => void;
  initialFocusSection?: 'calories' | 'water' | 'faq' | null;
}

export const SmartPlanner: React.FC<SmartPlannerProps> = ({ onNavigateToExercises, initialFocusSection = null }) => {
  // Input fields state
  const [age, setAge] = useState<string>('24');
  const [weight, setWeight] = useState<string>('75');
  const [height, setHeight] = useState<string>('178');
  const [experience, setExperience] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [goal, setGoal] = useState<'cutting' | 'bulking' | 'strength'>('cutting');
  const [days, setDays] = useState<number>(4);

  // Status & output state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedPlan, setGeneratedPlan] = useState<any | null>(null);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  // Ready systems state
  const [selectedSystem, setSelectedSystem] = useState<'ppl' | 'arnold' | 'upper'>('ppl');
  const [selectedSplitDays, setSelectedSplitDays] = useState<string>('4 أيام');
  const [copiedSplitNotification, setCopiedSplitNotification] = useState<boolean>(false);

  // Interactive Tools state (Meal Calorie calc & Water calc & 1RM)
  const [calcCalories, setCalcCalories] = useState<string>('2500');
  const [mealBreakdown, setMealBreakdown] = useState<{ protein: number; carbs: number; fats: number } | null>(null);

  const [waterWeight, setWaterWeight] = useState<string>('75');
  const [waterResult, setWaterResult] = useState<string | null>(null);

  const [oneRmWeight, setOneRmWeight] = useState<string>('80');
  const [oneRmReps, setOneRmReps] = useState<string>('8');
  const [oneRmResult, setOneRmResult] = useState<number | null>(null);

  // FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Auto-focus and open FAQ tools when initialFocusSection is supplied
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

  // Load from localStorage if present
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
    if (savedExp) setExperience(savedExp as any);
    if (savedGoal) setGoal(savedGoal as any);
    if (savedDays) setDays(parseInt(savedDays));
  }, []);

  const handleGeneratePlan = (e: React.FormEvent) => {
    e.preventDefault();
    const a = parseFloat(age);
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!a || !w || !h || a <= 0 || w <= 0 || h <= 0) {
      alert('يرجى ملء كافة الحقول الأساسية (العمر، الوزن، الطول) بشكل صحيح.');
      return;
    }

    // Save to localStorage
    localStorage.setItem('vs_age', age);
    localStorage.setItem('vs_weight', weight);
    localStorage.setItem('vs_height', height);
    localStorage.setItem('vs_exp', experience);
    localStorage.setItem('vs_goal', goal);
    localStorage.setItem('vs_days', days.toString());

    setIsGenerating(true);

    setTimeout(() => {
      // 1. Calculate BMR (Mifflin-St Jeor)
      const bmr = Math.round(10 * w + 6.25 * h - 5 * a + 5);
      
      // 2. Activity multiplier based on days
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
        goalLabel = 'تنشيف (حرق دهون ونحت عضلات)';
        stepsGoal = '12,000 - 15,000 خطوة يومياً';
        cardioProtocol = '15 إلى 25 دقيقة مشي على سرعة متوسطة مائلة بعد التمرين مباشرة 3-4 مرات أسبوعياً.';
      } else if (goal === 'bulking') {
        targetCalories += 400;
        goalLabel = 'ضخامة عضلية صافية (Lean Bulk)';
        stepsGoal = '8,000 - 10,000 خطوة يومياً';
        cardioProtocol = '10 إلى 15 دقيقة مشي خفيف مرتين أسبوعياً فقط للمحافظة على صحة القلب وحساسية الإنسولين.';
      } else {
        targetCalories += 200;
        goalLabel = 'زيادة القوة البدنية والأداء (Strength)';
        stepsGoal = '10,000 خطوة يومياً';
        cardioProtocol = 'تمارين إحماء ديناميكية وإطالات حركية للمفاصل دون استنزاف مخازن الجليكوجين.';
      }

      // Macros calculation
      const proteinGrams = Math.round(w * 2.2);
      const fatGrams = Math.round((targetCalories * 0.22) / 9);
      const carbsGrams = Math.round((targetCalories - (proteinGrams * 4 + fatGrams * 9)) / 4);
      const waterLiters = +(w * 0.038).toFixed(1);

      const expLabel = experience === 'beginner' ? 'مبتدئ' : experience === 'intermediate' ? 'متوسط' : 'محترف';

      // Build structured workout schedule
      let workoutSchedule: { day: string; title: string; exercises: string; notes: string }[] = [];

      if (experience === 'beginner') {
        if (days === 3) {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'كامل الجسم (Full Body A)', exercises: 'ضغط الصدر بالبار + سحب عالي للظهر + سكوات + سمانة', notes: '3 جولات × 10-12 تكرار مع التركيز على التكنيك' },
            { day: 'اليوم الثاني', title: 'راحة واستشفاء', exercises: 'مشي خفيف 6,000 خطوة + شرب ماء', notes: 'يوم راحة ضروري لنمو الألياف' },
            { day: 'اليوم الثالث', title: 'كامل الجسم (Full Body B)', exercises: 'ضغط صدر علوي بالدمبل + سحب أرضي كابل + دفع الأرجل (Leg Press) + بلانك', notes: '3 جولات × 10-12 تكرار' },
            { day: 'اليوم الرابع', title: 'راحة واستشفاء', exercises: 'إطالات خفيفة', notes: 'استشفاء عضلي' },
            { day: 'اليوم الخامس', title: 'كامل الجسم (Full Body C)', exercises: 'ضغط أكتاف دمبل + بايسبس بالبار + تراسبس كابل + مرجحة خلفي', notes: '3 جولات × 12 تكرار' },
            { day: 'اليوم السادس والسابع', title: 'راحة تامة', exercises: 'نوم عميق وتغذية متوازنة', notes: 'تجهيز الجسم للأسبوع القادم' }
          ];
        } else {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'الجزء العلوي (Upper Body)', exercises: 'ضغط الصدر بالبار + سحب عالي للظهر + ضغط أكتاف + بايسبس وترايسبس', notes: '3 جولات × 10-12 تكرار' },
            { day: 'اليوم الثاني', title: 'الجزء السفلي (Lower Body)', exercises: 'سكوات بالبار + ليج بريس + مرجحة فخذ خلفي + سمانة + بطن', notes: '3-4 جولات × 10-12 تكرار' },
            { day: 'اليوم الثالث', title: 'راحة نشطة', exercises: 'مشي وإطالات', notes: 'استشفاء' },
            { day: 'اليوم الرابع', title: 'الجزء العلوي (Upper Focus)', exercises: 'ضغط صدر علوي دمبل + سحب أرضي كابل + رفرفة جانبي + ذراعين', notes: '3 جولات × 12 تكرار' },
            { day: 'اليوم الخامس', title: 'الجزء السفلي والبطن (Lower & Core)', exercises: 'طعن الأمام (Lunges) + ديدليفت خفيف + رفع الأرجل معلقاً', notes: '3 جولات × 12 تكرار' },
            { day: 'اليوم السادس والسابع', title: 'راحة تامة', exercises: 'استشفاء كامل', notes: 'تغذية ونوم 8 ساعات' }
          ];
        }
      } else if (experience === 'intermediate') {
        if (days === 3) {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'عضلات الدفع (Push)', exercises: 'ضغط صدر بار مستوي + ضغط علوي دمبل + رفرفة جانبي + تراسبس جمجمة', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الثاني', title: 'عضلات السحب (Pull)', exercises: 'ديدليفت أساسي + سحب عالي للظهر + سحب بار منحني + بايسبس بالبار', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الثالث', title: 'عضلات الأرجل والبطن (Legs & Abs)', exercises: 'سكوات بالبار + ليج بريس + مرجحة فخذ خلفي + سمانة + رفع الأرجل معلقاً', notes: '4 جولات × 10-12 تكرار' }
          ];
        } else if (days === 4) {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'الجزء العلوي (Upper Power)', exercises: 'ضغط الصدر بالبار (أفقي) + سحب بار منحني + ضغط أكتاف + تراسبس كابل', notes: '4 جولات × 6-8 تكرارات (تركيز القوة)' },
            { day: 'اليوم الثاني', title: 'الجزء السفلي (Lower Power)', exercises: 'سكوات بالبار + ديدليفت روماني + سمانة واقفاً + بلانك', notes: '4 جولات × 6-8 تكرارات' },
            { day: 'اليوم الثالث', title: 'راحة واستشفاء', exercises: 'كارديو خفيف ومشي 10,000 خطوة', notes: 'إعادة شحن الطاقة' },
            { day: 'اليوم الرابع', title: 'الجزء العلوي (Upper Hypertrophy)', exercises: 'ضغط صدر علوي دمبل + سحب عالي كابل + رفرفة جانبي وخلفي + سوبر سيت ذراعين', notes: '3-4 جولات × 10-12 تكرار (ضخ دم)' },
            { day: 'اليوم الخامس', title: 'الجزء السفلي (Lower Hypertrophy)', exercises: 'ليج بريس + طعن الأمام بالدمبل + مرجحة فخذ خلفي + رفع الأرجل معلقاً', notes: '3-4 جولات × 12-15 تكرار' }
          ];
        } else if (days === 5) {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'الدفع الأول (Push A)', exercises: 'ضغط الصدر بالبار + ضغط علوي دمبل + رفرفة جانبي + تراسبس جمجمة', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الثاني', title: 'السحب الأول (Pull A)', exercises: 'سحب عالي للظهر + سحب أرضي كابل + سحب دمبل مفرد + بايسبس بالبار', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الثالث', title: 'الأرجل والبطن (Legs)', exercises: 'سكوات بالبار + ليج بريس + مرجحة فخذ خلفي + سمانة + بطن', notes: '4 جولات × 10-12 تكرار' },
            { day: 'اليوم الرابع', title: 'دفع الصدر والكتف المكثف (Push B)', exercises: 'تجميع دمبل (Fly) + المتوازي للصدر + ضغط أكتاف + تراسبس كابل', notes: '3-4 جولات × 10-12 تكرار' },
            { day: 'اليوم الخامس', title: 'سحب الظهر والذراعين المكثف (Pull B)', exercises: 'ديدليفت أساسي + سحب بار منحني + بايسبس هامر + بايسبس سكوت', notes: '4 جولات × 8-10 تكرارات' }
          ];
        } else {
          workoutSchedule = [
            { day: 'اليوم الأول', title: 'دفع ثقيل (Push A)', exercises: 'ضغط الصدر بالبار + ضغط علوي دمبل + رفرفة جانبي + تراسبس جمجمة', notes: '4 جولات × 6-8 تكرارات' },
            { day: 'اليوم الثاني', title: 'سحب ثقيل (Pull A)', exercises: 'ديدليفت أساسي + سحب عالي للظهر + سحب بار منحني + بايسبس بار', notes: '4 جولات × 6-8 تكرارات' },
            { day: 'اليوم الثالث', title: 'أرجل تركيز أمامي (Legs A)', exercises: 'سكوات بالبار + ليج بريس + طعن الأمام + سمانة', notes: '4 جولات × 8-10 تكرارات' },
            { day: 'اليوم الرابع', title: 'دفع عزل وضخ (Push B)', exercises: 'ضغط صدر دمبل مستوي + فتح الصدر (Fly) + ضغط أكتاف + تراسبس كابل', notes: '3-4 جولات × 10-12 تكرار' },
            { day: 'اليوم الخامس', title: 'سحب عزل وضخ (Pull B)', exercises: 'سحب عالي كابل + سحب دمبل مفرد + بايسبس كابل + بايسبس هامر', notes: '3-4 جولات × 10-12 تكرار' },
            { day: 'اليوم السادس', title: 'أرجل تركيز خلفي وبطن (Legs B)', exercises: 'ديدليفت روماني + مرجحة فخذ خلفي + رفع الأرجل معلقاً + دراجة بطن', notes: '4 جولات × 10-12 تكرار' }
          ];
        }
      } else {
        // Advanced
        workoutSchedule = [
          { day: 'اليوم الأول', title: 'الصدر والترابيس (Chest Power)', exercises: 'ضغط الصدر بالبار (أوزان قياسية) + ضغط علوي دمبل + المتوازي للصدر + فتح صدر', notes: '5 جولات هرمية مع دروب سيت أخير' },
          { day: 'اليوم الثاني', title: 'الظهر والقطنية (Back & Lats)', exercises: 'ديدليفت أولمبي + سحب عالي للظهر + سحب بار منحني ثقيل + سحب أرضي', notes: '5 جولات بأقصى تحكم عصبي' },
          { day: 'اليوم الثالث', title: 'الأرجل الشاملة (Legs Annihilation)', exercises: 'سكوات بالبار عميق + ليج بريس ثقيل + مرجحة خلفي + سمانة واقفاً', notes: '5 جولات × 8-12 تكرار' },
          { day: 'اليوم الرابع', title: 'الأكتاف ثلاثية الأبعاد (3D Shoulders)', exercises: 'ضغط أكتاف دمبل ثقيل + رفرفة جانبي كابل + رفرفة خلفي + سحب بار عمودي', notes: '4 جولات سوبر سيت' },
          { day: 'اليوم الخامس', title: 'الذراعين العملاقة والبطن (Arms & Core)', exercises: 'بايسبس بار + تراسبس جمجمة + بايسبس هامر + تراسبس كابل + رفع الأرجل معلقاً', notes: 'سوبر سيت متواصل لضخ دم أقصى' },
          { day: 'اليوم السادس', title: 'نقاط الضعف والكارديو (Weak Points & Cardio)', exercises: 'الصدر العلوي + عرض المجنص + 25 دقيقة كارديو عالي الكفاءة', notes: 'صقل التفاصيل والتعريف' }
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
        workoutSchedule
      });

      setIsGenerating(false);
      
      // Scroll smoothly to results
      setTimeout(() => {
        const resEl = document.getElementById('planner-results');
        if (resEl) resEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 800);
  };

  const handleCopyPlan = () => {
    if (!generatedPlan) return;
    let text = `====================================\n`;
    text += `🔥 برنامج فولكوف تيم التدريبي والغذائي المخصص 🔥\n`;
    text += `المدرب: @volkov.shadow (Natural Athlete)\n`;
    text += `====================================\n\n`;
    text += `[1] البيانات والمؤشرات الحيوية:\n`;
    text += `• الهدف: ${generatedPlan.goalLabel}\n`;
    text += `• المستوى: ${generatedPlan.expLabel}\n`;
    text += `• أيام التمرين: ${generatedPlan.days} أيام أسبوعياً\n`;
    text += `• السعرات المستهدفة: ${generatedPlan.targetCalories} سعرة حرارية/يوم\n`;
    text += `• البروتين اليومي: ${generatedPlan.proteinGrams} غرام\n`;
    text += `• الكربوهيدرات: ~${generatedPlan.carbsGrams} غرام\n`;
    text += `• الدهون الصحية: ~${generatedPlan.fatGrams} غرام\n`;
    text += `• احتياج الماء: ${generatedPlan.waterLiters} لتر يومياً\n`;
    text += `• هدف النشاط: ${generatedPlan.stepsGoal}\n\n`;
    text += `[2] جدول التمارين الأسبوعي المخصص:\n`;
    generatedPlan.workoutSchedule.forEach((item: any) => {
      text += `📅 ${item.day} (${item.title}):\n   - التمارين: ${item.exercises}\n   - الملاحظات: ${item.notes}\n\n`;
    });
    text += `[3] بروتوكول الكارديو والإحماء:\n`;
    text += `• ${generatedPlan.cardioProtocol}\n\n`;
    text += `تذكر: الانضباط والتكنيك الصحيح هما أساس القوة! 💪\n`;

    navigator.clipboard.writeText(text).then(() => {
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 3000);
    });
  };

  const handleWhatsAppShare = () => {
    if (!generatedPlan) return;
    const shareText = encodeURIComponent(
      `مرحباً كابتن فولكوف! هذا برنامجي الرياضي والغذائي من منصة Volkov Shadow:\n` +
      `• الهدف: ${generatedPlan.goalLabel}\n` +
      `• المستوى: ${generatedPlan.expLabel} (${generatedPlan.days} أيام)\n` +
      `• السعرات: ${generatedPlan.targetCalories} سعرة | البروتين: ${generatedPlan.proteinGrams} غرام\n` +
      `• الماء: ${generatedPlan.waterLiters} لتر | الخطوات: ${generatedPlan.stepsGoal}`
    );
    window.open(`https://api.whatsapp.com/send?text=${shareText}`, '_blank');
  };

  const handleCalcMealMacros = () => {
    const cal = parseFloat(calcCalories);
    if (!cal || cal <= 0) return;
    const protein = Math.round((cal * 0.30) / 4);
    const carbs = Math.round((cal * 0.50) / 4);
    const fats = Math.round((cal * 0.20) / 9);
    setMealBreakdown({ protein, carbs, fats });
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
    // Epley Formula: 1RM = Weight * (1 + Reps/30)
    const rm = Math.round(w * (1 + r / 30));
    setOneRmResult(rm);
  };

  const handleCopyReadySplit = (sysKey: 'ppl' | 'arnold' | 'upper', daysKey: string) => {
    const sys = READY_WORKOUT_SYSTEMS[sysKey];
    let text = `جدول تمارين جاهز: ${sys.nameArabic} (${daysKey})\n\n`;
    sys.daysData[daysKey].forEach((d) => {
      text += `📅 ${d.day} (${d.focus}):\n   - المجموعات: ${d.target}\n`;
      if (d.recommendedExercises) {
        text += `   - أهم التمارين: ${d.recommendedExercises.join(' • ')}\n`;
      }
      text += `\n`;
    });
    navigator.clipboard.writeText(text).then(() => {
      setCopiedSplitNotification(true);
      setTimeout(() => setCopiedSplitNotification(false), 2500);
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-extrabold text-xs md:text-sm mb-4">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>المولد الرياضي الذكي الدقيق</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase font-heading mb-3">
          توليد الخطة المخصصة الذكية
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          أدخل قياساتك بدقة ليقوم النظام بحساب احتياج السعرات، البروتين، توزيع الماكروز، وجدول التمارين المخصص لمستواك وأيامك.
        </p>
      </div>

      {/* Input Form Card */}
      <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80 mb-12 text-right">
        <form onSubmit={handleGeneratePlan}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            
            {/* Age */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                العمر (سنوات)
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="مثال: 24"
                min="12"
                max="90"
                required
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-base focus:outline-none transition-colors"
              />
            </div>

            {/* Weight */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                الوزن (كيلوغرام)
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="مثال: 75"
                min="30"
                max="250"
                required
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-base focus:outline-none transition-colors"
              />
            </div>

            {/* Height */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                الطول (سنتيمتر)
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="مثال: 178"
                min="100"
                max="230"
                required
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-base focus:outline-none transition-colors"
              />
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                المستوى التدريبي
              </label>
              <select
                value={experience}
                onChange={(e: any) => setExperience(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-base focus:outline-none transition-colors cursor-pointer"
              >
                <option value="beginner">مبتدئ (أقل من 6 أشهر)</option>
                <option value="intermediate">متوسط (6 أشهر - سنتين)</option>
                <option value="advanced">محترف ومتقدم (أكثر من سنتين)</option>
              </select>
            </div>

            {/* Primary Goal */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                الهدف الأساسي
              </label>
              <select
                value={goal}
                onChange={(e: any) => setGoal(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-base focus:outline-none transition-colors cursor-pointer"
              >
                <option value="cutting">🔥 تنشيف وحرق دهون (نحت العضلات)</option>
                <option value="bulking">⚡ ضخامة عضلية صافية (Lean Bulk)</option>
                <option value="strength">💪 زيادة القوة والأداء البدني (Strength)</option>
              </select>
            </div>

            {/* Workout Days */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                أيام التمرين أسبوعياً
              </label>
              <select
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-base focus:outline-none transition-colors cursor-pointer"
              >
                <option value={3}>3 أيام أسبوعياً (مثالي للمبتدئين والمشغولين)</option>
                <option value={4}>4 أيام أسبوعياً (Upper / Lower متوازن)</option>
                <option value={5}>5 أيام أسبوعياً (PPL مكثف)</option>
                <option value={6}>6 أيام أسبوعياً (جدول احترافي كامل)</option>
              </select>
            </div>

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isGenerating}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-lg shadow-xl shadow-cyan-500/25 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>جاري بناء وهندسة الجدول التدريبي والغذائي...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 fill-black" />
                <span>توليد البرنامج الدقيق الشامل الآن</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Generated Plan Results Section */}
      {generatedPlan && (
        <div id="planner-results" className="bg-slate-900/95 backdrop-blur-md border-2 border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-500/10 mb-16 text-right animate-fadeIn">
          
          {/* Header row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-xs mb-2">
                <Check className="w-3.5 h-3.5" />
                تم الحساب بنجاح وفق المعايير العالمية
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-heading">
                برنامجك المخصص: {generatedPlan.goalLabel}
              </h2>
            </div>

            {/* Quick Action Share Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleCopyPlan}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm border border-slate-700 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                {copiedNotification ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">تم النسخ للملاحظات!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-cyan-400" />
                    <span>نسخ الجدول لملاحظاتك</span>
                  </>
                )}
              </button>

              <button
                onClick={handleWhatsAppShare}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-emerald-600/30 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>واتساب</span>
              </button>
            </div>
          </div>

          {/* Vital Stats Dashboard Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <span className="block text-[11px] font-bold text-slate-400 mb-1">السعرات المستهدفة</span>
              <span className="text-xl font-black text-amber-400">{generatedPlan.targetCalories}</span>
              <span className="block text-[10px] text-slate-500">سعرة حرارية/يوم</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <span className="block text-[11px] font-bold text-slate-400 mb-1">البروتين اليومي</span>
              <span className="text-xl font-black text-emerald-400">{generatedPlan.proteinGrams}g</span>
              <span className="block text-[10px] text-slate-500">للبناء والترميم</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <span className="block text-[11px] font-bold text-slate-400 mb-1">الكربوهيدرات</span>
              <span className="text-xl font-black text-cyan-400">{generatedPlan.carbsGrams}g</span>
              <span className="block text-[10px] text-slate-500">طاقة التمارين</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <span className="block text-[11px] font-bold text-slate-400 mb-1">الدهون الصحية</span>
              <span className="text-xl font-black text-purple-400">{generatedPlan.fatGrams}g</span>
              <span className="block text-[10px] text-slate-500">للهرمونات والصحة</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <span className="block text-[11px] font-bold text-slate-400 mb-1">احتياج الماء</span>
              <span className="text-xl font-black text-sky-400">{generatedPlan.waterLiters}L</span>
              <span className="block text-[10px] text-slate-500">مع التمرين</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <span className="block text-[11px] font-bold text-slate-400 mb-1">هدف الخطوات</span>
              <span className="text-base font-black text-rose-400">{generatedPlan.stepsGoal.split(' ')[0]}</span>
              <span className="block text-[10px] text-slate-500">نشاط يومي (NEAT)</span>
            </div>
          </div>

          {/* Warmup Safety Alert */}
          <div className="bg-amber-500/10 border-r-4 border-amber-400 p-4 rounded-xl mb-8 flex items-start gap-3 border border-amber-500/20">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-200 leading-relaxed">
              <strong className="text-amber-400">تنبيه أمان أساسي من الكابتن فولكوف:</strong> احرص دائماً قبل بدء الجولات الثقيلة على أداء 5-8 دقائق إحماء ديناميكي للمفاصل (الكتف، الحوض، الركبة) وجولتين إحماء بالوزن الفارغ لتجنب أي تمزق أو إصابة مفاجئة.
            </div>
          </div>

          {/* Structured Workout Plan Cards */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-cyan-400" />
                <span>الجدول التدريبي الأسبوعي المخصص ({generatedPlan.days} أيام)</span>
              </h3>
              {onNavigateToExercises && (
                <button
                  onClick={onNavigateToExercises}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-bold underline cursor-pointer"
                >
                  مشاهدة صور الحركات في مكتبة GIF
                </button>
              )}
            </div>

            <div className="space-y-3">
              {generatedPlan.workoutSchedule.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-4 sm:p-5 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-2.5 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 font-black text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <strong className="text-base text-white">{item.day}:</strong>
                      <span className="text-sm font-bold text-cyan-400">{item.title}</span>
                    </div>
                    <span className="text-xs text-slate-400 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 self-start sm:self-auto">
                      {item.notes}
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    <strong className="text-emerald-400">التمارين الموصى بها:</strong> {item.exercises}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cardio & Recovery Protocol */}
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 mb-8">
            <h4 className="text-base font-bold text-cyan-400 mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>بروتوكول الكارديو والنشاط المصاحب:</span>
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {generatedPlan.cardioProtocol} مع الالتزام بـ <strong>{generatedPlan.stepsGoal}</strong> لتسريع حرق الدهون وحماية عضلة القلب.
            </p>
          </div>

          {/* Bottom Call to Action within results */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={handleCopyPlan}
              className="w-full sm:flex-1 py-3.5 px-5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <Copy className="w-4 h-4 fill-black" />
              <span>نسخ البرنامج بالكامل لملاحظات الهاتف</span>
            </button>
            <button
              onClick={() => {
                setGeneratedPlan(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto py-3.5 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 cursor-pointer"
            >
              تعديل المدخلات
            </button>
          </div>

        </div>
      )}

      {/* Ready Workout Splits Browser */}
      <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80 mb-16 text-right">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
              البرامج التدريبية الجاهزة (مخصص للمبتدئين والمحترفين)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              جداول مبسطة ومقسمة حسب أسماء العضلات المستهدفة والمجموعات الحركية
            </p>
          </div>
          <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20 hidden sm:inline">
            3 إلى 6 أيام
          </span>
        </div>

        {/* System Selector Tabs */}
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          {(['ppl', 'arnold', 'upper'] as const).map((sysKey) => {
            const sys = READY_WORKOUT_SYSTEMS[sysKey];
            const isActive = selectedSystem === sysKey;
            return (
              <button
                key={sysKey}
                onClick={() => setSelectedSystem(sysKey)}
                className={`py-3 px-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer text-center ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/30 border border-emerald-400'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {sys.name}
              </button>
            );
          })}
        </div>

        {/* Days Filter Pills */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {Object.keys(READY_WORKOUT_SYSTEMS[selectedSystem].daysData).map((dKey) => {
            const isActive = selectedSplitDays === dKey;
            return (
              <button
                key={dKey}
                onClick={() => setSelectedSplitDays(dKey)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30 font-black'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {dKey}
              </button>
            );
          })}
        </div>

        {/* Selected System & Days Display Card */}
        <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 mb-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                {READY_WORKOUT_SYSTEMS[selectedSystem].nameArabic} — جدول ({selectedSplitDays})
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                {READY_WORKOUT_SYSTEMS[selectedSystem].description}
              </p>
            </div>
            <button
              onClick={() => handleCopyReadySplit(selectedSystem, selectedSplitDays)}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5 text-cyan-400" />
              <span>نسخ</span>
            </button>
          </div>

          {copiedSplitNotification && (
            <div className="mb-3 p-2 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold text-center border border-emerald-500/30 animate-fadeIn">
              ✅ تم نسخ جدول ({selectedSplitDays}) بنجاح!
            </div>
          )}

          <div className="space-y-2.5">
            {READY_WORKOUT_SYSTEMS[selectedSystem].daysData[selectedSplitDays]?.map((row, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-slate-900/90 border border-slate-800"
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-black flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <strong className="text-sm text-white">{row.day}:</strong>
                  <span className="text-sm font-bold text-cyan-400">{row.focus}</span>
                </div>
                <div className="text-xs text-slate-300 text-right sm:text-left">
                  {row.target}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Interactive FAQ & Utility Tools Card */}
      <div id="faq-section-main" className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80 text-right">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-4 mb-6">
          <Calculator className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
            الأسئلة الشائعة والأدوات الذكية المساعدة
          </h2>
        </div>

        <div className="space-y-4">
          
          {/* FAQ 1: Macro Split Calculator */}
          <div id="faq-calories-tool" className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden scroll-mt-24">
            <button
              onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
              className="w-full p-4 flex items-center justify-between text-right font-bold text-sm sm:text-base text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              <span>كيف أستطيع إكمال سعراتي وتأمين المغذيات؟ (حاسبة الماكروز الذكية)</span>
              {openFaq === 1 ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </button>

            {openFaq === 1 && (
              <div className="p-4 pt-0 border-t border-slate-900 text-sm text-slate-300 animate-fadeIn space-y-3">
                <p>أدخل سعراتك اليومية المستهدفة لنحسب لك التوزيع المثالي للبروتين والكربوهيدرات والدهون الصحية:</p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="number"
                    value={calcCalories}
                    onChange={(e) => setCalcCalories(e.target.value)}
                    placeholder="مثال: 2500"
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    onClick={handleCalcMealMacros}
                    className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    احسب التوزيع
                  </button>
                </div>

                {mealBreakdown && (
                  <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 grid grid-cols-3 gap-2 text-center mt-2">
                    <div>
                      <span className="block text-xs text-slate-400">البروتين (30%)</span>
                      <strong className="text-emerald-400 text-base">~{mealBreakdown.protein}g</strong>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-400">الكارب (50%)</span>
                      <strong className="text-cyan-400 text-base">~{mealBreakdown.carbs}g</strong>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-400">الدهون (20%)</span>
                      <strong className="text-amber-400 text-base">~{mealBreakdown.fats}g</strong>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* FAQ 2: Water Calculator */}
          <div id="faq-water-tool" className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden scroll-mt-24">
            <button
              onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
              className="w-full p-4 flex items-center justify-between text-right font-bold text-sm sm:text-base text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              <span>كم كمية الماء التي يحتاجها جسمي يومياً مع التمرين؟ (حاسبة الترطيب)</span>
              {openFaq === 2 ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </button>

            {openFaq === 2 && (
              <div className="p-4 pt-0 border-t border-slate-900 text-sm text-slate-300 animate-fadeIn space-y-3">
                <p>أدخل وزنك لمعرفة كمية الماء اليومية التي تقيك من الجفاف والتشنج العضلي:</p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="number"
                    value={waterWeight}
                    onChange={(e) => setWaterWeight(e.target.value)}
                    placeholder="مثال: 75"
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    onClick={handleCalcWater}
                    className="px-6 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black rounded-xl text-sm transition-colors cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Droplets className="w-4 h-4" />
                    <span>احسب الماء</span>
                  </button>
                </div>

                {waterResult && (
                  <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-center mt-2">
                    <span className="text-xs text-slate-400 block">الكمية اليومية الموصى بها مع التمرين:</span>
                    <strong className="text-sky-400 text-lg font-black">{waterResult}</strong>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* FAQ 3: 1RM Strength Estimator */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
            <button
              onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
              className="w-full p-4 flex items-center justify-between text-right font-bold text-sm sm:text-base text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              <span>كيف أحسب أقصى وزن لتكرار واحد (1-Rep Max) بدون مخاطرة؟</span>
              {openFaq === 3 ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </button>

            {openFaq === 3 && (
              <div className="p-4 pt-0 border-t border-slate-900 text-sm text-slate-300 animate-fadeIn space-y-3">
                <p>أدخل الوزن الذي رفعته وعدد التكرارات التي أنجزتها بدقة (وفق معادلة إيبلي العلمية):</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="number"
                    value={oneRmWeight}
                    onChange={(e) => setOneRmWeight(e.target.value)}
                    placeholder="الوزن المرفوع (كغ)"
                    className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                  <input
                    type="number"
                    value={oneRmReps}
                    onChange={(e) => setOneRmReps(e.target.value)}
                    placeholder="عدد التكرارات (مثال: 8)"
                    max="15"
                    className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <button
                  onClick={handleCalcOneRm}
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-sm transition-colors cursor-pointer"
                >
                  احسب أقصى وزن تقديري (1RM)
                </button>

                {oneRmResult && (
                  <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-center mt-2">
                    <span className="text-xs text-slate-400 block">أقصى وزن لتكرار واحد تقديري (1RM):</span>
                    <strong className="text-amber-400 text-xl font-black">{oneRmResult} كغ</strong>
                    <span className="text-[10px] text-slate-500 block">يساعدك في حساب نسب الجولات (75% أو 85%)</span>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};
