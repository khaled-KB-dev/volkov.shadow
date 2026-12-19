import React, { useState, useMemo } from 'react';
import { Utensils, Flame, TrendingUp, Search, Copy, Check, Share2, AlertCircle, AlertTriangle } from 'lucide-react';
import { NUTRITION_DATABASE, NutritionPlan } from '../data/nutritionData';

export const NutritionExplorer: React.FC = () => {
  const [activeGoal, setActiveGoal] = useState<'cutting' | 'bulking'>('cutting');
  const [activeBudget, setActiveBudget] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const cuttingCount = NUTRITION_DATABASE.cutting.length;
  const bulkingCount = NUTRITION_DATABASE.bulking.length;

  const filteredPlans = useMemo(() => {
    const list = NUTRITION_DATABASE[activeGoal];
    return list.filter((plan) => {
      const matchBudget = activeBudget === 'all' || plan.budget === activeBudget;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        q === '' ||
        plan.title.toLowerCase().includes(q) ||
        plan.desc.toLowerCase().includes(q) ||
        plan.meals.some((m) => m.toLowerCase().includes(q));

      return matchBudget && matchSearch;
    });
  }, [activeGoal, activeBudget, searchQuery]);

  const formatPlanText = (plan: NutritionPlan) => {
    const lines = [
      `VOLKOV.SHADOW | ${plan.title}`,
      `الهدف: ${plan.goal === 'cutting' ? 'التنشيف وخفض الدهون' : 'الزيادة العضلية'}`,
      `الميزانية: ${plan.budgetLabel}`,
      `عدد الوجبات: ${plan.mealsCount}`,
    ];
    if (plan.targetCaloriesApprox) lines.push(`السعرات التقريبية: ${plan.targetCaloriesApprox}`);
    if (plan.proteinApprox) lines.push(`البروتين اليومي: ${plan.proteinApprox}`);
    lines.push('', plan.desc, '', 'الوجبات:');
    plan.meals.forEach((m, idx) => lines.push(`${idx + 1}. ${m}`));
    if (plan.tips) lines.push('', `ملاحظة: ${plan.tips}`);
    lines.push('', 'VOLKOV.SHADOW');
    return lines.join('\n');
  };

  const handleCopySinglePlan = (plan: NutritionPlan) => {
    navigator.clipboard.writeText(formatPlanText(plan)).then(() => {
      setCopiedId(plan.id);
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  const handleSharePlan = async (plan: NutritionPlan) => {
    const text = formatPlanText(plan);
    if (navigator.share) {
      try {
        await navigator.share({ title: plan.title, text });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(plan.id);
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
      {/* Header */}
      <header className="max-w-3xl mb-10 text-right border-b border-zinc-900 pb-8">
        <div className="flex items-center gap-2 text-zinc-400 text-xs font-medium tracking-wider uppercase mb-3">
          <Utensils className="w-4 h-4" />
          <span>دليل التغذية اليومية</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          الأنظمة الغذائية
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
          {cuttingCount + bulkingCount} نموذجاً غذائياً جاهزاً موزعة بين التنشيف وزيادة الكتلة العضلية، قابلة للتصفية حسب الميزانية ومكونات الوجبات.
        </p>
      </header>

      {/* Goal Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <button
          onClick={() => {
            setActiveGoal('cutting');
            setActiveBudget('all');
          }}
          className={`p-5 sm:p-6 rounded-2xl border text-right transition-colors cursor-pointer flex items-start gap-4 ${
            activeGoal === 'cutting'
              ? 'bg-white text-black border-white'
              : 'bg-zinc-950 text-white border-zinc-800 hover:border-zinc-600'
          }`}
        >
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
              activeGoal === 'cutting'
                ? 'bg-black text-white border-black'
                : 'bg-black text-zinc-300 border-zinc-800'
            }`}
          >
            <Flame className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-2 mb-1">
              <h2 className="text-lg font-bold">التنشيف</h2>
              <span
                className={`font-mono-num text-xs ${
                  activeGoal === 'cutting' ? 'text-zinc-600' : 'text-zinc-500'
                }`}
              >
                {cuttingCount} نظام
              </span>
            </div>
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                activeGoal === 'cutting' ? 'text-zinc-700' : 'text-zinc-400'
              }`}
            >
              خطط بعجز حراري مدروس وبروتين مرتفع للحفاظ على الكتلة العضلية أثناء خفض الدهون.
            </p>
          </div>
        </button>

        <button
          onClick={() => {
            setActiveGoal('bulking');
            setActiveBudget('all');
          }}
          className={`p-5 sm:p-6 rounded-2xl border text-right transition-colors cursor-pointer flex items-start gap-4 ${
            activeGoal === 'bulking'
              ? 'bg-white text-black border-white'
              : 'bg-zinc-950 text-white border-zinc-800 hover:border-zinc-600'
          }`}
        >
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
              activeGoal === 'bulking'
                ? 'bg-black text-white border-black'
                : 'bg-black text-zinc-300 border-zinc-800'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-2 mb-1">
              <h2 className="text-lg font-bold">زيادة الكتلة</h2>
              <span
                className={`font-mono-num text-xs ${
                  activeGoal === 'bulking' ? 'text-zinc-600' : 'text-zinc-500'
                }`}
              >
                {bulkingCount} نظام
              </span>
            </div>
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                activeGoal === 'bulking' ? 'text-zinc-700' : 'text-zinc-400'
              }`}
            >
              خطط بفائض حراري منظم وكربوهيدرات كافية لدعم الأداء والبناء العضلي الصافي.
            </p>
          </div>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 sm:p-5 mb-8 text-right space-y-4">
        <div className="relative">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث بمكون غذائي (بيض، شوفان، تونة، أرز، بطاطس)..."
            className="w-full min-h-[44px] bg-black border border-zinc-800 focus:border-white rounded-xl pr-10 pl-14 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white cursor-pointer"
            >
              مسح
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'all', label: 'جميع الميزانيات' },
            { id: 'low', label: 'اقتصادية' },
            { id: 'medium', label: 'متوسطة' },
            { id: 'high', label: 'مرتفعة' },
          ].map((b) => (
            <button
              key={b.id}
              onClick={() => setActiveBudget(b.id as 'all' | 'low' | 'medium' | 'high')}
              className={`min-h-[44px] px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeBudget === b.id
                  ? 'bg-white text-black font-semibold'
                  : 'bg-black text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Result Count */}
      <div className="flex items-center justify-between text-right mb-5 px-1 border-b border-zinc-900 pb-3">
        <span className="text-sm text-zinc-400">
          النتائج: <strong className="font-mono-num text-white">{filteredPlans.length}</strong>
        </span>
        <span className="text-xs text-zinc-500">
          {activeGoal === 'cutting' ? 'أنظمة التنشيف' : 'أنظمة زيادة الكتلة'}
        </span>
      </div>

      {/* Plans List */}
      {filteredPlans.length === 0 ? (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-12 text-center">
          <AlertCircle className="w-8 h-8 text-zinc-500 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white mb-1">لا توجد أنظمة مطابقة</h3>
          <p className="text-xs sm:text-sm text-zinc-400">
            جرّب إزالة كلمة البحث أو تغيير خيار الميزانية.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPlans.map((plan) => (
            <article
              key={plan.id}
              className="bg-zinc-950 border border-zinc-800 hover:border-zinc-700 rounded-2xl p-5 sm:p-6 transition-colors text-right"
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-zinc-900 pb-4 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400 mb-1.5">
                    <span>{plan.mealsCount}</span>
                    <span className="text-zinc-700">·</span>
                    <span>{plan.budgetLabel}</span>
                    {plan.targetCaloriesApprox && (
                      <>
                        <span className="text-zinc-700">·</span>
                        <span className="font-mono-num text-zinc-300">~{plan.targetCaloriesApprox}</span>
                      </>
                    )}
                    {plan.proteinApprox && (
                      <>
                        <span className="text-zinc-700">·</span>
                        <span className="font-mono-num text-zinc-300">بروتين {plan.proteinApprox}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white">{plan.title}</h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleCopySinglePlan(plan)}
                    className="min-h-[40px] px-3.5 rounded-lg bg-black hover:bg-zinc-900 text-xs font-medium text-zinc-200 border border-zinc-800 flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {copiedId === plan.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span className="text-white">تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-zinc-400" />
                        <span>نسخ</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleSharePlan(plan)}
                    className="min-h-[40px] w-10 rounded-lg bg-black hover:bg-zinc-900 text-zinc-300 border border-zinc-800 flex items-center justify-center cursor-pointer transition-colors"
                    aria-label="مشاركة النظام"
                    title="مشاركة"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 mb-4 leading-relaxed">
                {plan.desc}
              </p>

              {/* Meals */}
              <div className="divide-y divide-zinc-900 border border-zinc-900 rounded-xl bg-black overflow-hidden">
                {plan.meals.map((meal, mIdx) => (
                  <div
                    key={mIdx}
                    className="px-4 py-3 text-xs sm:text-sm text-zinc-200 leading-relaxed flex items-start gap-3"
                  >
                    <span className="font-mono-num text-xs text-zinc-500 mt-0.5 shrink-0 w-5">
                      {String(mIdx + 1).padStart(2, '0')}
                    </span>
                    <span>{meal}</span>
                  </div>
                ))}
              </div>

              {plan.tips && (
                <p className="mt-4 pt-3 border-t border-zinc-900 text-xs text-zinc-400 leading-relaxed">
                  <strong className="text-zinc-200 font-medium">ملاحظة:</strong> {plan.tips}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-12 p-5 rounded-2xl bg-zinc-950 border border-zinc-800 text-right max-w-3xl mx-auto">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
          <p className="text-xs text-zinc-400 leading-relaxed">
            <strong className="text-zinc-200 font-medium">تنويه:</strong> النماذج الغذائية إرشادية عامة مبنية على مبادئ توزيع المغذيات. يُفضّل استشارة مختص تغذية أو طبيب قبل تطبيق أي عجز حراري مرتفع أو في حال وجود حالات صحية خاصة.
          </p>
        </div>
      </div>
    </div>
  );
};
