import React, { useState, useEffect, useRef } from 'react';
import {
  Timer, Dumbbell, RefreshCw, Droplets, ShieldCheck,
  Play, Pause, RotateCcw, Plus, Trash2, Check, Copy,
  Scale, Award, Volume2, VolumeX, Pill, Activity,
  ShoppingBag, Share2, Target, Layers,
  Calendar, ArrowLeft, ChevronLeft,
} from 'lucide-react';
import { EXERCISES_DATA } from '../data/exercisesData';

export interface WorkoutLogItem {
  id: string;
  date: string;
  exercise: string;
  muscle: string;
  weight: number;
  reps: number;
  sets: number;
  rpe: number;
  notes: string;
}

export interface ExerciseWeightRow {
  id: number;
  exerciseName: string;
  weightKg: string;
}

type SubToolId =
  | 'live_session'
  | 'timer'
  | 'onerm'
  | 'grocery'
  | 'beast_card'
  | 'water'
  | 'streak'
  | 'logger'
  | 'weight_tracker'
  | 'supplements'
  | 'bodyfat'
  | 'substitutes'
  | 'plates'
  | 'warmup';

type ToolCategoryId = 'all' | 'tracking' | 'training' | 'calculators' | 'nutrition';

interface ToolMeta {
  id: SubToolId;
  category: Exclude<ToolCategoryId, 'all'>;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TOOL_CATEGORIES: { id: ToolCategoryId; label: string }[] = [
  { id: 'all', label: 'الكل (14)' },
  { id: 'tracking', label: 'المتابعة والتسجيل' },
  { id: 'training', label: 'التدريب الميداني' },
  { id: 'calculators', label: 'الحاسبات' },
  { id: 'nutrition', label: 'التغذية والمشاركة' },
];

const TOOLS_CATALOG: ToolMeta[] = [
  { id: 'weight_tracker', category: 'tracking', title: 'سجل الأوزان (10 صفوف)', subtitle: 'جدول محفوظ محلياً', icon: Scale },
  { id: 'logger', category: 'tracking', title: 'الأرقام القياسية', subtitle: 'توثيق الجلسات والزيادة التدريجية', icon: Activity },
  { id: 'streak', category: 'tracking', title: 'برنامج الالتزام (30 يوماً)', subtitle: 'تتبع يومي تلقائي', icon: Calendar },

  { id: 'live_session', category: 'training', title: 'جلسة التدريب المباشرة', subtitle: 'متابعة الجولات والمؤقت', icon: Play },
  { id: 'timer', category: 'training', title: 'مؤقت الراحة', subtitle: 'تنبيه صوتي بين الجولات', icon: Timer },
  { id: 'substitutes', category: 'training', title: 'بدائل التمارين', subtitle: 'خيارات بديلة عند انشغال الجهاز', icon: RefreshCw },
  { id: 'warmup', category: 'training', title: 'بروتوكول الإحماء', subtitle: 'تهيئة المفاصل قبل الحمل', icon: ShieldCheck },

  { id: 'onerm', category: 'calculators', title: 'حاسبة أقصى وزن (1RM)', subtitle: 'نسب الشدة التدريبية', icon: Dumbbell },
  { id: 'plates', category: 'calculators', title: 'توزيع طارات البار', subtitle: 'حساب كل جانب بدقة', icon: Layers },
  { id: 'bodyfat', category: 'calculators', title: 'حاسبة نسبة الدهون', subtitle: 'معادلة البحرية الأمريكية', icon: Target },
  { id: 'supplements', category: 'calculators', title: 'جرعات المكملات', subtitle: 'حسب وزن الجسم', icon: Pill },

  { id: 'water', category: 'nutrition', title: 'متتبع الماء اليومي', subtitle: 'تعبئة ومتابعة الاستهلاك', icon: Droplets },
  { id: 'grocery', category: 'nutrition', title: 'قائمة التسوق', subtitle: 'تخطيط أسبوعي حسب الميزانية', icon: ShoppingBag },
  { id: 'beast_card', category: 'nutrition', title: 'بطاقة الأداء', subtitle: 'ملخص جاهز للمشاركة', icon: Award },
];

const EXERCISE_SUBSTITUTES = [
  {
    original: 'ضغط صدر مستوٍ بالبار (Bench Press)',
    muscle: 'الصدر',
    alternatives: [
      'ضغط صدر بالدمبل على مقعد مستوٍ',
      'جهاز ضغط الصدر الجالس (Chest Press)',
      'تجميع بالكيبل على مستوى منتصف الصدر',
    ],
  },
  {
    original: 'سكوات خلفي بالبار (Back Squat)',
    muscle: 'الأرجل',
    alternatives: [
      'دفع الأرجل بالجهاز (Leg Press)',
      'هاك سكوات (Hack Squat)',
      'سكوات بلغاري بالدمبل (Bulgarian Split Squat)',
    ],
  },
  {
    original: 'سحب بار منحني (Barbell Row)',
    muscle: 'الظهر',
    alternatives: [
      'سحب دمبل بيد واحدة على المقعد',
      'جهاز السحب الأرضي بالكيبل (Seated Cable Row)',
      'سحب بصدر مدعوم (Chest-Supported Row)',
    ],
  },
  {
    original: 'ضغط أكتاف بالبار (Overhead Press)',
    muscle: 'الأكتاف',
    alternatives: [
      'ضغط أكتاف بالدمبل جالساً',
      'جهاز ضغط الأكتاف (Shoulder Press Machine)',
      'رفرفة جانبية بالكيبل لتعزيز الكتف الجانبي',
    ],
  },
  {
    original: 'رفعة مميتة تقليدية (Deadlift)',
    muscle: 'الظهر والأرجل الخلفية',
    alternatives: [
      'رفعة مميتة رومانية بالبار أو الدمبل',
      'جهاز ثني الأرجل الخلفية (Leg Curl)',
      'سحب أرضي ببار السداسي (Trap Bar Deadlift)',
    ],
  },
];

interface TraineeToolkitProps {
  initialSubTool?: SubToolId;
}

export const TraineeToolkit: React.FC<TraineeToolkitProps> = ({ initialSubTool = 'weight_tracker' }) => {
  const [activeSubTool, setActiveSubTool] = useState<SubToolId>(initialSubTool);
  const [activeCategory, setActiveCategory] = useState<ToolCategoryId>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [confirmResetKey, setConfirmResetKey] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage((prev) => (prev === msg ? null : prev)), 2600);
  };

  useEffect(() => {
    if (initialSubTool) {
      setActiveSubTool(initialSubTool);
    }
  }, [initialSubTool]);

  const filteredTools =
    activeCategory === 'all'
      ? TOOLS_CATALOG
      : TOOLS_CATALOG.filter((t) => t.category === activeCategory);

  const activeToolMeta = TOOLS_CATALOG.find((t) => t.id === activeSubTool) || TOOLS_CATALOG[0];

  // ================= 1. REST TIMER =================
  const [timerSeconds, setTimerSeconds] = useState<number>(60);
  const [initialSeconds, setInitialSeconds] = useState<number>(60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const playBeep = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 820;
      gain.gain.value = 0.15;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => osc.stop(), 260);
    } catch {
      // Audio playback blocked by browser policy
    }
  };

  useEffect(() => {
    if (isTimerRunning) {
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            playBeep();
            showToast('انتهت فترة الراحة');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isTimerRunning, soundEnabled]);

  const setTimerPreset = (sec: number) => {
    setIsTimerRunning(false);
    setInitialSeconds(sec);
    setTimerSeconds(sec);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ================= 2. 10-ROW WEIGHT TABLE =================
  const [isTableGenerated, setIsTableGenerated] = useState<boolean>(() => {
    try {
      return localStorage.getItem('volkov_10_table_generated') === 'true';
    } catch {
      return false;
    }
  });

  const [tableRows, setTableRows] = useState<ExerciseWeightRow[]>(() => {
    try {
      const saved = localStorage.getItem('volkov_10_exercise_weights');
      if (saved) return JSON.parse(saved);
    } catch {}
    const defaults = [
      'ضغط صدر مستوٍ بالبار',
      'سكوات خلفي بالبار',
      'رفعة مميتة تقليدية',
      'سحب بار منحني',
      'ضغط أكتاف بالبار',
      'سحب عالي للظهر',
      'دفع الأرجل بالجهاز',
      'بايسبس بالبار',
      'ترايسبس بالكيبل',
      'رفعة مميتة رومانية',
    ];
    return Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      exerciseName: defaults[i] || '',
      weightKg: i === 0 ? '80' : '',
    }));
  });

  useEffect(() => {
    try {
      localStorage.setItem('volkov_10_exercise_weights', JSON.stringify(tableRows));
      localStorage.setItem('volkov_10_table_generated', isTableGenerated ? 'true' : 'false');
    } catch {}
  }, [tableRows, isTableGenerated]);

  const handleCopy10Table = () => {
    const lines = [
      'سجل أوزان التمارين — VOLKOV.SHADOW',
      '----------------------------------',
      ...tableRows.map((row) => {
        const name = row.exerciseName.trim() || `تمرين ${row.id}`;
        const weight = row.weightKg.trim() ? `${row.weightKg} كغ` : '—';
        return `${row.id}. ${name} : ${weight}`;
      }),
    ];
    navigator.clipboard?.writeText(lines.join('\n')).then(() => showToast('تم نسخ الجدول'));
  };

  // ================= 3. WORKOUT PR LOGGER =================
  const [logs, setLogs] = useState<WorkoutLogItem[]>(() => {
    try {
      const saved = localStorage.getItem('volkov_workout_logs');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });
  const [logExercise, setLogExercise] = useState('');
  const [logMuscle, setLogMuscle] = useState('الصدر');
  const [logWeight, setLogWeight] = useState('');
  const [logReps, setLogReps] = useState('');
  const [logSets, setLogSets] = useState('4');
  const [logNotes, setLogNotes] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('volkov_workout_logs', JSON.stringify(logs));
    } catch {}
  }, [logs]);

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logExercise.trim() || !logWeight) return;
    const item: WorkoutLogItem = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      exercise: logExercise.trim(),
      muscle: logMuscle,
      weight: parseFloat(logWeight) || 0,
      reps: parseInt(logReps, 10) || 1,
      sets: parseInt(logSets, 10) || 1,
      rpe: 8,
      notes: logNotes.trim(),
    };
    setLogs([item, ...logs]);
    setLogExercise('');
    setLogWeight('');
    setLogReps('');
    setLogNotes('');
    showToast('تم حفظ السجل');
  };

  const handleCopyLogs = () => {
    if (logs.length === 0) return;
    const lines = [
      'سجل الأرقام القياسية — VOLKOV.SHADOW',
      '----------------------------------',
      ...logs.map((l) => `${l.date} | ${l.exercise} (${l.muscle}) | ${l.weight} كغ × ${l.reps} × ${l.sets}`),
    ];
    navigator.clipboard?.writeText(lines.join('\n')).then(() => showToast('تم نسخ السجل'));
  };

  // ================= 4. WATER TRACKER =================
  const [waterGoalWeight, setWaterGoalWeight] = useState('75');
  const dailyWaterTargetMl = Math.round((parseFloat(waterGoalWeight) || 75) * 40);
  const [currentWaterMl, setCurrentWaterMl] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('volkov_water_intake');
      if (saved) return parseInt(saved, 10) || 0;
    } catch {}
    return 0;
  });

  useEffect(() => {
    try {
      localStorage.setItem('volkov_water_intake', currentWaterMl.toString());
    } catch {}
  }, [currentWaterMl]);

  const waterRemainingMl = Math.max(0, dailyWaterTargetMl - currentWaterMl);
  const waterPercent = Math.min(100, Math.round((currentWaterMl / Math.max(1, dailyWaterTargetMl)) * 100));

  // ================= 5. 30-DAY COMMITMENT TRACKER =================
  const todayKey = new Date().toISOString().split('T')[0];

  const [challengeStartDate, setChallengeStartDate] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('volkov_challenge_start_date');
      if (saved) return saved;
    } catch {}
    try {
      localStorage.setItem('volkov_challenge_start_date', todayKey);
    } catch {}
    return todayKey;
  });

  const [streakData, setStreakData] = useState<{
    [dateKey: string]: { gym: boolean; diet: boolean; water: boolean; sleep: boolean };
  }>(() => {
    try {
      const saved = localStorage.getItem('volkov_discipline_streak');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem('volkov_discipline_streak', JSON.stringify(streakData));
    } catch {}
  }, [streakData]);

  const todayStreak = streakData[todayKey] || { gym: false, diet: false, water: false, sleep: false };

  const toggleStreakHabit = (habit: 'gym' | 'diet' | 'water' | 'sleep') => {
    setStreakData((prev) => ({
      ...prev,
      [todayKey]: { ...todayStreak, [habit]: !todayStreak[habit] },
    }));
  };

  const calculateCurrentChallengeDay = () => {
    try {
      const start = new Date(challengeStartDate);
      const now = new Date(todayKey);
      const diffDays = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      return Math.min(30, Math.max(1, diffDays));
    } catch {
      return 1;
    }
  };

  const currentChallengeDayNumber = calculateCurrentChallengeDay();

  const calculateConsecutiveDays = () => {
    let count = 0;
    const now = new Date();
    for (let i = 0; i < 60; i++) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const entry = streakData[key];
      if (entry && (entry.gym || entry.diet || entry.water || entry.sleep)) {
        count++;
      } else if (i > 0) {
        break;
      }
    }
    return count;
  };

  const streakDaysCount = calculateConsecutiveDays();

  const resetChallengeStart = () => {
    setChallengeStartDate(todayKey);
    try {
      localStorage.setItem('volkov_challenge_start_date', todayKey);
    } catch {}
    setConfirmResetKey(null);
    showToast('تمت إعادة ضبط بداية البرنامج إلى اليوم 1');
  };

  // ================= 6. LIVE SESSION =================
  const [liveRoutineCategory, setLiveRoutineCategory] = useState<'chest' | 'back' | 'legs' | 'shoulders' | 'arms'>('chest');
  const [liveCurrentExIndex, setLiveCurrentExIndex] = useState<number>(0);
  const [liveCompletedSets, setLiveCompletedSets] = useState<{ [exId: string]: boolean[] }>({});
  const [liveWeightInputs, setLiveWeightInputs] = useState<{ [exId: string]: string }>({});
  const [liveRepsInputs, setLiveRepsInputs] = useState<{ [exId: string]: string }>({});
  const [liveSessionTimerRunning, setLiveSessionTimerRunning] = useState<boolean>(false);
  const [liveSessionSeconds, setLiveSessionSeconds] = useState<number>(0);
  const liveSessionIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (liveSessionTimerRunning) {
      liveSessionIntervalRef.current = setInterval(() => {
        setLiveSessionSeconds((prev) => prev + 1);
      }, 1000);
    } else if (liveSessionIntervalRef.current) {
      clearInterval(liveSessionIntervalRef.current);
    }
    return () => {
      if (liveSessionIntervalRef.current) clearInterval(liveSessionIntervalRef.current);
    };
  }, [liveSessionTimerRunning]);

  const liveExercises = EXERCISES_DATA.filter((e) =>
    liveRoutineCategory === 'arms'
      ? e.category === 'biceps' || e.category === 'triceps'
      : e.category === liveRoutineCategory
  ).slice(0, 5);
  const currentLiveEx = liveExercises[liveCurrentExIndex] || liveExercises[0];

  const handleSetComplete = (exId: string, setIndex: number) => {
    const current = liveCompletedSets[exId] || [false, false, false, false];
    const updated = [...current];
    updated[setIndex] = !updated[setIndex];
    setLiveCompletedSets({ ...liveCompletedSets, [exId]: updated });
    if (updated[setIndex]) {
      setInitialSeconds(60);
      setTimerSeconds(60);
      setIsTimerRunning(true);
      showToast('تم تسجيل الجولة · بدأ مؤقت الراحة 60 ثانية');
    }
  };

  // ================= 7. 1RM CALCULATOR =================
  const [oneRmWeight, setOneRmWeight] = useState('80');
  const [oneRmReps, setOneRmReps] = useState('6');
  const computed1RM = (() => {
    const w = parseFloat(oneRmWeight) || 0;
    const r = parseInt(oneRmReps, 10) || 1;
    if (w <= 0 || r <= 0) return 0;
    return r === 1 ? w : Math.round(w * (1 + 0.0333 * r) * 10) / 10;
  })();

  const intensityZones = [
    { percent: 100, reps: '1', purpose: 'القوة القصوى' },
    { percent: 90, reps: '2–4', purpose: 'بناء القوة العضلية' },
    { percent: 80, reps: '6–8', purpose: 'الضخامة والقوة' },
    { percent: 70, reps: '10–12', purpose: 'الضخامة والحجم التدريبي' },
    { percent: 60, reps: '15+', purpose: 'التحمل والإحماء' },
  ];

  // ================= 8. PLATE CALCULATOR =================
  const [targetPlateWeight, setTargetPlateWeight] = useState('100');
  const [barWeight, setBarWeight] = useState<number>(20);
  const availablePlates = [25, 20, 15, 10, 5, 2.5, 1.25];
  const plateBreakdown = (() => {
    const target = parseFloat(targetPlateWeight) || 0;
    if (target <= barWeight) return [];
    let perSide = (target - barWeight) / 2;
    const result: { weight: number; count: number }[] = [];
    for (const plate of availablePlates) {
      const count = Math.floor((perSide + 0.001) / plate);
      if (count > 0) {
        result.push({ weight: plate, count });
        perSide -= count * plate;
      }
    }
    return result;
  })();

  // ================= 9. BODY FAT (NAVY) =================
  const [bfGender, setBfGender] = useState<'male' | 'female'>('male');
  const [bfHeight, setBfHeight] = useState('178');
  const [bfNeck, setBfNeck] = useState('38');
  const [bfWaist, setBfWaist] = useState('84');
  const [bfHip, setBfHip] = useState('96');
  const [bfWeight, setBfWeight] = useState('76');

  const calculatedBf = (() => {
    const h = parseFloat(bfHeight) || 0;
    const n = parseFloat(bfNeck) || 0;
    const w = parseFloat(bfWaist) || 0;
    const hp = parseFloat(bfHip) || 0;
    if (h <= 0 || n <= 0 || w <= 0) return null;
    if (bfGender === 'male') {
      if (w - n <= 0) return null;
      const val = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
      return Math.max(3, Math.min(55, Math.round(val * 10) / 10));
    }
    if (w + hp - n <= 0) return null;
    const val = 495 / (1.29579 - 0.35004 * Math.log10(w + hp - n) + 0.221 * Math.log10(h)) - 450;
    return Math.max(8, Math.min(60, Math.round(val * 10) / 10));
  })();

  const getBfLabel = (bf: number | null) => {
    if (bf === null) return '—';
    if (bfGender === 'male') {
      if (bf < 10) return 'منخفضة جداً (رياضي محترف)';
      if (bf < 15) return 'رياضية متناسقة';
      if (bf < 20) return 'لائقة ومتوسطة';
      if (bf < 25) return 'مرتفعة نسبياً';
      return 'مرتفعة (يُنصح بعجز سعرات)';
    }
    if (bf < 18) return 'منخفضة جداً (رياضية محترفة)';
    if (bf < 24) return 'رياضية متناسقة';
    if (bf < 30) return 'لائقة ومتوسطة';
    return 'مرتفعة (يُنصح بعجز سعرات)';
  };

  // ================= 10. SUPPLEMENTS =================
  const [suppWeight, setSuppWeight] = useState('75');
  const suppW = parseFloat(suppWeight) || 75;
  const suppPlan = [
    { name: 'كرياتين مونوهيدرات', dose: `${Math.max(3, Math.min(6, Math.round(suppW * 0.06)))} غ يومياً`, timing: 'في أي وقت يومياً دون فترة تحميل' },
    { name: 'واي بروتين (عند الحاجة)', dose: '25 إلى 35 غ / حصة', timing: 'لاستكمال الاحتياج اليومي من البروتين' },
    { name: 'كافيين', dose: `${Math.round(suppW * 3)} ملغ (بحد أقصى 400 ملغ)`, timing: 'قبل التمرين بـ 30 إلى 45 دقيقة' },
    { name: 'أوميغا 3', dose: '2,000 ملغ (EPA + DHA)', timing: 'مع إحدى الوجبات الرئيسية' },
    { name: 'فيتامين د3', dose: '2,000 وحدة دولية', timing: 'بعد استشارة طبيب أو فحص دم دوري' },
  ];

  // ================= 11. GROCERY LIST =================
  const [groceryBudget, setGroceryBudget] = useState<'budget' | 'standard' | 'premium'>('budget');
  const [groceryChecked, setGroceryChecked] = useState<{ [id: string]: boolean }>({});

  const groceryPacks = {
    budget: [
      { id: 'b1', name: 'بيض كامل', category: 'بروتين', amount: '60 بيضة' },
      { id: 'b2', name: 'صدور دجاج', category: 'بروتين', amount: '2.5 كغ' },
      { id: 'b3', name: 'شوفان حبة كاملة', category: 'كربوهيدرات', amount: '1 كغ' },
      { id: 'b4', name: 'أرز بسمتي', category: 'كربوهيدرات', amount: '2 كغ' },
      { id: 'b5', name: 'زبدة فول سوداني طبيعية', category: 'دهون صحية', amount: '500 غ' },
      { id: 'b6', name: 'موز وتفاح', category: 'فواكه', amount: '2 كغ' },
      { id: 'b7', name: 'زبادي طبيعي', category: 'ألبان', amount: '4 علب' },
    ],
    standard: [
      { id: 's1', name: 'صدور دجاج طازجة', category: 'بروتين', amount: '3 كغ' },
      { id: 's2', name: 'تونة معلبة بالماء', category: 'بروتين', amount: '6 علب' },
      { id: 's3', name: 'لحم بقري مفروم قليل الدهن', category: 'بروتين', amount: '1.5 كغ' },
      { id: 's4', name: 'بطاطا حلوة وبطاطس', category: 'كربوهيدرات', amount: '3 كغ' },
      { id: 's5', name: 'زيت زيتون بكر ممتاز', category: 'دهون صحية', amount: '1 لتر' },
      { id: 's6', name: 'لوز وجوز غير مملح', category: 'دهون صحية', amount: '300 غ' },
      { id: 's7', name: 'خضروات متنوعة', category: 'ألياف', amount: 'أسبوعية' },
    ],
    premium: [
      { id: 'p1', name: 'سمك سلمون فيليه', category: 'بروتين وأوميغا 3', amount: '1.5 كغ' },
      { id: 'p2', name: 'شرائح لحم بقري صافي', category: 'بروتين', amount: '1.5 كغ' },
      { id: 'p3', name: 'واي بروتين معزول', category: 'مكملات', amount: 'عبوة 2 كغ' },
      { id: 'p4', name: 'أفوكادو طازج', category: 'دهون صحية', amount: '6 حبات' },
      { id: 'p5', name: 'توت أزرق وفراولة', category: 'مضادات أكسدة', amount: '500 غ' },
      { id: 'p6', name: 'كرياتين مونوهيدرات نقي', category: 'مكملات', amount: '300 غ' },
      { id: 'p7', name: 'مياه معدنية غنية بالإلكترولايت', category: 'ترطيب', amount: '24 عبوة' },
    ],
  };

  const copyGroceryList = () => {
    const label = groceryBudget === 'budget' ? 'اقتصادية' : groceryBudget === 'standard' ? 'متوازنة' : 'متقدمة';
    const lines = [
      `قائمة التسوق الأسبوعية (${label}) — VOLKOV.SHADOW`,
      '----------------------------------',
      ...groceryPacks[groceryBudget].map(
        (i, idx) => `${idx + 1}. [${groceryChecked[i.id] ? 'تم' : ' '}] ${i.name} — ${i.amount}`
      ),
    ];
    navigator.clipboard?.writeText(lines.join('\n')).then(() => showToast('تم نسخ قائمة التسوق'));
  };

  // ================= 12. ATHLETE PERFORMANCE CARD =================
  const [athleteName, setAthleteName] = useState('اسم المتدرب');
  const [liftBench, setLiftBench] = useState('100');
  const [liftSquat, setLiftSquat] = useState('140');
  const [liftDeadlift, setLiftDeadlift] = useState('180');
  const totalLift = (parseFloat(liftBench) || 0) + (parseFloat(liftSquat) || 0) + (parseFloat(liftDeadlift) || 0);

  const copyAthleteCard = () => {
    const lines = [
      'بطاقة الأداء الرياضي — VOLKOV.SHADOW',
      '----------------------------------',
      `المتدرب: ${athleteName}`,
      `أيام الالتزام: ${currentChallengeDayNumber} / 30`,
      `ضغط الصدر: ${liftBench} كغ`,
      `السكوات: ${liftSquat} كغ`,
      `الرفعة المميتة: ${liftDeadlift} كغ`,
      `المجموع الثلاثي: ${totalLift} كغ`,
      '@volkov.shadow',
    ];
    navigator.clipboard?.writeText(lines.join('\n')).then(() => showToast('تم نسخ بيانات البطاقة'));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-right">
      {/* Subtle monochrome toast */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-white text-black text-xs font-semibold animate-fadeIn whitespace-nowrap">
          {toastMessage}
        </div>
      )}

      {/* Page Heading */}
      <div className="mb-8 pb-6 border-b border-zinc-900">
        <p className="text-xs text-zinc-500 mb-2">أدوات التدريب</p>
        <h1 className="text-2xl sm:text-4xl font-semibold text-white mb-2">
          مركز القياس والمتابعة
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl">
          أربع عشرة أداة منظمة في أربع مجموعات لتسجيل الأوزان وإدارة الجلسات وحساب الاحتياجات. تُحفظ بياناتك تلقائياً في جهازك دون اتصال.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-5 scrollbar-none">
        {TOOL_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 rounded-lg text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[38px] ${
                isActive
                  ? 'bg-white text-black font-semibold'
                  : 'bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Clean Scannable Tool Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 mb-10">
        {filteredTools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeSubTool === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => setActiveSubTool(tool.id)}
              className={`p-3.5 rounded-xl text-right flex items-center gap-3 cursor-pointer transition-colors min-h-[60px] border ${
                isActive
                  ? 'bg-zinc-900 border-white text-white'
                  : 'bg-zinc-950 border-zinc-800/90 text-zinc-300 hover:border-zinc-600 hover:text-white'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                  isActive ? 'bg-white text-black border-white' : 'bg-black text-zinc-400 border-zinc-800'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs sm:text-sm font-medium block truncate">{tool.title}</span>
                <span className="text-[11px] text-zinc-500 block truncate">{tool.subtitle}</span>
              </div>
              {isActive && <ChevronLeft className="w-4 h-4 text-zinc-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Active Tool Header Line */}
      <div className="flex items-center justify-between gap-3 mb-4 px-1 text-xs text-zinc-500">
        <span>الأداة النشطة: <strong className="text-zinc-200 font-medium">{activeToolMeta.title}</strong></span>
        <span className="font-mono-num">حفظ محلي تلقائي</span>
      </div>

      {/* ================= ACTIVE TOOL PANEL ================= */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-8 animate-fadeIn">

        {/* 1. 10-ROW WEIGHT TABLE GENERATOR */}
        {activeSubTool === 'weight_tracker' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-800">
              <div>
                <h2 className="text-xl font-semibold text-white">سجل أوزان التمارين (10 صفوف)</h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  اسم التمرين على اليمين والوزن بالكيلوغرام على اليسار، مع حفظ تلقائي داخل جهازك.
                </p>
              </div>
              {isTableGenerated && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleCopy10Table}
                    className="h-9 px-3.5 rounded-lg border border-zinc-700 hover:border-white text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ</span>
                  </button>
                  {confirmResetKey === 'table10' ? (
                    <button
                      onClick={() => {
                        setTableRows(Array.from({ length: 10 }, (_, i) => ({ id: i + 1, exerciseName: '', weightKg: '' })));
                        setConfirmResetKey(null);
                        showToast('تم تفريغ جميع الخانات');
                      }}
                      className="h-9 px-3.5 rounded-lg bg-white text-black text-xs font-semibold cursor-pointer"
                    >
                      تأكيد التفريغ
                    </button>
                  ) : (
                    <button
                      onClick={() => setConfirmResetKey('table10')}
                      className="h-9 px-3.5 rounded-lg border border-zinc-800 hover:border-zinc-500 text-zinc-400 hover:text-white text-xs font-medium cursor-pointer transition-colors"
                    >
                      تفريغ
                    </button>
                  )}
                </div>
              )}
            </div>

            {!isTableGenerated ? (
              <div className="py-12 px-4 text-center border border-dashed border-zinc-800 rounded-xl bg-black">
                <Scale className="w-7 h-7 text-zinc-500 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-white mb-2">جدول أوزان جاهز للتوليد</h3>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mb-6">
                  سيتم إنشاء جدول مكون من 10 صفوف منظمة لتسجيل تمارينك الأساسية وأوزانها الحالية.
                </p>
                <button
                  onClick={() => {
                    setIsTableGenerated(true);
                    showToast('تم توليد الجدول بنجاح');
                  }}
                  className="px-6 py-3 rounded-lg bg-white text-black hover:bg-zinc-200 text-sm font-semibold cursor-pointer transition-colors"
                >
                  توليد جدول الأوزان
                </button>
              </div>
            ) : (
              <div className="border border-zinc-800 rounded-xl overflow-hidden bg-black">
                <div className="grid grid-cols-12 bg-zinc-900/70 text-xs font-medium text-zinc-400 py-3 px-3 sm:px-4 border-b border-zinc-800">
                  <div className="col-span-2 sm:col-span-1 text-center">#</div>
                  <div className="col-span-6 sm:col-span-7 text-right">اسم التمرين</div>
                  <div className="col-span-4 text-left">الوزن (كغ)</div>
                </div>
                <div className="divide-y divide-zinc-900">
                  {tableRows.map((row) => (
                    <div key={row.id} className="grid grid-cols-12 items-center gap-2 p-2.5 sm:px-4">
                      <div className="col-span-2 sm:col-span-1 text-center font-mono-num text-xs text-zinc-500">
                        {String(row.id).padStart(2, '0')}
                      </div>
                      <div className="col-span-6 sm:col-span-7">
                        <input
                          type="text"
                          value={row.exerciseName}
                          onChange={(e) =>
                            setTableRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, exerciseName: e.target.value } : r)))
                          }
                          placeholder="اسم التمرين"
                          className="w-full h-10 bg-zinc-950 border border-zinc-800 focus:border-white rounded-lg px-3 text-xs sm:text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="col-span-4">
                        <div className="relative">
                          <input
                            type="text"
                            inputMode="decimal"
                            value={row.weightKg}
                            onChange={(e) =>
                              setTableRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, weightKg: e.target.value } : r)))
                            }
                            placeholder="0"
                            className="w-full h-10 bg-zinc-950 border border-zinc-800 focus:border-white rounded-lg px-3 pl-9 text-xs sm:text-sm font-mono-num text-white placeholder-zinc-600 focus:outline-none text-left transition-colors"
                          />
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-zinc-500 pointer-events-none">
                            كغ
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 2. 30-DAY COMMITMENT TRACKER */}
        {activeSubTool === 'streak' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-800">
              <div>
                <h2 className="text-xl font-semibold text-white">برنامج الالتزام (30 يوماً)</h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  يتحدث رقم اليوم تلقائياً كل يوم بناءً على تاريخ البداية المحفوظ في هاتفك.
                </p>
              </div>
              <div className="flex items-center gap-4 text-right shrink-0">
                <div>
                  <span className="text-[11px] text-zinc-500 block">اليوم الحالي</span>
                  <strong className="text-xl font-semibold text-white font-mono-num">
                    {currentChallengeDayNumber} / 30
                  </strong>
                </div>
                <div className="h-8 w-[1px] bg-zinc-800" />
                <div>
                  <span className="text-[11px] text-zinc-500 block">أيام متتالية</span>
                  <strong className="text-xl font-semibold text-white font-mono-num">
                    {streakDaysCount}
                  </strong>
                </div>
              </div>
            </div>

            {/* Progress line */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>نسبة التقدم</span>
                <span className="font-mono-num text-white">{Math.round((currentChallengeDayNumber / 30) * 100)}%</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-300"
                  style={{ width: `${Math.min(100, (currentChallengeDayNumber / 30) * 100)}%` }}
                />
              </div>
            </div>

            {/* 30-day grid */}
            <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((dayNum) => {
                const isPast = dayNum < currentChallengeDayNumber;
                const isCurrent = dayNum === currentChallengeDayNumber;
                return (
                  <div
                    key={dayNum}
                    className={`h-9 rounded-lg flex items-center justify-center font-mono-num text-xs border ${
                      isCurrent
                        ? 'bg-white text-black border-white font-semibold'
                        : isPast
                        ? 'bg-zinc-900 text-zinc-200 border-zinc-700'
                        : 'bg-black text-zinc-600 border-zinc-900'
                    }`}
                  >
                    {dayNum}
                  </div>
                );
              })}
            </div>

            {/* Daily tasks */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-zinc-300">
                  مهام اليوم <span className="font-mono-num text-zinc-500">({todayKey})</span>
                </span>
                {confirmResetKey === 'streak' ? (
                  <button
                    onClick={resetChallengeStart}
                    className="text-xs font-semibold bg-white text-black px-3 py-1 rounded-md cursor-pointer"
                  >
                    تأكيد البدء من اليوم 1
                  </button>
                ) : (
                  <button
                    onClick={() => setConfirmResetKey('streak')}
                    className="text-xs text-zinc-500 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    إعادة الضبط إلى اليوم 1
                  </button>
                )}
              </div>

              {[
                { id: 'gym' as const, label: 'إتمام جلسة التدريب المقررة' },
                { id: 'diet' as const, label: 'الالتزام بالسعرات والاحتياج البروتيني' },
                { id: 'water' as const, label: 'شرب الاحتياج اليومي من الماء' },
                { id: 'sleep' as const, label: 'النوم 7 ساعات على الأقل' },
              ].map((habit) => {
                const done = todayStreak[habit.id];
                return (
                  <button
                    key={habit.id}
                    onClick={() => toggleStreakHabit(habit.id)}
                    className={`w-full p-4 rounded-xl border text-right flex items-center justify-between gap-3 cursor-pointer transition-colors min-h-[56px] ${
                      done ? 'bg-zinc-900 border-zinc-500 text-white' : 'bg-black border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <span className="text-sm font-medium">{habit.label}</span>
                    <div
                      className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${
                        done ? 'bg-white border-white text-black' : 'border-zinc-700'
                      }`}
                    >
                      {done && <Check className="w-4 h-4 stroke-[2.5]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. REST TIMER */}
        {activeSubTool === 'timer' && (
          <div className="max-w-xl mx-auto text-center space-y-6 py-2">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h2 className="text-lg font-semibold text-white">مؤقت الراحة</h2>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="h-9 px-3 rounded-lg border border-zinc-800 text-zinc-300 hover:text-white text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span>{soundEnabled ? 'الصوت مفعّل' : 'مكتوم'}</span>
              </button>
            </div>

            <div className="py-6">
              <div className="text-6xl sm:text-7xl font-semibold text-white font-mono-num tracking-tight">
                {formatTimer(timerSeconds)}
              </div>
              <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden mt-6 max-w-sm mx-auto">
                <div
                  className="h-full bg-white transition-all duration-300"
                  style={{ width: `${Math.min(100, (timerSeconds / Math.max(1, initialSeconds)) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {[30, 60, 90, 120, 180].map((s) => (
                <button
                  key={s}
                  onClick={() => setTimerPreset(s)}
                  className={`h-10 px-4 rounded-lg text-xs font-mono-num cursor-pointer transition-colors border ${
                    initialSeconds === s
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-black text-zinc-300 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {s} ث
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="h-12 px-8 rounded-lg bg-white text-black hover:bg-zinc-200 font-semibold text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isTimerRunning ? 'إيقاف مؤقت' : 'بدء'}</span>
              </button>
              <button
                onClick={() => {
                  setIsTimerRunning(false);
                  setTimerSeconds(initialSeconds);
                }}
                className="h-12 px-5 rounded-lg border border-zinc-800 hover:border-zinc-500 text-zinc-300 hover:text-white text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>إعادة</span>
              </button>
            </div>
          </div>
        )}

        {/* 4. LIVE WORKOUT SESSION */}
        {activeSubTool === 'live_session' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-800">
              <div>
                <h2 className="text-xl font-semibold text-white">جلسة التدريب المباشرة</h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  تابع الجولات وسجّل أوزانك؛ يعمل مؤقت الراحة تلقائياً بعد كل جولة مكتملة.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-10 px-4 rounded-lg bg-black border border-zinc-800 font-mono-num text-sm text-white flex items-center">
                  {formatTimer(liveSessionSeconds)}
                </div>
                <button
                  onClick={() => setLiveSessionTimerRunning(!liveSessionTimerRunning)}
                  className="h-10 px-4 rounded-lg bg-white text-black text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {liveSessionTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{liveSessionTimerRunning ? 'إيقاف' : 'بدء'}</span>
                </button>
                <button
                  onClick={() => {
                    setLiveSessionTimerRunning(false);
                    setLiveSessionSeconds(0);
                  }}
                  className="h-10 w-10 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer"
                  aria-label="تصفير الوقت"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: 'chest', label: 'الصدر' },
                { id: 'back', label: 'الظهر' },
                { id: 'legs', label: 'الأرجل' },
                { id: 'shoulders', label: 'الأكتاف' },
                { id: 'arms', label: 'الذراعين' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setLiveRoutineCategory(cat.id as any);
                    setLiveCurrentExIndex(0);
                  }}
                  className={`h-9 px-4 rounded-lg text-xs whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                    liveRoutineCategory === cat.id
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-black text-zinc-400 border-zinc-800 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {currentLiveEx && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 rounded-xl overflow-hidden bg-black border border-zinc-800 p-3">
                  <div className="aspect-[4/3] bg-zinc-900 rounded-lg overflow-hidden flex items-center justify-center">
                    <img
                      src={currentLiveEx.gifUrl}
                      alt={currentLiveEx.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain bg-zinc-900"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">
                      تمرين <span className="font-mono-num">{liveCurrentExIndex + 1} / {liveExercises.length}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      {currentLiveEx.targetMuscles}
                    </div>
                    <h3 className="text-xl font-semibold text-white">{currentLiveEx.title}</h3>
                    <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">{currentLiveEx.description}</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[0, 1, 2, 3].map((idx) => {
                      const done = (liveCompletedSets[currentLiveEx.id] || [])[idx];
                      return (
                        <button
                          key={idx}
                          onClick={() => handleSetComplete(currentLiveEx.id, idx)}
                          className={`h-14 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-colors ${
                            done
                              ? 'bg-white text-black border-white font-semibold'
                              : 'bg-black text-zinc-300 border-zinc-800 hover:border-zinc-500'
                          }`}
                        >
                          <span className="text-xs">جولة {idx + 1}</span>
                          <span className="text-[10px] opacity-70">{done ? 'مكتملة' : 'تسجيل'}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <input
                      type="number"
                      placeholder="الوزن (كغ)"
                      value={liveWeightInputs[currentLiveEx.id] || ''}
                      onChange={(e) => setLiveWeightInputs({ ...liveWeightInputs, [currentLiveEx.id]: e.target.value })}
                      className="h-10 sm:w-32 bg-black border border-zinc-800 focus:border-white rounded-lg px-3 text-sm font-mono-num text-white focus:outline-none"
                    />
                    <input
                      type="number"
                      placeholder="التكرارات"
                      value={liveRepsInputs[currentLiveEx.id] || ''}
                      onChange={(e) => setLiveRepsInputs({ ...liveRepsInputs, [currentLiveEx.id]: e.target.value })}
                      className="h-10 sm:w-28 bg-black border border-zinc-800 focus:border-white rounded-lg px-3 text-sm font-mono-num text-white focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        const w = parseFloat(liveWeightInputs[currentLiveEx.id]) || 0;
                        const r = parseInt(liveRepsInputs[currentLiveEx.id], 10) || 10;
                        if (w <= 0) {
                          showToast('أدخل وزناً صحيحاً أولاً');
                          return;
                        }
                        const entry: WorkoutLogItem = {
                          id: Date.now().toString(),
                          date: todayKey,
                          exercise: currentLiveEx.title,
                          muscle: currentLiveEx.categoryArabic,
                          weight: w,
                          reps: r,
                          sets: 4,
                          rpe: 8,
                          notes: 'سُجّل أثناء الجلسة المباشرة',
                        };
                        setLogs([entry, ...logs]);
                        showToast(`تم حفظ ${w} كغ في سجل الأرقام`);
                      }}
                      className="h-10 px-5 rounded-lg bg-white text-black text-xs font-semibold cursor-pointer hover:bg-zinc-200 transition-colors"
                    >
                      حفظ في السجل
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-900">
                    <button
                      disabled={liveCurrentExIndex === 0}
                      onClick={() => setLiveCurrentExIndex((p) => Math.max(0, p - 1))}
                      className="h-9 px-4 rounded-lg border border-zinc-800 disabled:opacity-30 text-xs text-zinc-300 hover:text-white cursor-pointer"
                    >
                      السابق
                    </button>
                    <button
                      disabled={liveCurrentExIndex >= liveExercises.length - 1}
                      onClick={() => setLiveCurrentExIndex((p) => Math.min(liveExercises.length - 1, p + 1))}
                      className="h-9 px-4 rounded-lg bg-zinc-900 border border-zinc-700 disabled:opacity-30 text-xs text-white inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>التالي</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 5. WORKOUT PR LOGGER */}
        {activeSubTool === 'logger' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-zinc-800">
              <div>
                <h2 className="text-xl font-semibold text-white">سجل الأرقام القياسية</h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  وثّق أعلى أوزانك وتكراراتك لمراقبة التقدم التدريجي أسبوعاً بعد أسبوع.
                </p>
              </div>
              {logs.length > 0 && (
                <button
                  onClick={handleCopyLogs}
                  className="h-9 px-3.5 rounded-lg border border-zinc-700 hover:border-white text-white text-xs inline-flex items-center gap-1.5 cursor-pointer self-start"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>نسخ السجل</span>
                </button>
              )}
            </div>

            <form onSubmit={handleAddLog} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <input
                type="text"
                required
                placeholder="اسم التمرين"
                value={logExercise}
                onChange={(e) => setLogExercise(e.target.value)}
                className="lg:col-span-2 h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3.5 text-sm text-white focus:outline-none"
              />
              <select
                value={logMuscle}
                onChange={(e) => setLogMuscle(e.target.value)}
                className="h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3 text-sm text-white focus:outline-none"
              >
                {['الصدر', 'الظهر', 'الأرجل', 'الأكتاف', 'الذراعين', 'البطن'].map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <input
                type="number"
                required
                step="0.5"
                placeholder="الوزن (كغ)"
                value={logWeight}
                onChange={(e) => setLogWeight(e.target.value)}
                className="h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3 text-sm font-mono-num text-white focus:outline-none"
              />
              <input
                type="number"
                placeholder="التكرارات"
                value={logReps}
                onChange={(e) => setLogReps(e.target.value)}
                className="h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3 text-sm font-mono-num text-white focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 rounded-lg bg-white text-black hover:bg-zinc-200 text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة</span>
              </button>
              <input
                type="number"
                placeholder="الجولات"
                value={logSets}
                onChange={(e) => setLogSets(e.target.value)}
                className="h-10 bg-black border border-zinc-800 focus:border-white rounded-lg px-3 text-xs font-mono-num text-white focus:outline-none"
              />
              <input
                type="text"
                placeholder="ملاحظة (اختياري)"
                value={logNotes}
                onChange={(e) => setLogNotes(e.target.value)}
                className="lg:col-span-5 h-10 bg-black border border-zinc-800 focus:border-white rounded-lg px-3 text-xs text-white focus:outline-none"
              />
            </form>

            {logs.length === 0 ? (
              <div className="py-10 text-center border border-dashed border-zinc-800 rounded-xl text-xs text-zinc-500">
                لا توجد سجلات محفوظة حالياً. أضف أول تمرين في النموذج أعلاه.
              </div>
            ) : (
              <div className="overflow-x-auto border border-zinc-800 rounded-xl bg-black">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800 text-zinc-400 text-xs bg-zinc-900/60">
                      <th className="py-3 px-4 font-medium">التاريخ</th>
                      <th className="py-3 px-4 font-medium">التمرين</th>
                      <th className="py-3 px-4 font-medium">العضلة</th>
                      <th className="py-3 px-4 font-medium">الأداء</th>
                      <th className="py-3 px-4 font-medium">حذف</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900 text-xs sm:text-sm">
                    {logs.map((l) => (
                      <tr key={l.id}>
                        <td className="py-3 px-4 font-mono-num text-zinc-500 whitespace-nowrap">{l.date}</td>
                        <td className="py-3 px-4 text-white font-medium">{l.exercise}</td>
                        <td className="py-3 px-4 text-zinc-400 whitespace-nowrap">{l.muscle}</td>
                        <td className="py-3 px-4 font-mono-num text-white whitespace-nowrap">
                          {l.weight} كغ × {l.reps} × {l.sets}
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => setLogs(logs.filter((x) => x.id !== l.id))}
                            className="p-1.5 text-zinc-500 hover:text-white cursor-pointer"
                            aria-label="حذف السجل"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* 6. 1RM CALCULATOR */}
        {activeSubTool === 'onerm' && (
          <div className="space-y-6">
            <div className="pb-5 border-b border-zinc-800">
              <h2 className="text-xl font-semibold text-white">حاسبة أقصى وزن (1RM)</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                تقدير أقصى وزن لتكرار واحد وفق معادلة Epley وتحديد أحمال التدريب حسب النسبة المئوية.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-2">الوزن المرفوع (كغ)</label>
                  <input
                    type="number"
                    value={oneRmWeight}
                    onChange={(e) => setOneRmWeight(e.target.value)}
                    className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-4 font-mono-num text-base text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-2">عدد التكرارات</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={oneRmReps}
                    onChange={(e) => setOneRmReps(e.target.value)}
                    className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-4 font-mono-num text-base text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="bg-black border border-zinc-800 rounded-xl p-8 text-center">
                <span className="text-xs text-zinc-500 block mb-2">أقصى وزن تقديري (1RM)</span>
                <div className="text-5xl font-semibold text-white font-mono-num">
                  {computed1RM} <span className="text-xl text-zinc-400">كغ</span>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto border border-zinc-800 rounded-xl bg-black">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-400 text-xs bg-zinc-900/60">
                    <th className="py-3 px-4 font-medium">النسبة</th>
                    <th className="py-3 px-4 font-medium">الوزن المستهدف</th>
                    <th className="py-3 px-4 font-medium">التكرارات</th>
                    <th className="py-3 px-4 font-medium">الهدف التدريبي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900 text-xs sm:text-sm">
                  {intensityZones.map((z) => (
                    <tr key={z.percent}>
                      <td className="py-3 px-4 font-mono-num text-zinc-300">{z.percent}%</td>
                      <td className="py-3 px-4 font-mono-num font-semibold text-white">
                        {Math.round((computed1RM * z.percent) / 100)} كغ
                      </td>
                      <td className="py-3 px-4 font-mono-num text-zinc-400">{z.reps}</td>
                      <td className="py-3 px-4 text-zinc-300">{z.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 7. BARBELL PLATE CALCULATOR */}
        {activeSubTool === 'plates' && (
          <div className="space-y-6">
            <div className="pb-5 border-b border-zinc-800">
              <h2 className="text-xl font-semibold text-white">توزيع طارات البار</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                احسب الطارات المطلوبة لكل جانب من البار الأولمبي للوصول إلى الوزن الإجمالي المستهدف.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-2">الوزن الإجمالي المستهدف (كغ)</label>
                <input
                  type="number"
                  step="2.5"
                  value={targetPlateWeight}
                  onChange={(e) => setTargetPlateWeight(e.target.value)}
                  className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-4 font-mono-num text-base text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-2">وزن البار</label>
                <div className="grid grid-cols-2 gap-2">
                  {[20, 15].map((bw) => (
                    <button
                      key={bw}
                      onClick={() => setBarWeight(bw)}
                      className={`h-11 rounded-lg border text-sm font-mono-num cursor-pointer transition-colors ${
                        barWeight === bw
                          ? 'bg-white text-black border-white font-semibold'
                          : 'bg-black text-zinc-400 border-zinc-800 hover:text-white'
                      }`}
                    >
                      {bw} كغ
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-black border border-zinc-800 rounded-xl p-6">
              <p className="text-xs text-zinc-500 mb-4">الأوزان المطلوبة لكل جانب واحد:</p>
              {plateBreakdown.length === 0 ? (
                <p className="text-sm text-zinc-400">أدخل وزناً أكبر من وزن البار ({barWeight} كغ).</p>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  {plateBreakdown.map((item) => (
                    <div
                      key={item.weight}
                      className="px-4 py-3 rounded-lg border border-zinc-700 bg-zinc-950 text-center min-w-[92px]"
                    >
                      <div className="text-lg font-semibold text-white font-mono-num">{item.weight} كغ</div>
                      <div className="text-xs text-zinc-400 font-mono-num">× {item.count}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 8. WATER TRACKER */}
        {activeSubTool === 'water' && (
          <div className="max-w-xl mx-auto space-y-6">
            <div className="pb-5 border-b border-zinc-800">
              <h2 className="text-xl font-semibold text-white">متتبع الماء اليومي</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                يُقدَّر الاحتياج اليومي بمعدل 40 مل لكل كيلوغرام من وزن الجسم.
              </p>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-2">الوزن (كغ)</label>
              <input
                type="number"
                value={waterGoalWeight}
                onChange={(e) => setWaterGoalWeight(e.target.value)}
                className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-4 font-mono-num text-white focus:outline-none"
              />
            </div>

            <div className="bg-black border border-zinc-800 rounded-xl p-6 space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-xs text-zinc-500 block mb-1">تم شربه اليوم</span>
                  <div className="text-3xl font-semibold text-white font-mono-num">
                    {(currentWaterMl / 1000).toFixed(2)} لتر
                  </div>
                </div>
                <div className="text-left">
                  <span className="text-xs text-zinc-500 block mb-1">المتبقي</span>
                  <div className="text-lg font-medium text-zinc-300 font-mono-num">
                    {(waterRemainingMl / 1000).toFixed(2)} لتر
                  </div>
                </div>
              </div>

              <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                <div className="h-full bg-white transition-all duration-300" style={{ width: `${waterPercent}%` }} />
              </div>
              <div className="flex justify-between text-xs text-zinc-500 font-mono-num">
                <span>{waterPercent}% مكتمل</span>
                <span>الهدف: {(dailyWaterTargetMl / 1000).toFixed(2)} لتر</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[250, 500, 1000].map((ml) => (
                <button
                  key={ml}
                  onClick={() => setCurrentWaterMl((prev) => prev + ml)}
                  className="h-11 rounded-lg bg-white text-black hover:bg-zinc-200 font-semibold text-xs font-mono-num cursor-pointer transition-colors"
                >
                  +{ml} مل
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setCurrentWaterMl(0);
                showToast('تم تصفير عداد الماء');
              }}
              className="w-full h-10 rounded-lg border border-zinc-800 hover:border-zinc-500 text-zinc-400 hover:text-white text-xs cursor-pointer transition-colors"
            >
              تصفير العداد اليومي
            </button>
          </div>
        )}

        {/* 9. BODY FAT CALCULATOR (NAVY) */}
        {activeSubTool === 'bodyfat' && (
          <div className="space-y-6">
            <div className="pb-5 border-b border-zinc-800">
              <h2 className="text-xl font-semibold text-white">حاسبة نسبة الدهون (Navy)</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                تقدير نسبة دهون الجسم باستخدام قياسات شريط المتر بالسنتيمتر.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 max-w-xs">
              {[
                { id: 'male' as const, label: 'ذكر' },
                { id: 'female' as const, label: 'أنثى' },
              ].map((g) => (
                <button
                  key={g.id}
                  onClick={() => setBfGender(g.id)}
                  className={`h-10 rounded-lg border text-xs cursor-pointer ${
                    bfGender === g.id ? 'bg-white text-black border-white font-semibold' : 'bg-black text-zinc-400 border-zinc-800'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">الطول (سم)</label>
                <input type="number" value={bfHeight} onChange={(e) => setBfHeight(e.target.value)} className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3.5 font-mono-num text-white focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">الوزن (كغ)</label>
                <input type="number" value={bfWeight} onChange={(e) => setBfWeight(e.target.value)} className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3.5 font-mono-num text-white focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">محيط الرقبة (سم)</label>
                <input type="number" value={bfNeck} onChange={(e) => setBfNeck(e.target.value)} className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3.5 font-mono-num text-white focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">محيط الخصر (سم)</label>
                <input type="number" value={bfWaist} onChange={(e) => setBfWaist(e.target.value)} className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3.5 font-mono-num text-white focus:outline-none" />
              </div>
              {bfGender === 'female' && (
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">محيط الأرداف (سم)</label>
                  <input type="number" value={bfHip} onChange={(e) => setBfHip(e.target.value)} className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3.5 font-mono-num text-white focus:outline-none" />
                </div>
              )}
            </div>

            <div className="bg-black border border-zinc-800 rounded-xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div>
                <span className="text-xs text-zinc-500 block mb-1">نسبة الدهون التقديرية</span>
                <strong className="text-3xl font-semibold text-white font-mono-num">
                  {calculatedBf !== null ? `${calculatedBf}%` : '—'}
                </strong>
              </div>
              <div>
                <span className="text-xs text-zinc-500 block mb-1">التصنيف</span>
                <strong className="text-sm font-medium text-zinc-200">{getBfLabel(calculatedBf)}</strong>
              </div>
              <div>
                <span className="text-xs text-zinc-500 block mb-1">الكتلة غير الدهنية</span>
                <strong className="text-2xl font-semibold text-white font-mono-num">
                  {calculatedBf !== null
                    ? `${Math.round((parseFloat(bfWeight) || 0) * (1 - calculatedBf / 100) * 10) / 10} كغ`
                    : '—'}
                </strong>
              </div>
            </div>
          </div>
        )}

        {/* 10. SUPPLEMENTS */}
        {activeSubTool === 'supplements' && (
          <div className="space-y-6">
            <div className="pb-5 border-b border-zinc-800">
              <h2 className="text-xl font-semibold text-white">دليل جرعات المكملات الأساسية</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                المكملات عوامل مساعدة لا تغني عن التغذية الأساسية والنوم والتمرين المنتظم.
              </p>
            </div>
            <div className="max-w-xs">
              <label className="block text-xs text-zinc-400 mb-1.5">وزن الجسم (كغ)</label>
              <input
                type="number"
                value={suppWeight}
                onChange={(e) => setSuppWeight(e.target.value)}
                className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-4 font-mono-num text-white focus:outline-none"
              />
            </div>
            <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-xl bg-black">
              {suppPlan.map((item) => (
                <div key={item.name} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-medium text-white">{item.name}</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">{item.timing}</p>
                  </div>
                  <span className="font-mono-num text-xs sm:text-sm text-zinc-200 whitespace-nowrap">{item.dose}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 11. EXERCISE SUBSTITUTES */}
        {activeSubTool === 'substitutes' && (
          <div className="space-y-6">
            <div className="pb-5 border-b border-zinc-800">
              <h2 className="text-xl font-semibold text-white">بدائل التمارين</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                بدائل ميكانيكية متكافئة عند انشغال الجهاز أو وجود انزعاج مفصلي من التمرين الأساسي.
              </p>
            </div>
            <div className="space-y-4">
              {EXERCISE_SUBSTITUTES.map((sub) => (
                <div key={sub.original} className="p-5 rounded-xl bg-black border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-medium text-white">{sub.original}</h3>
                    <span className="text-xs text-zinc-500 whitespace-nowrap">{sub.muscle}</span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-400 pr-4 list-disc">
                    {sub.alternatives.map((alt) => (
                      <li key={alt}>{alt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 12. GROCERY LIST */}
        {activeSubTool === 'grocery' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-800">
              <div>
                <h2 className="text-xl font-semibold text-white">قائمة التسوق الأسبوعية</h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  اختر الفئة المناسبة لميزانيتك وانسخ القائمة إلى هاتفك.
                </p>
              </div>
              <button
                onClick={copyGroceryList}
                className="h-9 px-4 rounded-lg bg-white text-black text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ القائمة</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'budget' as const, title: 'اقتصادية' },
                { id: 'standard' as const, title: 'متوازنة' },
                { id: 'premium' as const, title: 'متقدمة' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setGroceryBudget(t.id)}
                  className={`h-11 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors ${
                    groceryBudget === t.id
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-black text-zinc-400 border-zinc-800 hover:text-white'
                  }`}
                >
                  {t.title}
                </button>
              ))}
            </div>

            <div className="divide-y divide-zinc-900 border border-zinc-800 rounded-xl bg-black">
              {groceryPacks[groceryBudget].map((item) => {
                const checked = !!groceryChecked[item.id];
                return (
                  <button
                    key={item.id}
                    onClick={() => setGroceryChecked({ ...groceryChecked, [item.id]: !checked })}
                    className="w-full p-4 flex items-center justify-between gap-3 text-right cursor-pointer hover:bg-zinc-950 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                          checked ? 'bg-white border-white text-black' : 'border-zinc-700'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </div>
                      <div className="min-w-0">
                        <span className={`text-sm block truncate ${checked ? 'line-through text-zinc-500' : 'text-white'}`}>
                          {item.name}
                        </span>
                        <span className="text-[11px] text-zinc-500">{item.category}</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono-num text-zinc-300 shrink-0">{item.amount}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 13. ATHLETE PERFORMANCE CARD */}
        {activeSubTool === 'beast_card' && (
          <div className="space-y-6">
            <div className="pb-5 border-b border-zinc-800">
              <h2 className="text-xl font-semibold text-white">بطاقة الأداء الرياضي</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                ملخص منظم لأرقامك الأساسية وأيام التزامك جاهز للمشاركة.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">الاسم</label>
                  <input
                    type="text"
                    value={athleteName}
                    onChange={(e) => setAthleteName(e.target.value)}
                    className="w-full h-11 bg-black border border-zinc-800 focus:border-white rounded-lg px-3.5 text-sm text-white focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">ضغط الصدر</label>
                    <input type="number" value={liftBench} onChange={(e) => setLiftBench(e.target.value)} className="w-full h-10 bg-black border border-zinc-800 focus:border-white rounded-lg px-2 text-sm font-mono-num text-center text-white focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">السكوات</label>
                    <input type="number" value={liftSquat} onChange={(e) => setLiftSquat(e.target.value)} className="w-full h-10 bg-black border border-zinc-800 focus:border-white rounded-lg px-2 text-sm font-mono-num text-center text-white focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">الرفعة المميتة</label>
                    <input type="number" value={liftDeadlift} onChange={(e) => setLiftDeadlift(e.target.value)} className="w-full h-10 bg-black border border-zinc-800 focus:border-white rounded-lg px-2 text-sm font-mono-num text-center text-white focus:outline-none" />
                  </div>
                </div>
                <button
                  onClick={copyAthleteCard}
                  className="w-full h-11 rounded-lg bg-white text-black hover:bg-zinc-200 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>نسخ بيانات البطاقة</span>
                </button>
              </div>

              <div className="lg:col-span-7">
                <div className="max-w-md mx-auto bg-black border border-zinc-700 rounded-2xl p-6 sm:p-7 space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden border border-zinc-700 shrink-0">
                        <img src="/coach.jpg" alt="VOLKOV.SHADOW" className="w-full h-full object-cover grayscale" />
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-white block tracking-wider" dir="ltr">
                          VOLKOV.SHADOW
                        </span>
                        <span className="text-[11px] text-zinc-500">سجل الأداء</span>
                      </div>
                    </div>
                    <span className="font-mono-num text-xs text-zinc-300">
                      يوم {currentChallengeDayNumber} / 30
                    </span>
                  </div>

                  <div className="text-center py-2">
                    <span className="text-[11px] text-zinc-500 block mb-1">المتدرب</span>
                    <h3 className="text-2xl font-semibold text-white">{athleteName || 'اسم المتدرب'}</h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: 'ضغط الصدر', value: liftBench },
                      { label: 'السكوات', value: liftSquat },
                      { label: 'الرفعة المميتة', value: liftDeadlift },
                    ].map((l) => (
                      <div key={l.label} className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-center">
                        <span className="text-[10px] text-zinc-500 block mb-1">{l.label}</span>
                        <strong className="text-lg font-semibold text-white font-mono-num">{l.value}</strong>
                        <span className="text-[10px] text-zinc-500 block">كغ</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-zinc-950 border border-zinc-800">
                    <span className="text-xs text-zinc-400">المجموع الثلاثي</span>
                    <strong className="text-base font-semibold text-white font-mono-num">{totalLift} كغ</strong>
                  </div>

                  <div className="pt-3 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-500">
                    <span dir="ltr">@volkov.shadow</span>
                    <span className="font-mono-num">{todayKey}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 14. WARM-UP PROTOCOL */}
        {activeSubTool === 'warmup' && (
          <div className="space-y-6">
            <div className="pb-5 border-b border-zinc-800">
              <h2 className="text-xl font-semibold text-white">بروتوكول الإحماء والوقاية</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                روتين تحمية لمدة 7 إلى 10 دقائق قبل الدخول في الجولات الأساسية.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-black border border-zinc-800 space-y-4">
                <h3 className="text-sm font-semibold text-white pb-2 border-b border-zinc-900">
                  الجزء العلوي (صدر · ظهر · أكتاف)
                </h3>
                <div className="rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800 h-40 flex items-center justify-center">
                  <img
                    src="https://fitnessprogramer.com/wp-content/uploads/2021/06/Arm-Circles.gif"
                    alt="دوران الذراعين"
                    referrerPolicy="no-referrer"
                    className="h-full object-contain"
                  />
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 pr-4 list-disc">
                  <li>دوران الذراعين والأكتاف: 15 دورة للأمام و15 للخلف.</li>
                  <li>تدوير الكفة المدورة بحبل مقاومة خفيف: 15 تكراراً.</li>
                  <li>جولتان خفيفتان من أول تمرين قبل الوصول لوزن العمل.</li>
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-black border border-zinc-800 space-y-4">
                <h3 className="text-sm font-semibold text-white pb-2 border-b border-zinc-900">
                  الجزء السفلي (أرجل · حوض · كاحل)
                </h3>
                <div className="rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800 h-40 flex items-center justify-center">
                  <img
                    src="https://fitnessprogramer.com/wp-content/uploads/2021/05/bodyweight-squat.gif"
                    alt="سكوات بوزن الجسم"
                    referrerPolicy="no-referrer"
                    className="h-full object-contain"
                  />
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 pr-4 list-disc">
                  <li>تأرجح الساقين لفتح الحوض: 15 تكراراً لكل جهة.</li>
                  <li>سكوات بوزن الجسم مع ثبات أسفل الحركة 20 ثانية.</li>
                  <li>تحريك الكاحل للأمام لزيادة مرونة النزول في السكوات.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
