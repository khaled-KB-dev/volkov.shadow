import React, { useState, useMemo } from 'react';
import { Dumbbell, Search, Filter, Play, Check, Plus, Trash2, Copy, X, AlertCircle, Info, Sparkles, ShieldCheck } from 'lucide-react';
import { EXERCISES_DATA, Exercise } from '../data/exercisesData';

export const ExerciseLibrary: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalExercise, setActiveModalExercise] = useState<Exercise | null>(null);

  // My Daily Routine Builder state
  const [myRoutine, setMyRoutine] = useState<Exercise[]>([]);
  const [isRoutineDrawerOpen, setIsRoutineDrawerOpen] = useState<boolean>(false);
  const [copiedRoutineNotice, setCopiedRoutineNotice] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: 'الكل (30+ تمرين)' },
    { id: 'chest', label: 'الصدر' },
    { id: 'back', label: 'الظهر' },
    { id: 'legs', label: 'الأرجل' },
    { id: 'shoulders', label: 'الأكتاف' },
    { id: 'biceps', label: 'البايسبس' },
    { id: 'triceps', label: 'الترايسبس' },
    { id: 'abs', label: 'البطن' },
  ];

  const filteredExercises = useMemo(() => {
    return EXERCISES_DATA.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchQuery =
        searchQuery.trim() === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleToggleRoutine = (exercise: Exercise, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (myRoutine.some((ex) => ex.id === exercise.id)) {
      setMyRoutine(myRoutine.filter((ex) => ex.id !== exercise.id));
    } else {
      setMyRoutine([...myRoutine, exercise]);
    }
  };

  const handleCopyRoutine = () => {
    if (myRoutine.length === 0) return;
    let text = `====================================\n`;
    text += `🏋️ قائمتي التدريبية اليومية من Volkov Shadow 🏋️\n`;
    text += `====================================\n\n`;
    myRoutine.forEach((ex, idx) => {
      text += `${idx + 1}. ${ex.title} (${ex.categoryArabic})\n`;
      text += `   - الأدوات: ${ex.equipment}\n`;
      text += `   - العضلة المستهدفة: ${ex.targetMuscles}\n\n`;
    });
    text += `نصيحة الكابتن فولكوف: حافظ على التكنيك السليم والإحماء قبل الأوزان الثقيلة! 💪\n`;

    navigator.clipboard.writeText(text).then(() => {
      setCopiedRoutineNotice(true);
      setTimeout(() => setCopiedRoutineNotice(false), 2500);
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-extrabold text-xs md:text-sm mb-4">
          <Dumbbell className="w-4 h-4 text-cyan-400" />
          <span>الموسوعة الاحترافية للتمارين الحركية (GIF)</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase font-heading mb-3">
          مكتبة التمارين التفاعلية
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          شاهد الحركة والتكنيك الصحيح لجميع عضلات الجسم بصور متحركة عالية الدقة لتفادي الأخطاء والإصابات وبناء عضلات صافية.
        </p>
      </div>

      {/* Floating Routine Builder Bar if items selected */}
      {myRoutine.length > 0 && (
        <div className="sticky top-20 z-30 mb-8 bg-slate-900/95 backdrop-blur-md border-2 border-emerald-500/60 rounded-2xl p-3.5 shadow-xl shadow-emerald-500/15 flex items-center justify-between gap-3 text-right">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-950 font-black text-sm flex items-center justify-center">
              {myRoutine.length}
            </span>
            <div>
              <span className="text-sm font-bold text-white block">جدولي التدريبي المختار لليوم</span>
              <span className="text-xs text-emerald-400">جاهز للنسخ أو العرض</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsRoutineDrawerOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm cursor-pointer shadow-md shadow-emerald-500/20"
            >
              عرض التمارين ({myRoutine.length})
            </button>
            <button
              onClick={handleCopyRoutine}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold border border-slate-700 cursor-pointer flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5 text-cyan-400" />
              <span>{copiedRoutineNotice ? 'تم النسخ!' : 'نسخ القائمة'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Search & Category Filter Toolbar */}
      <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-5 sm:p-6 shadow-xl shadow-black/60 mb-8 text-right">
        
        {/* Search Bar */}
        <div className="relative mb-5">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث باسم التمرين أو العضلة (مثال: بنش بريس، سكوات، ديدليفت، بايسبس)..."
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

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/30'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

      </div>

      {/* Grid Results Header */}
      <div className="flex items-center justify-between text-right mb-6 px-1">
        <span className="text-sm font-bold text-slate-300">
          عرض <span className="text-cyan-400 font-extrabold">{filteredExercises.length}</span> تمرين حركي
        </span>
        <span className="text-xs text-slate-400">انقر على أي تمرين لعرض الشرح والأداء الكامل</span>
      </div>

      {/* Exercises Cards Grid */}
      {filteredExercises.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center">
          <AlertCircle className="w-12 h-12 text-slate-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">لم نجد تمارين مطابقة</h3>
          <p className="text-sm text-slate-400">جرب البحث بكلمة أخرى أو اختر تصنيف عضلة مختلف.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map((exercise) => {
            const isAdded = myRoutine.some((ex) => ex.id === exercise.id);
            return (
              <div
                key={exercise.id}
                onClick={() => setActiveModalExercise(exercise)}
                className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/60 rounded-3xl overflow-hidden shadow-xl shadow-black/60 hover:shadow-cyan-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer group text-right"
              >
                {/* GIF Image Container (White background for sharp gif visibility) */}
                <div className="relative w-full h-56 bg-white flex items-center justify-center overflow-hidden border-b border-slate-800">
                  <img
                    src={exercise.gifUrl}
                    alt={exercise.title}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      // Fallback placeholder if link breaks
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=80';
                    }}
                  />

                  {/* Muscle Badge */}
                  <span className="absolute top-3 right-3 bg-cyan-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-full shadow">
                    {exercise.categoryArabic}
                  </span>

                  {/* Quick Add To Routine Button */}
                  <button
                    onClick={(e) => handleToggleRoutine(exercise, e)}
                    className={`absolute bottom-3 left-3 p-2 rounded-xl border transition-all cursor-pointer shadow-md ${
                      isAdded
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                        : 'bg-slate-950/85 text-white border-slate-700 hover:bg-cyan-500 hover:text-slate-950'
                    }`}
                    title={isAdded ? 'إزالة من جدولي اليومي' : 'إضافة لجدولي اليومي'}
                  >
                    {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                </div>

                {/* Card Info Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-400 transition-colors mb-2 font-heading">
                      {exercise.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed mb-3">
                      {exercise.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                      {exercise.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded-md border border-slate-800"
                        >
                          #{tag}
                        </span>
                      ))}
                      <span className="text-[11px] bg-cyan-500/10 text-cyan-300 px-2 py-0.5 rounded-md border border-cyan-500/20 mr-auto">
                        {exercise.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Interactive Detail Modal */}
      {activeModalExercise && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-slate-900 border border-cyan-500/40 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl text-right relative">
            
            {/* Close button */}
            <button
              onClick={() => setActiveModalExercise(null)}
              className="absolute top-5 left-5 p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Title */}
            <div className="mb-4">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 mb-2 inline-block">
                {activeModalExercise.categoryArabic} • {activeModalExercise.difficulty}
              </span>
              <h2 className="text-2xl font-black text-white font-heading">
                {activeModalExercise.title}
              </h2>
            </div>

            {/* Big GIF Preview */}
            <div className="w-full h-64 sm:h-80 bg-white rounded-2xl overflow-hidden border border-slate-700 flex items-center justify-center mb-6">
              <img
                src={activeModalExercise.gifUrl}
                alt={activeModalExercise.title}
                className="max-h-full max-w-full object-contain p-2"
              />
            </div>

            {/* Description & Target Muscles */}
            <div className="space-y-4 mb-6">
              <div>
                <strong className="text-sm text-cyan-400 block mb-1">الهدف والمفهوم الحركي:</strong>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {activeModalExercise.description}
                </p>
              </div>

              <div>
                <strong className="text-sm text-emerald-400 block mb-1">العضلات المستهدفة بدقة:</strong>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeModalExercise.targetMuscles}
                </p>
              </div>

              <div>
                <strong className="text-sm text-amber-400 block mb-1">الأداة والمعدات المستخدمة:</strong>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeModalExercise.equipment}
                </p>
              </div>

              {/* Tips & Safety */}
              {activeModalExercise.tips && activeModalExercise.tips.length > 0 && (
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <strong className="text-sm text-cyan-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                    تعليمات الأداء الآمن والتكنيك السليم (Form Tips):
                  </strong>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 pr-4 list-disc">
                    {activeModalExercise.tips.map((tip, idx) => (
                      <li key={idx} className="leading-relaxed">{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleToggleRoutine(activeModalExercise)}
                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  myRoutine.some((ex) => ex.id === activeModalExercise.id)
                    ? 'bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                }`}
              >
                {myRoutine.some((ex) => ex.id === activeModalExercise.id) ? (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>إزالة من جدولي التدريبي اليومي</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>إضافة إلى جدولي التدريبي اليومي</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setActiveModalExercise(null)}
                className="py-3 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-bold border border-slate-700 cursor-pointer"
              >
                إغلاق
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Routine Drawer / Modal */}
      {isRoutineDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl text-right">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-emerald-400" />
                <h3 className="text-xl font-bold text-white">جدولي التدريبي المختار لليوم</h3>
              </div>
              <button
                onClick={() => setIsRoutineDrawerOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {myRoutine.length === 0 ? (
              <p className="text-sm text-slate-400 py-6 text-center">لم تختر أي تمارين بعد.</p>
            ) : (
              <div className="space-y-3 mb-6">
                {myRoutine.map((ex, idx) => (
                  <div
                    key={ex.id}
                    className="flex items-center justify-between p-3 bg-slate-950 rounded-2xl border border-slate-800"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-black flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <div>
                        <strong className="text-sm text-white block">{ex.title}</strong>
                        <span className="text-xs text-slate-400">{ex.categoryArabic} • {ex.equipment}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleRoutine(ex)}
                      className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 cursor-pointer"
                      title="حذف"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={handleCopyRoutine}
                className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Copy className="w-4 h-4" />
                <span>{copiedRoutineNotice ? 'تم النسخ!' : 'نسخ القائمة للملاحظات'}</span>
              </button>
              <button
                onClick={() => setMyRoutine([])}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-bold border border-slate-700 cursor-pointer"
              >
                تفريغ القائمة
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
