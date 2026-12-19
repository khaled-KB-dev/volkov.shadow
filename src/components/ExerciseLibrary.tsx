import React, { useState, useMemo } from 'react';
import { Dumbbell, Search, Check, Plus, Trash2, Copy, X, AlertCircle, ShieldCheck } from 'lucide-react';
import { EXERCISES_DATA, Exercise } from '../data/exercisesData';
import { MEDIA_ASSETS } from '../data/mediaAssets';

export const ExerciseLibrary: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalExercise, setActiveModalExercise] = useState<Exercise | null>(null);

  const [myRoutine, setMyRoutine] = useState<Exercise[]>([]);
  const [isRoutineDrawerOpen, setIsRoutineDrawerOpen] = useState<boolean>(false);
  const [copiedRoutineNotice, setCopiedRoutineNotice] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: `الكل (${EXERCISES_DATA.length})` },
    { id: 'chest', label: 'الصدر' },
    { id: 'back', label: 'الظهر' },
    { id: 'legs', label: 'الأرجل' },
    { id: 'shoulders', label: 'الأكتاف' },
    { id: 'biceps', label: 'البايسبس' },
    { id: 'triceps', label: 'الترايسبس' },
    { id: 'abs', label: 'البطن' },
  ];

  const filteredExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXERCISES_DATA.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchQuery =
        q === '' ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleToggleRoutine = (exercise: Exercise, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setMyRoutine((prev) =>
      prev.some((ex) => ex.id === exercise.id)
        ? prev.filter((ex) => ex.id !== exercise.id)
        : [...prev, exercise]
    );
  };

  const handleCopyRoutine = () => {
    if (myRoutine.length === 0) return;
    const lines = [
      'VOLKOV.SHADOW | قائمة التمارين اليومية',
      '',
      ...myRoutine.map(
        (ex, idx) =>
          `${idx + 1}. ${ex.title} (${ex.categoryArabic}) — الأداة: ${ex.equipment} | العضلة: ${ex.targetMuscles}`
      ),
      '',
      'التزم بالإحماء المناسب والتكنيك المنضبط قبل زيادة الأوزان.',
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopiedRoutineNotice(true);
      setTimeout(() => setCopiedRoutineNotice(false), 2500);
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
      {/* Header */}
      <header className="max-w-3xl mb-10 text-right border-b border-zinc-900 pb-8">
        <div className="flex items-center gap-2 text-zinc-400 text-xs font-medium tracking-wider uppercase mb-3">
          <Dumbbell className="w-4 h-4" />
          <span>مرجع الأداء الحركي</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          مكتبة التمارين
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
          توضيحات حركية لجميع المجموعات العضلية مع شرح الأداء السليم والأدوات المطلوبة. يمكنك تحديد تمارينك وبناء قائمة الجلسة اليومية.
        </p>
      </header>

      {/* Sticky Selected Routine Bar */}
      {myRoutine.length > 0 && (
        <div className="sticky top-18 z-30 mb-6 bg-zinc-950/95 backdrop-blur-md border border-white/40 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-right">
          <div className="flex items-center gap-3">
            <span className="font-mono-num w-8 h-8 rounded-lg bg-white text-black font-bold text-sm flex items-center justify-center shrink-0">
              {myRoutine.length}
            </span>
            <div>
              <span className="text-sm font-semibold text-white block">تمارين الجلسة المختارة</span>
              <span className="text-xs text-zinc-400">جاهزة للعرض أو النسخ</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsRoutineDrawerOpen(true)}
              className="min-h-[40px] px-3.5 rounded-lg bg-white hover:bg-zinc-200 text-black font-semibold text-xs cursor-pointer transition-colors"
            >
              عرض القائمة ({myRoutine.length})
            </button>
            <button
              onClick={handleCopyRoutine}
              className="min-h-[40px] px-3.5 rounded-lg bg-black hover:bg-zinc-900 text-zinc-200 text-xs font-medium border border-zinc-800 cursor-pointer flex items-center gap-1.5 transition-colors"
            >
              {copiedRoutineNotice ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>نسخ</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 sm:p-5 mb-8 text-right space-y-4">
        <div className="relative">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث باسم التمرين أو العضلة (بنش بريس، سكوات، ديدليفت، سحب)..."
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

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-black font-semibold'
                    : 'bg-black text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-right mb-5 px-1 border-b border-zinc-900 pb-3">
        <span className="text-sm text-zinc-400">
          التمارين المعروضة: <strong className="font-mono-num text-white">{filteredExercises.length}</strong>
        </span>
        <span className="text-xs text-zinc-500">اختر التمرين لعرض التفاصيل</span>
      </div>

      {/* Exercise Cards */}
      {filteredExercises.length === 0 ? (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-12 text-center">
          <AlertCircle className="w-8 h-8 text-zinc-500 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white mb-1">لا توجد تمارين مطابقة</h3>
          <p className="text-xs sm:text-sm text-zinc-400">جرّب عبارة بحث أخرى أو تصنيفاً مختلفاً.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredExercises.map((exercise) => {
            const isAdded = myRoutine.some((ex) => ex.id === exercise.id);
            return (
              <article
                key={exercise.id}
                onClick={() => setActiveModalExercise(exercise)}
                className="bg-zinc-950 border border-zinc-800 hover:border-zinc-500 rounded-2xl overflow-hidden transition-colors flex flex-col justify-between cursor-pointer group text-right"
              >
                {/* GIF Frame (kept white so dark anatomical GIFs remain crisp) */}
                <div className="relative w-full h-52 bg-white flex items-center justify-center overflow-hidden border-b border-zinc-800">
                  <img
                    src={exercise.gifUrl}
                    alt={exercise.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      const img = e.currentTarget;
                      img.onerror = null;
                      img.src = MEDIA_ASSETS.handsGrip;
                      img.className = 'w-full h-full object-cover grayscale';
                    }}
                  />

                  <span className="absolute top-3 right-3 bg-black/90 text-white text-[11px] font-medium px-2.5 py-1 rounded">
                    {exercise.categoryArabic}
                  </span>

                  <button
                    onClick={(e) => handleToggleRoutine(exercise, e)}
                    className={`absolute bottom-3 left-3 w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                      isAdded
                        ? 'bg-black text-white border-black'
                        : 'bg-white/95 text-black border-zinc-300 hover:bg-black hover:text-white hover:border-black'
                    }`}
                    aria-label={isAdded ? 'إزالة من القائمة' : 'إضافة إلى القائمة'}
                    title={isAdded ? 'إزالة من القائمة' : 'إضافة إلى القائمة'}
                  >
                    {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                </div>

                {/* Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-zinc-200 transition-colors">
                      {exercise.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed mb-4">
                      {exercise.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-zinc-900 text-xs text-zinc-500">
                    <span className="truncate">{exercise.equipment}</span>
                    <span className="shrink-0 text-zinc-300">{exercise.difficulty}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Exercise Detail Modal */}
      {activeModalExercise && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
          onClick={() => setActiveModalExercise(null)}
        >
          <div
            className="bg-zinc-950 border border-zinc-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-7 text-right relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalExercise(null)}
              aria-label="إغلاق"
              className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-black text-zinc-300 hover:text-white border border-zinc-800 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-4 pl-12">
              <p className="text-xs text-zinc-400 mb-1">
                {activeModalExercise.categoryArabic} · {activeModalExercise.difficulty}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {activeModalExercise.title}
              </h2>
            </div>

            <div className="w-full h-60 sm:h-72 bg-white rounded-xl overflow-hidden border border-zinc-800 flex items-center justify-center mb-6">
              <img
                src={activeModalExercise.gifUrl}
                alt={activeModalExercise.title}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain p-2"
                onError={(e) => {
                  const img = e.currentTarget;
                  img.onerror = null;
                  img.src = MEDIA_ASSETS.handsGrip;
                  img.className = 'w-full h-full object-cover grayscale';
                }}
              />
            </div>

            <div className="space-y-4 mb-6">
              <div className="border-b border-zinc-900 pb-3">
                <strong className="text-xs text-zinc-500 block mb-1">شرح الحركة</strong>
                <p className="text-sm text-zinc-200 leading-relaxed">
                  {activeModalExercise.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-zinc-900 pb-3">
                <div>
                  <strong className="text-xs text-zinc-500 block mb-1">العضلات المستهدفة</strong>
                  <p className="text-sm text-zinc-200">{activeModalExercise.targetMuscles}</p>
                </div>
                <div>
                  <strong className="text-xs text-zinc-500 block mb-1">المعدات المطلوبة</strong>
                  <p className="text-sm text-zinc-200">{activeModalExercise.equipment}</p>
                </div>
              </div>

              {activeModalExercise.tips && activeModalExercise.tips.length > 0 && (
                <div className="bg-black p-4 rounded-xl border border-zinc-900 space-y-2">
                  <strong className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-zinc-300" />
                    إرشادات الأداء السليم
                  </strong>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-400">
                    {activeModalExercise.tips.map((tip, idx) => (
                      <li key={idx} className="leading-relaxed flex items-start gap-2">
                        <span className="text-zinc-600 mt-0.5">—</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={() => handleToggleRoutine(activeModalExercise)}
                className={`flex-1 min-h-[44px] py-2.5 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  myRoutine.some((ex) => ex.id === activeModalExercise.id)
                    ? 'bg-black text-zinc-200 border border-zinc-700 hover:bg-zinc-900'
                    : 'bg-white text-black hover:bg-zinc-200'
                }`}
              >
                {myRoutine.some((ex) => ex.id === activeModalExercise.id) ? (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>إزالة من قائمة اليوم</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>إضافة إلى قائمة اليوم</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setActiveModalExercise(null)}
                className="min-h-[44px] px-6 rounded-lg bg-black hover:bg-zinc-900 text-zinc-300 text-sm font-medium border border-zinc-800 cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Routine List Modal */}
      {isRoutineDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setIsRoutineDrawerOpen(false)}
        >
          <div
            className="bg-zinc-950 border border-zinc-700 rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-5 sm:p-6 text-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-zinc-300" />
                <h3 className="text-lg font-bold text-white">قائمة تمارين اليوم</h3>
              </div>
              <button
                onClick={() => setIsRoutineDrawerOpen(false)}
                aria-label="إغلاق"
                className="w-9 h-9 rounded-lg bg-black text-zinc-400 hover:text-white border border-zinc-800 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {myRoutine.length === 0 ? (
              <p className="text-sm text-zinc-500 py-8 text-center">لم تتم إضافة أي تمارين بعد.</p>
            ) : (
              <div className="divide-y divide-zinc-900 border border-zinc-900 rounded-xl bg-black mb-5">
                {myRoutine.map((ex, idx) => (
                  <div
                    key={ex.id}
                    className="flex items-center justify-between gap-3 p-3.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono-num text-xs text-zinc-500 w-5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <strong className="text-sm text-white block truncate">{ex.title}</strong>
                        <span className="text-xs text-zinc-500">
                          {ex.categoryArabic} · {ex.equipment}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleRoutine(ex)}
                      className="w-9 h-9 rounded-lg bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800 flex items-center justify-center cursor-pointer shrink-0"
                      aria-label="حذف"
                      title="حذف"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={handleCopyRoutine}
                className="flex-1 min-h-[44px] rounded-lg bg-white hover:bg-zinc-200 text-black font-semibold text-sm cursor-pointer flex items-center justify-center gap-1.5"
              >
                {copiedRoutineNotice ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedRoutineNotice ? 'تم النسخ' : 'نسخ القائمة'}</span>
              </button>
              <button
                onClick={() => setMyRoutine([])}
                className="min-h-[44px] px-4 rounded-lg bg-black hover:bg-zinc-900 text-zinc-300 text-sm font-medium border border-zinc-800 cursor-pointer"
              >
                تفريغ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
