import React, { useState, useMemo } from 'react';
import { Utensils, Flame, Zap, Search, Copy, Check, Share2, Sparkles, Filter, ChevronDown, ChevronUp, AlertCircle, Award } from 'lucide-react';
import { NUTRITION_DATABASE, NutritionPlan } from '../data/nutritionData';

export const NutritionExplorer: React.FC = () => {
  const [activeGoal, setActiveGoal] = useState<'cutting' | 'bulking'>('cutting');
  const [activeBudget, setActiveBudget] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMealCount, setSelectedMealCount] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Filtered list
  const filteredPlans = useMemo(() => {
    const list = NUTRITION_DATABASE[activeGoal];
    return list.filter((plan) => {
      const matchBudget = activeBudget === 'all' || plan.budget === activeBudget;
      const matchMealCount = selectedMealCount === 'all' || plan.mealsCount.includes(selectedMealCount);
      const matchSearch =
        searchQuery.trim() === '' ||
        plan.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plan.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plan.meals.some((m) => m.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchBudget && matchMealCount && matchSearch;
    });
  }, [activeGoal, activeBudget, selectedMealCount, searchQuery]);

  const handleCopySinglePlan = (plan: NutritionPlan) => {
    let text = `====================================\n`;
    text += `🥗 ${plan.title} (${plan.budgetLabel})\n`;
    text += `الهدف: ${plan.goal === 'cutting' ? 'تنشيف وحرق دهون' : 'ضخامة عضلية'}\n`;
    text += `عدد الوجبات: ${plan.mealsCount}\n`;
    if (plan.targetCaloriesApprox) text += `السعرات التقريبية: ${plan.targetCaloriesApprox}\n`;
    if (plan.proteinApprox) text += `البروتين اليومي: ${plan.proteinApprox}\n`;
    text += `====================================\n\n`;
    text += `الوصف: ${plan.desc}\n\n`;
    text += `[قائمة الوجبات]:\n`;
    plan.meals.forEach((m) => {
      text += `• ${m}\n`;
    });
    if (plan.tips) text += `\n💡 نصيحة فولكوف: ${plan.tips}\n`;
    text += `\nمنصة Volkov Shadow للياقة والتغذية 💪`;

    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(plan.id);
      setTimeout(() => setCopiedId(null), 3000);
    });
  };

  const handleSharePlan = async (plan: NutritionPlan) => {
    let text = `🥗 ${plan.title} (${plan.budgetLabel})\n`;
    text += `الهدف: ${plan.goal === 'cutting' ? 'تنشيف وحرق دهون' : 'ضخامة عضلية'}\n`;
    text += `عدد الوجبات: ${plan.mealsCount}\n`;
    if (plan.targetCaloriesApprox) text += `السعرات التقريبية: ${plan.targetCaloriesApprox}\n`;
    if (plan.proteinApprox) text += `البروتين اليومي: ${plan.proteinApprox}\n\n`;
    text += `الوجبات:\n`;
    plan.meals.forEach((m, idx) => {
      text += `${idx + 1}. ${m}\n`;
    });
    text += `\nمنصة Volkov Shadow Fitness 💪`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: plan.title,
          text: text,
        });
        return;
      } catch (err) {
        // user cancelled or share unsupported, fallback to clipboard
      }
    }

    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(plan.id);
      setTimeout(() => setCopiedId(null), 3000);
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-extrabold text-xs md:text-sm mb-4">
          <Utensils className="w-4 h-4 text-cyan-400" />
          <span>الموسوعة الشاملة لأكثر من 31 نظاماً غذائياً مجانياً</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase font-heading mb-3">
          الأنظمة الغذائية الاحترافية
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          اختر بين أنظمة التنشيف المخصصة لحرق الدهون أو أنظمة الضخامة العضلية، مع فلترة دقيقة حسب الميزانية الاقتصادية المناسبة لك.
        </p>
      </div>

      {/* Goal Selector Cards (Cutting vs Bulking) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <button
          onClick={() => {
            setActiveGoal('cutting');
            setActiveBudget('all');
          }}
          className={`p-6 rounded-3xl border text-right transition-all cursor-pointer flex items-start gap-4 ${
            activeGoal === 'cutting'
              ? 'bg-gradient-to-br from-cyan-950/80 via-slate-900 to-sky-950/80 border-cyan-400 shadow-xl shadow-cyan-500/20 scale-[1.01]'
              : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-80'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-black text-white font-heading">🔥 التنشيف (حرق الدهون)</h3>
              <span className="text-[11px] bg-cyan-500/20 text-cyan-300 font-bold px-2 py-0.5 rounded-full border border-cyan-500/30">
                16 برنامج
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              أنظمة غنية بالبروتين وقليلة السعرات من 3 إلى 5 وجبات يومياً لنحت تفاصيل العضلات.
            </p>
          </div>
        </button>

        <button
          onClick={() => {
            setActiveGoal('bulking');
            setActiveBudget('all');
          }}
          className={`p-6 rounded-3xl border text-right transition-all cursor-pointer flex items-start gap-4 ${
            activeGoal === 'bulking'
              ? 'bg-gradient-to-br from-amber-950/80 via-slate-900 to-yellow-950/80 border-amber-400 shadow-xl shadow-amber-500/20 scale-[1.01]'
              : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-80'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-black text-white font-heading">⚡ التضخيم (زيادة الكتلة)</h3>
              <span className="text-[11px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                15 برنامج
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              أنظمة غنية بالسعرات والكربوهيدرات الكثيفة حتى 6 وجبات لزيادة الوزن العضلي الصافي.
            </p>
          </div>
        </button>
      </div>

      {/* Filter & Search Bar Card */}
      <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-5 sm:p-6 shadow-xl shadow-black/60 mb-8 text-right">
        
        {/* Search Input */}
        <div className="relative mb-5">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث بمكونات الطعام (مثال: تونة، شوفان، سلمون، بيض، بطاطس)..."
            className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-2xl pr-12 pl-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              مسح
            </button>
          )}
        </div>

        {/* Budget Filters Row */}
        <div>
          <span className="block text-xs font-bold text-slate-300 mb-2.5">
            فلترة حسب الميزانية الاقتصادية:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'all', label: 'جميع البرامج' },
              { id: 'low', label: 'ميزانية ضعيفة وبسيطة' },
              { id: 'medium', label: 'ميزانية متوسطة' },
              { id: 'high', label: 'ميزانية مرتفعة (نخبوي)' },
            ].map((b) => (
              <button
                key={b.id}
                onClick={() => setActiveBudget(b.id as any)}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  activeBudget === b.id
                    ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/30'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Results Header Count */}
      <div className="flex items-center justify-between text-right mb-6 px-1">
        <span className="text-sm font-bold text-slate-300">
          عرض <span className="text-cyan-400 font-extrabold">{filteredPlans.length}</span> نظام غذائي مطابق
        </span>
        <span className="text-xs text-slate-400">
          {activeGoal === 'cutting' ? '🔥 برامج تنشيف' : '⚡ برامج تضخيم'}
        </span>
      </div>

      {/* Nutrition Cards Grid */}
      {filteredPlans.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center">
          <AlertCircle className="w-12 h-12 text-slate-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">لم يتم العثور على برامج مطابقة للبحث</h3>
          <p className="text-sm text-slate-400">جرب مسح شريط البحث أو اختيار فلتر ميزانية مختلف.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredPlans.map((plan) => (
            <div
              key={plan.id}
              className="bg-slate-900/90 backdrop-blur-md border border-slate-800 hover:border-cyan-500/50 rounded-3xl p-6 sm:p-7 transition-all duration-300 shadow-xl shadow-black/50 text-right hover:shadow-cyan-500/10"
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-xs font-black px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      🍽️ {plan.mealsCount}
                    </span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                      plan.budget === 'low'
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : plan.budget === 'medium'
                        ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                        : 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                    }`}>
                      {plan.budgetLabel}
                    </span>
                    {plan.targetCaloriesApprox && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        🔥 ~{plan.targetCaloriesApprox}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
                    {plan.title}
                  </h3>
                </div>

                {/* Share & Copy Buttons */}
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    onClick={() => handleCopySinglePlan(plan)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 hover:text-white border border-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors"
                    title="نسخ النظام"
                  >
                    {copiedId === plan.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">تم النسخ!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-cyan-400" />
                        <span>نسخ</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleSharePlan(plan)}
                    className="p-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 transition-colors cursor-pointer"
                    title="مشاركة النظام"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                {plan.desc}
              </p>

              {/* Meals List */}
              <div className="space-y-2.5 mb-5">
                {plan.meals.map((meal, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/90 text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-md bg-cyan-500/20 text-cyan-400 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {mIdx + 1}
                    </span>
                    <span>{meal}</span>
                  </div>
                ))}
              </div>

              {/* Coach Tip if present */}
              {plan.tips && (
                <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-xs text-cyan-200 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>نصيحة الكابتن فولكوف:</strong> {plan.tips}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Bottom Medical Disclaimer */}
      <div className="mt-14 p-5 rounded-2xl bg-slate-900/60 border border-slate-800 text-center text-xs text-slate-400 max-w-3xl mx-auto leading-relaxed">
        ⚠️ <strong>إخلاء مسؤولية:</strong> البرامج الغذائية مقدمة استناداً إلى المعايير الرياضية العالمية لحساب الماكروز. يُرجى دائماً استشارة طبيب أو أخصائي تغذية معتمد قبل اعتماد أي عجز حراري صارم أو في حال وجود أمراض مزمنة.
      </div>

    </div>
  );
};
