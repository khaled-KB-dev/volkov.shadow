import React, { useState, useEffect, useRef } from 'react';
import { 
  Timer, Dumbbell, RefreshCw, Droplets, ShieldCheck, Flame, 
  Play, Pause, RotateCcw, Plus, Trash2, Check, Copy, Sparkles, 
  ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Scale, Award, HeartHandshake, AlertCircle, 
  Volume2, VolumeX, History, ArrowRight, Pill, Activity, Zap, CheckCircle2,
  Calendar, Music, Radio, ShoppingBag, Share2, CheckSquare, Square,
  Target, Info, Layers, Eye, LayoutGrid, ListFilter
} from 'lucide-react';
import { EXERCISES_DATA, Exercise } from '../data/exercisesData';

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

interface TraineeToolkitProps {
  initialSubTool?: 'live_session' | 'timer' | 'onerm' | 'grocery' | 'beast_card' | 'water' | 'streak' | 'logger' | 'weight_tracker' | 'supplements' | 'bodyfat' | 'substitutes' | 'plates' | 'warmup';
}

export const TraineeToolkit: React.FC<TraineeToolkitProps> = ({ initialSubTool = 'streak' }) => {
  const [activeSubTool, setActiveSubTool] = useState<
    'live_session' | 'timer' | 'onerm' | 'grocery' | 'beast_card' | 'water' | 'streak' | 'logger' | 'weight_tracker' | 'supplements' | 'bodyfat' | 'substitutes' | 'plates' | 'warmup'
  >(initialSubTool);

  const [toolsViewMode, setToolsViewMode] = useState<'cards' | 'grid'>('cards');
  const toolsScrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollTools = (direction: 'left' | 'right') => {
    if (toolsScrollContainerRef.current) {
      const scrollAmount = 320;
      toolsScrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    if (initialSubTool) {
      setActiveSubTool(initialSubTool);
    }
  }, [initialSubTool]);

  // ================= 1. REST TIMER STATE =================
  const [timerSeconds, setTimerSeconds] = useState<number>(60);
  const [initialSeconds, setInitialSeconds] = useState<number>(60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Play synthesized audio chime
  const playBeep = () => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const notes = [587.33, 739.99, 880]; // D5, F#5, A5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);
        gain.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.12);
        osc.stop(ctx.currentTime + i * 0.12 + 0.35);
      });

      if ('vibrate' in navigator) {
        navigator.vibrate([200, 100, 200]);
      }
    } catch (e) {
      console.warn('Audio not available', e);
    }
  };

  useEffect(() => {
    if (isTimerRunning) {
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current as NodeJS.Timeout);
            setIsTimerRunning(false);
            playBeep();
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

  const handleStartTimer = (secs?: number) => {
    const s = secs !== undefined ? secs : timerSeconds;
    if (secs !== undefined) {
      setInitialSeconds(secs);
      setTimerSeconds(secs);
    }
    setIsTimerRunning(true);
  };

  const handlePauseTimer = () => {
    setIsTimerRunning(false);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(initialSeconds);
  };

  const handleAdjustTimer = (diff: number) => {
    setTimerSeconds((prev) => Math.max(5, prev + diff));
    setInitialSeconds((prev) => Math.max(5, prev + diff));
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // ================= 2. WORKOUT LOGGER STATE =================
  const [logs, setLogs] = useState<WorkoutLogItem[]>(() => {
    try {
      const saved = localStorage.getItem('volkov_workout_logs');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      {
        id: '1',
        date: new Date().toISOString().split('T')[0],
        exercise: 'بنش بريس بالبار (Bench Press)',
        muscle: 'الصدر',
        weight: 85,
        reps: 8,
        sets: 4,
        rpe: 8.5,
        notes: 'إحماء جيد وأداء سليم بدون تقوس زائد'
      }
    ];
  });

  const [logExercise, setLogExercise] = useState('');
  const [logMuscle, setLogMuscle] = useState('الصدر');
  const [logWeight, setLogWeight] = useState('');
  const [logReps, setLogReps] = useState('8');
  const [logSets, setLogSets] = useState('4');
  const [logRpe, setLogRpe] = useState('8');
  const [logNotes, setLogNotes] = useState('');
  const [copiedLogNotice, setCopiedLogNotice] = useState(false);

  // ================= 2.5 10-ROW EXERCISE & WEIGHT TABLE GENERATOR STATE =================
  const [isTableGenerated, setIsTableGenerated] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('volkov_10_table_generated');
      return saved === 'true';
    } catch (e) {
      return false;
    }
  });

  const [tableRows, setTableRows] = useState<ExerciseWeightRow[]>(() => {
    try {
      const saved = localStorage.getItem('volkov_10_exercise_weights');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    // Default 10 rows
    const defaultExercises = [
      'بنش بريس مستوي (Bench Press)',
      'سكوات خلفي بالبار (Squat)',
      'ديدليفت تقليدي (Deadlift)',
      'سحب بار منحني (Barbell Row)',
      'ضغط أكتاف عسكري (Overhead Press)',
      'سحب عالي للظهر (Lat Pulldown)',
      'دفع أرجل (Leg Press)',
      'بايسبس بالبار (Barbell Curl)',
      'ترايسبس بالكيبل (Tricep Pushdown)',
      'ديدليفت روماني (Romanian Deadlift)'
    ];
    return Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      exerciseName: defaultExercises[i] || `تمرين ${i + 1}`,
      weightKg: i === 0 ? '80' : ''
    }));
  });

  const [tableCopiedNotice, setTableCopiedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('volkov_10_exercise_weights', JSON.stringify(tableRows));
      localStorage.setItem('volkov_10_table_generated', isTableGenerated ? 'true' : 'false');
    } catch (e) {}
  }, [tableRows, isTableGenerated]);

  const handleGenerate10Table = () => {
    setIsTableGenerated(true);
  };

  const handleUpdateRowExercise = (id: number, exerciseName: string) => {
    setTableRows(prev => prev.map(r => r.id === id ? { ...r, exerciseName } : r));
  };

  const handleUpdateRowWeight = (id: number, weightKg: string) => {
    setTableRows(prev => prev.map(r => r.id === id ? { ...r, weightKg } : r));
  };

  const handleReset10Table = () => {
    if (window.confirm('هل تريد إعادة تفريغ جدول الأوزان والتمارين؟')) {
      const reset = Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        exerciseName: '',
        weightKg: ''
      }));
      setTableRows(reset);
    }
  };

  const handleCopy10Table = () => {
    let text = `====================================\n`;
    text += `🏋️‍♂️ جدول أوزان وتمارين الأبطال (10 تمارين) - VOLKOV.SHADOW\n`;
    text += `====================================\n\n`;
    tableRows.forEach((row) => {
      const name = row.exerciseName.trim() || `تمرين #${row.id}`;
      const weight = row.weightKg.trim() ? `${row.weightKg} كغ` : '—';
      text += `${row.id}. [${name}] ➔ ${weight}\n`;
    });
    text += `\n#VOLKOV_SHADOW #BeastMode 💪`;
    navigator.clipboard.writeText(text).then(() => {
      setTableCopiedNotice(true);
      setTimeout(() => setTableCopiedNotice(false), 2500);
    });
  };

  useEffect(() => {
    try {
      localStorage.setItem('volkov_workout_logs', JSON.stringify(logs));
    } catch (e) {}
  }, [logs]);

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logExercise.trim() || !logWeight) return;

    const newLog: WorkoutLogItem = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      exercise: logExercise.trim(),
      muscle: logMuscle,
      weight: parseFloat(logWeight) || 0,
      reps: parseInt(logReps) || 0,
      sets: parseInt(logSets) || 0,
      rpe: parseFloat(logRpe) || 8,
      notes: logNotes.trim()
    };

    setLogs([newLog, ...logs]);
    setLogExercise('');
    setLogWeight('');
    setLogNotes('');
  };

  const handleDeleteLog = (id: string) => {
    setLogs(logs.filter((l) => l.id !== id));
  };

  const handleCopyLogs = () => {
    if (logs.length === 0) return;
    let text = `====================================\n`;
    text += `📊 سجل تماريني وأوزاني - Volkov Team\n`;
    text += `====================================\n\n`;
    logs.forEach((item, idx) => {
      text += `${idx + 1}. [${item.date}] ${item.exercise} (${item.muscle})\n`;
      text += `   - الوزن: ${item.weight} كغ | التكرارات: ${item.reps} | المجموعات: ${item.sets}\n`;
      text += `   - شدة الجهد (RPE): ${item.rpe}/10\n`;
      if (item.notes) text += `   - ملاحظة: ${item.notes}\n`;
      text += `\n`;
    });
    navigator.clipboard.writeText(text).then(() => {
      setCopiedLogNotice(true);
      setTimeout(() => setCopiedLogNotice(false), 2500);
    });
  };

  // ================= 3. EXERCISE SUBSTITUTES MATRIX =================
  const [subSearch, setSubSearch] = useState('');
  const substitutesDatabase = [
    {
      original: 'سكوات خلفي بالبار (Barbell Back Squat)',
      muscle: 'الأرجل الأمامية والمؤخرة',
      reason: 'ألم أسفل الظهر / عدم توفر راك / رغبة في عزل الفخذ',
      alternatives: [
        { name: 'جوبلت سكوات بالدامبل (Goblet Squat)', benefit: 'ضغط أقل بكثير على العمود الفقري ومثالي للإتقان الحركي.' },
        { name: 'ليج بريس (Leg Press Machine)', benefit: 'عزل هائل لعضلة الكوادز بأوزان ثقيلة دون حمل على أسفل الظهر.' },
        { name: 'بولغاريان سبليت سكوات (Bulgarian Split Squat)', benefit: 'أفضل تمرين لمعالجة عدم توازن القوة بين القدمين وبناء كتلة قوية.' },
        { name: 'هاك سكوات (Hack Squat Machine)', benefit: 'مسار ثابت يضع الحمل 100% على عضلات الفخذين.' }
      ]
    },
    {
      original: 'بنش بريس مستوي بالبار (Barbell Bench Press)',
      muscle: 'الصدر الأوسط والأمامي',
      reason: 'ألم الكتف / عدم وجود مساعد (Spotter) / الازدحام',
      alternatives: [
        { name: 'ضغط صدر بالدامبلز (Dumbbell Bench Press)', benefit: 'مدى حركي أعمق وتوزيع أحمال أكثر أماناً وتماثلاً على مفصل الكتف.' },
        { name: 'جهاز ضغط الصدر (Chest Press Machine)', benefit: 'أمان كامل عند الوصول للفشل العضلي التام دون خطر سقوط الوزن.' },
        { name: 'تمرين المتوازي مع وزن أو بدون (Dips)', benefit: 'بناء وحشي لقاعدة الصدر السفلية والترايسبس.' },
        { name: 'تمرين الضغط المعدل بالأوزان (Weighted Pushups)', benefit: 'تفعيل قوي للجذع وعضلات الصدر بأي مكان.' }
      ]
    },
    {
      original: 'سحب الظهر عقلة (Pull-ups / Chin-ups)',
      muscle: 'الظهر العلوي واللاتس (Lats)',
      reason: 'صعوبة رفع وزن الجسم بالكامل أو نقص القوة الأولية',
      alternatives: [
        { name: 'سحب علوي بالكيبل (Lat Pulldown)', benefit: 'نفس مسار الحركة تماماً مع القدرة على ضبط الوزن بدقة تناسب قوتك.' },
        { name: 'عقلة مساعدة بالباند المطاطي (Banded Pull-ups)', benefit: 'المساعدة في الجزء السفلي الأصعب وتطوير القوة العصبية للعقلة.' },
        { name: 'سحب أسترالي أفقي (Inverted Rows)', benefit: 'تقوية الظهر العلوي والقبضة بزاوية مائلة مريحة.' },
        { name: 'جهاز العقلة المساعدة (Assisted Pull-up Machine)', benefit: 'تخفيف الوزن تدريجياً حتى تتقن وزن جسمك كاملاً.' }
      ]
    },
    {
      original: 'ديدليفت تقليدي (Conventional Deadlift)',
      muscle: 'السلسلة الخلفية (الظهر، الهامسترينغ، الجلوتس)',
      reason: 'تجنب الإجهاد العصبي الشديد أو آلام الفقرات القطنية',
      alternatives: [
        { name: 'ديدليفت روماني بالدامبلز (Romanian Deadlift - RDL)', benefit: 'تركيز نقي ومباشر على أوتار المأبض (Hamstrings) والمؤخرة بأمان أكبر.' },
        { name: 'ديدليفت تراب بار (Trap Bar Deadlift)', benefit: 'مركز الثقل داخل الجسم يقلل عزم الانحناء على أسفل الظهر بنسبة 40%.' },
        { name: 'جهاز الهايبر إكستنشن للظهر (Hyperextensions)', benefit: 'تقوية عضلات نصب العمود الفقري بدون حمل أوزان حرة خطرة.' },
        { name: 'تمرين الهيب ثرست بالبار (Hip Thrust)', benefit: 'التمرين الأقوى لعزل وبناء عضلات الجلوتس دون لمس الظهر.' }
      ]
    },
    {
      original: 'ضغط كتف بالبار وقوفاً (Overhead Military Press)',
      muscle: 'الكتف الأمامي والجانبي والترايسبس',
      reason: 'احتكاك مفصل الكتف أو تقوس أسفل الظهر عند الثقل',
      alternatives: [
        { name: 'ضغط كتف بالدامبلز جالساً (Seated DB Shoulder Press)', benefit: 'دعم كامل للظهر بواسطة المسند وتعديل زاوية المعصم بحرية.' },
        { name: 'ضغط كتف جهاز سميث (Smith Machine Shoulder Press)', benefit: 'استقرار وثبات تام يتيح لك التركيز على الدفع العضلي فقط.' },
        { name: 'ضغط الكتف بالأرض (Pike Pushups)', benefit: 'تمرين وزن جسم رائع لبناء قوة الكتف في أي مكان.' },
        { name: 'ضغط كتف بذراع واحدة بالبار (Landmine Press)', benefit: 'أفضل مسار مائل وآمن جداً لمن يعانون من إصابات الكتف السابقة.' }
      ]
    },
    {
      original: 'بايسبس بار مستقيم (Standing Barbell Curl)',
      muscle: 'البايسبس وعضلة الذراع',
      reason: 'ألم في مفصل المعصم (Wrist Pain)',
      alternatives: [
        { name: 'بايسبس بالبار الزجزاج (EZ-Bar Curl)', benefit: 'الزاوية المائلة تخفف التواء المعصم وتمنع آلام الأوتار.' },
        { name: 'هامر كيرل بالدامبلز (Hammer Curl)', benefit: 'يستهدف عضلة Brachialis التي تدفع البايسبس للأعلى ليعطي مظهراً أضخم للذراع.' },
        { name: 'بايسبس على البنش المائل (Incline Dumbbell Curl)', benefit: 'تمدد أقصى للرأس الطويل للبايسبس بمدى حركي كامل.' },
        { name: 'بايسبس كيبل حبل (Cable Rope Curl)', benefit: 'توتر عضلي ثابت طوال الحركة من البداية وحتى القمة.' }
      ]
    }
  ];

  const filteredSubstitutes = substitutesDatabase.filter((s) => {
    const q = subSearch.toLowerCase().trim();
    if (!q) return true;
    return (
      s.original.toLowerCase().includes(q) ||
      s.muscle.toLowerCase().includes(q) ||
      s.alternatives.some((a) => a.name.toLowerCase().includes(q) || a.benefit.toLowerCase().includes(q))
    );
  });

  // ================= 4. PLATE CALCULATOR =================
  const [targetWeight, setTargetWeight] = useState<number>(100);
  const [barWeight, setBarWeight] = useState<number>(20);

  const calculatePlates = () => {
    let remainingPerSide = Math.max(0, (targetWeight - barWeight) / 2);
    const availablePlates = [25, 20, 15, 10, 5, 2.5, 1.25];
    const result: { weight: number; count: number }[] = [];

    availablePlates.forEach((p) => {
      const count = Math.floor(remainingPerSide / p);
      if (count > 0) {
        result.push({ weight: p, count });
        remainingPerSide = +(remainingPerSide - count * p).toFixed(2);
      }
    });

    return { platesPerSide: result, leftover: remainingPerSide };
  };

  const plateCalcResult = calculatePlates();

  // ================= 5. WATER TRACKER STATE =================
  const [dailyGoalMl, setDailyGoalMl] = useState<number>(3500);
  const [currentWaterMl, setCurrentWaterMl] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('volkov_water_intake');
      if (saved) return parseInt(saved);
    } catch (e) {}
    return 1500;
  });
  const [waterResetToast, setWaterResetToast] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem('volkov_water_intake', currentWaterMl.toString());
    } catch (e) {}
  }, [currentWaterMl]);

  const handleAddWater = (ml: number) => {
    setCurrentWaterMl((prev) => Math.min(6000, prev + ml));
  };

  const handleEmptyWaterTank = () => {
    setCurrentWaterMl(0);
    setWaterResetToast(true);
    setTimeout(() => setWaterResetToast(false), 3000);
  };

  const waterPercentage = Math.min(100, Math.round((currentWaterMl / dailyGoalMl) * 100));

  // ================= 6. SUPPLEMENTS & CREATINE PROTOCOL =================
  const [bodyWeightKg, setBodyWeightKg] = useState<number>(75);
  const [creatineProtocol, setCreatineProtocol] = useState<'maintenance' | 'loading'>('maintenance');

  const calculatedCreatineLoading = +(bodyWeightKg * 0.3).toFixed(0);
  const calculatedCreatineMaint = 5; // Standard 5g
  const waterForCreatine = +(bodyWeightKg * 0.045).toFixed(1);

  // ================= 7. US NAVY BODY FAT CALCULATOR =================
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [heightCm, setHeightCm] = useState<number>(178);
  const [waistCm, setWaistCm] = useState<number>(84);
  const [neckCm, setNeckCm] = useState<number>(39);
  const [hipCm, setHipCm] = useState<number>(98); // Female only

  const calculateNavyBodyFat = () => {
    let bf = 15;
    if (gender === 'male') {
      const diff = waistCm - neckCm;
      if (diff > 0 && heightCm > 0) {
        bf = 495 / (1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(heightCm)) - 450;
      }
    } else {
      const diff = waistCm + hipCm - neckCm;
      if (diff > 0 && heightCm > 0) {
        bf = 495 / (1.29579 - 0.35004 * Math.log10(diff) + 0.22100 * Math.log10(heightCm)) - 450;
      }
    }
    return Math.max(4, Math.min(50, Math.round(bf * 10) / 10));
  };

  const calculatedBf = calculateNavyBodyFat();

  const getBfCategory = (bf: number, g: 'male' | 'female') => {
    if (g === 'male') {
      if (bf <= 7) return { label: 'نشافية مسرح / أبطال بطولات 🔥', color: 'text-amber-400', desc: 'أوردة بارزة وعضلات مقسمة بدقة عالية جداً' };
      if (bf <= 12) return { label: 'جسم رياضي مشدود ومثالي (Six-Packs) ⚡', color: 'text-cyan-400', desc: 'عضلات بطن واضحة ونسبة دهون صحية رائعة' };
      if (bf <= 17) return { label: 'لياقة ممتازة وجسم صحي 💪', color: 'text-emerald-400', desc: 'قوة عضلية ممتازة مع دهون معتدلة' };
      if (bf <= 24) return { label: 'مستوى دهون متوسط ⚠️', color: 'text-yellow-400', desc: 'يُنصح ببدء خطة تنشيف خفيفة' };
      return { label: 'نسبة دهون مرتفعة 🚨', color: 'text-rose-400', desc: 'يُفضل الالتزام بنظام عجز حراري لحرق الدهون وحماية المفاصل' };
    } else {
      if (bf <= 15) return { label: 'نشافية رياضية عالية 🔥', color: 'text-amber-400', desc: 'مستوى بطولات ولياقة بدنية متقدمة' };
      if (bf <= 22) return { label: 'جسم رياضي ومثالي ⚡', color: 'text-cyan-400', desc: 'مظهر متناسق وقوة عالية' };
      if (bf <= 28) return { label: 'صحي ومتناسق 💪', color: 'text-emerald-400', desc: 'مستوى طبيعي وصحي جداً' };
      return { label: 'نسبة دهون مرتفعة 🚨', color: 'text-rose-400', desc: 'يُنصح بجدول غذائي منضبط' };
    }
  };

  const bfCategoryInfo = getBfCategory(calculatedBf, gender);

  // ================= 8. 30-DAY BEAST STREAK TRACKER (LOCALSTORAGE PERSISTENT) =================
  const [challengeStartDate, setChallengeStartDate] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('volkov_challenge_start_date');
      if (saved) return saved;
    } catch (e) {}
    const today = new Date().toISOString().split('T')[0];
    try {
      localStorage.setItem('volkov_challenge_start_date', today);
    } catch (e) {}
    return today;
  });

  const [streakData, setStreakData] = useState<{ [dateKey: string]: { gym: boolean; diet: boolean; water: boolean; sleep: boolean } }>(() => {
    try {
      const saved = localStorage.getItem('volkov_discipline_streak');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {};
  });

  const todayKey = new Date().toISOString().split('T')[0];
  const todayStreak = streakData[todayKey] || { gym: false, diet: false, water: false, sleep: false };

  useEffect(() => {
    try {
      localStorage.setItem('volkov_discipline_streak', JSON.stringify(streakData));
    } catch (e) {}
  }, [streakData]);

  const toggleStreakHabit = (habit: 'gym' | 'diet' | 'water' | 'sleep') => {
    setStreakData({
      ...streakData,
      [todayKey]: {
        ...todayStreak,
        [habit]: !todayStreak[habit]
      }
    });
  };

  // Calculate current challenge day (1 to 30)
  const calculateCurrentChallengeDay = () => {
    try {
      const start = new Date(challengeStartDate);
      const now = new Date(todayKey);
      const diffTime = Math.abs(now.getTime() - start.getTime());
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return Math.min(30, Math.max(1, diffDays));
    } catch (e) {
      return 1;
    }
  };

  const currentChallengeDayNumber = calculateCurrentChallengeDay();

  const resetChallengeStart = () => {
    const today = new Date().toISOString().split('T')[0];
    setChallengeStartDate(today);
    try {
      localStorage.setItem('volkov_challenge_start_date', today);
    } catch (e) {}
  };

  const calculateConsecutiveDays = () => {
    let count = 0;
    const now = new Date();
    for (let i = 0; i < 30; i++) {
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

  // ================= 10. LIVE GYM WORKOUT SESSION STATE =================
  const [liveRoutineCategory, setLiveRoutineCategory] = useState<'chest' | 'back' | 'legs' | 'shoulders' | 'arms'>('chest');
  const [liveCurrentExIndex, setLiveCurrentExIndex] = useState<number>(0);
  const [liveCompletedSets, setLiveCompletedSets] = useState<{ [exId: string]: boolean[] }>({});
  const [liveWeightInputs, setLiveWeightInputs] = useState<{ [exId: string]: string }>({});
  const [liveRepsInputs, setLiveRepsInputs] = useState<{ [exId: string]: string }>({});
  const [liveSessionTimerRunning, setLiveSessionTimerRunning] = useState<boolean>(false);
  const [liveSessionSeconds, setLiveSessionSeconds] = useState<number>(0);
  const liveSessionIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Live session timer
  useEffect(() => {
    if (liveSessionTimerRunning) {
      liveSessionIntervalRef.current = setInterval(() => {
        setLiveSessionSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (liveSessionIntervalRef.current) clearInterval(liveSessionIntervalRef.current);
    }
    return () => {
      if (liveSessionIntervalRef.current) clearInterval(liveSessionIntervalRef.current);
    };
  }, [liveSessionTimerRunning]);

  const liveExercisesForCategory = EXERCISES_DATA.filter(
    (e) => e.category === (liveRoutineCategory === 'arms' ? 'biceps' : liveRoutineCategory) || 
           (liveRoutineCategory === 'arms' && (e.category === 'biceps' || e.category === 'triceps'))
  ).slice(0, 5);

  const currentLiveEx = liveExercisesForCategory[liveCurrentExIndex] || liveExercisesForCategory[0];

  const handleSetComplete = (exId: string, setIndex: number) => {
    const currentSets = liveCompletedSets[exId] || [false, false, false, false];
    const updated = [...currentSets];
    updated[setIndex] = !updated[setIndex];
    setLiveCompletedSets({ ...liveCompletedSets, [exId]: updated });

    // Auto-trigger 60s rest timer if marked completed
    if (updated[setIndex]) {
      setTimerSeconds(60);
      setInitialSeconds(60);
      setIsTimerRunning(true);
      playBeep();
    }
  };

  const formatSessionTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // ================= 11. 1-REP MAX (1RM) CALCULATOR & INTENSITY ZONES =================
  const [oneRmWeightVal, setOneRmWeightVal] = useState<string>('80');
  const [oneRmRepsVal, setOneRmRepsVal] = useState<string>('6');
  
  const calculate1RM = () => {
    const w = parseFloat(oneRmWeightVal) || 0;
    const r = parseInt(oneRmRepsVal) || 1;
    if (w <= 0 || r <= 0) return 0;
    // Epley Formula: 1RM = Weight * (1 + 0.0333 * Reps)
    const epley = w * (1 + 0.0333 * r);
    return Math.round(epley * 10) / 10;
  };

  const computed1RM = calculate1RM();

  const intensityZones = [
    { percent: 100, reps: '1 تكرار', purpose: 'القوة القصوى والمنافسات (Max Effort)', color: 'border-rose-500/50 bg-rose-950/20 text-rose-300' },
    { percent: 90, reps: '2 - 4 تكرارات', purpose: 'بناء القوة العضلية الانفجارية (Strength)', color: 'border-amber-500/50 bg-amber-950/20 text-amber-300' },
    { percent: 80, reps: '6 - 8 تكرارات', purpose: 'الضخامة العضلية المثالية (Hypertrophy Peak)', color: 'border-cyan-500/50 bg-cyan-950/20 text-cyan-300' },
    { percent: 70, reps: '10 - 12 تكرار', purpose: 'الضخامة والتحمل العضلي (Hypertrophy / Volume)', color: 'border-emerald-500/50 bg-emerald-950/20 text-emerald-300' },
    { percent: 60, reps: '15+ تكرار', purpose: 'التحمل العضلي والإحماء الحركي (Endurance / Warm-up)', color: 'border-blue-500/50 bg-blue-950/20 text-blue-300' },
  ];

  // ================= 12. SMART GROCERY LIST GENERATOR =================
  const [groceryBudget, setGroceryBudget] = useState<'budget' | 'standard' | 'premium'>('budget');
  const [groceryChecked, setGroceryChecked] = useState<{ [id: string]: boolean }>({});
  const [groceryNotice, setGroceryNotice] = useState<boolean>(false);

  const groceryPacks = {
    budget: [
      { id: 'b1', name: 'طبق بيض كامل (30 بيضة)', category: 'بروتين نقي', amount: '2 طبق / أسبوع', note: 'بروتين كامل الأحماض وسهل الامتصاص' },
      { id: 'b2', name: 'صدور دجاج مجمدة أو طازجة', category: 'بروتين صافي', amount: '2 - 3 كغ', note: 'الأساس الصلب للبناء بدون دهون' },
      { id: 'b3', name: 'شوفان حبة كاملة', category: 'كارب معقد', amount: '1 كغ', note: 'طاقة بطيئة الامتصاص قبل التمرين' },
      { id: 'b4', name: 'أرز أبيض أو بسمتي', category: 'كارب طاقة', amount: '2 كغ', note: 'هضم سريع بعد التمرين وتعبئة الجليكوجين' },
      { id: 'b5', name: 'فول سوداني أو زبدة فول سوداني', category: 'دهون صحية وسعرات', amount: '500 غرام', note: 'طاقة وسعرات اقتصادية ممتازة' },
      { id: 'b6', name: 'موز وتفاح', category: 'فيتامينات وبوتاسيوم', amount: '2 كغ', note: 'ضد الشد العضلي ومثالي قبل الجيم' },
      { id: 'b7', name: 'زبادي طبيعي أو لبن رايب', category: 'بروتين وهضم', amount: '4 علب كبيرة', note: 'بكتيريا نافعة لتحسين امتصاص الأكل' },
    ],
    standard: [
      { id: 's1', name: 'صدور دجاج طازجة بدون عظم', category: 'بروتين أساسي', amount: '3 - 4 كغ', note: 'قيمة بيولوجية عالية وسهلة التحضير' },
      { id: 's2', name: 'تونة معلبة بالماء أو زيت الزيتون', category: 'بروتين سريع', amount: '6 علب', note: 'وجبة إنقاذ سريعة وسهلة' },
      { id: 's3', name: 'لحم بقري مفروم قليل الدهن (90/10)', category: 'بروتين وحديد وكرياتين', amount: '1.5 كغ', note: 'يرفع التيستوستيرون ويقوي العضلات' },
      { id: 's4', name: 'بطاطا حلوة وبطاطس', category: 'كارب معقد ومعادن', amount: '3 كغ', note: 'شبع طويل المدى ومعادن مهمة' },
      { id: 's5', name: 'زيت زيتون بكر ممتاز معصور بارد', category: 'دهون غير مشبعة', amount: '1 لتر', note: 'صحة القلب والهرمونات' },
      { id: 's6', name: 'مكسرات مشكلة نية (لوز، جوز)', category: 'أوميغا 3 ودهون', amount: '300 غرام', note: 'حفنة يومية تعزز المفاصل' },
      { id: 's7', name: 'خضار مشكلة (بروكلي، سبانخ، خيار)', category: 'ألياف ومضادات أكسدة', amount: 'كمية وفيرة', note: 'صحة الجهاز الهضمي والنزول الصافي' },
    ],
    premium: [
      { id: 'p1', name: 'سمك سلمون طازج أو فيليه', category: 'بروتين وأوميغا 3 ممتاز', amount: '1 - 1.5 كغ', note: 'يقلل الالتهابات ويزيد الاستشفاء السريع' },
      { id: 'p2', name: 'ستيك لحم بقري تندرلوين / ريب آي صافي', category: 'بروتين وكرياتين طبيعي', amount: '1.5 كغ', note: 'أعلى تركيز للزنك والحديد' },
      { id: 'p3', name: 'واي بروتين آيزوليت (Whey Isolate)', category: 'مكمل سريع', amount: '1 عبوة (2 كغ)', note: 'امتصاص سريع جداً بعد التمرين مباشرة' },
      { id: 'p4', name: 'أفوكادو طازج', category: 'دهون أسطورية', amount: '6 حبات', note: 'يخفض الكولسترول الضار ويشبع' },
      { id: 'p5', name: 'توت أزرق وفراولة مثلجة/طازجة (Blueberries)', category: 'أقوى مضادات أكسدة', amount: '500 غرام', note: 'حماية الخلايا من الإجهاد التأكسدي' },
      { id: 'p6', name: 'كرياتين مونوهيدرات نقي كريابيور', category: 'مكمل زيادة القوة', amount: '300 غرام', note: 'تشبع الـ ATP وزيادة الحجم المائي للعضلة' },
      { id: 'p7', name: 'مياه معدنية طبيعية عالية الكهارل', category: 'ترطيب عميق', amount: 'كرتون 24 قارورة', note: 'لأداء عضلي خالي من التشنجات' }
    ]
  };

  const toggleGroceryItem = (id: string) => {
    setGroceryChecked({ ...groceryChecked, [id]: !groceryChecked[id] });
  };

  const copyGroceryList = () => {
    const list = groceryPacks[groceryBudget];
    let text = `🛒 قائمة مشتريات الجيم والتغذية الأسبوعية (${groceryBudget === 'budget' ? 'الباقة الاقتصادية' : groceryBudget === 'standard' ? 'الباقة المتوسطة' : 'باقة الأبطال VIP'})\n`;
    text += `منصة Volkov Team للياقة 💪\n`;
    text += `====================================\n\n`;
    list.forEach((item, idx) => {
      const status = groceryChecked[item.id] ? '✅ [تم الشراء]' : '◻️ [مطلوب]';
      text += `${idx + 1}. ${status} ${item.name} (${item.amount})\n   - التصنيف: ${item.category} | ${item.note}\n\n`;
    });
    navigator.clipboard.writeText(text).then(() => {
      setGroceryNotice(true);
      setTimeout(() => setGroceryNotice(false), 2500);
    });
  };

  // ================= 13. BEAST CARD & ACHIEVEMENTS STATE =================
  const [beastName, setBeastName] = useState<string>('بطل فولكوف');
  const [beastBench, setBeastBench] = useState<string>('100');
  const [beastSquat, setBeastSquat] = useState<string>('140');
  const [beastDeadlift, setBeastDeadlift] = useState<string>('180');
  const [beastCardCopied, setBeastCardCopied] = useState<boolean>(false);

  const copyBeastCardSummary = () => {
    const totalLift = (parseFloat(beastBench) || 0) + (parseFloat(beastSquat) || 0) + (parseFloat(beastDeadlift) || 0);
    let text = `🔥 بطاقة وحش الجيم الرسمية • VOLKOV TEAM 🔥\n`;
    text += `====================================\n`;
    text += `👤 المقاتل: ${beastName}\n`;
    text += `⚡ أيام الالتزام المتتالية (Streak): ${streakDaysCount} يوم انضباط حديدي!\n`;
    text += `🏋️‍♂️ بنش بريس (Bench): ${beastBench} كغ\n`;
    text += `🦵 سكوات (Squat): ${beastSquat} كغ\n`;
    text += `⚡ ديدليفت (Deadlift): ${beastDeadlift} كغ\n`;
    text += `🏆 المجموع الثلاثي (Total): ${totalLift} كغ من القوة الصافية!\n`;
    text += `====================================\n`;
    text += `لا مكان للأعذار مع فولكوف تيم 💪 @volkov.shadow\n`;

    navigator.clipboard.writeText(text).then(() => {
      setBeastCardCopied(true);
      setTimeout(() => setBeastCardCopied(false), 2500);
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 text-right">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-extrabold text-xs md:text-sm mb-3">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>حقيبة المتدرب الذكية للتمارين اليومية والميدان</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase font-heading mb-3">
          أدوات الجيم والميدان
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          الترسانة المتكاملة لكل بطل: مؤقت الراحة الصوتي، سجل الأوزان والـ PRs، متابع شرب الماء مع تفريغ الخزان اليومي، حاسبة الكرياتين والمكملات، وقياس نسبة الدهون.
        </p>
      </div>

      {/* Sub-tool Selector Showcase: Luxury Vertical Cards */}
      <div className="mb-10">
        
        {/* Controls Bar: Mode Switcher & Scroll Arrows */}
        <div className="flex items-center justify-between gap-3 mb-4 px-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollTools('right')}
              className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-white cursor-pointer transition-all active:scale-95 shadow-md flex items-center justify-center"
              title="تمرير لليمين"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollTools('left')}
              className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-white cursor-pointer transition-all active:scale-95 shadow-md flex items-center justify-center"
              title="تمرير لليسار"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-slate-400 hidden sm:inline-block">
              اسحب للتنقل بين أدوات الترسانة (14 أداة)
            </span>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-slate-800">
            <button
              onClick={() => setToolsViewMode('cards')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                toolsViewMode === 'cards'
                  ? 'bg-cyan-500 text-slate-950 font-black shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>بطاقات سينمائية</span>
            </button>
            <button
              onClick={() => setToolsViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                toolsViewMode === 'grid'
                  ? 'bg-cyan-500 text-slate-950 font-black shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>شبكة كاملة</span>
            </button>
          </div>
        </div>

        {/* Cards Render Container */}
        {toolsViewMode === 'cards' ? (
          <div
            ref={toolsScrollContainerRef}
            className="flex items-stretch gap-3.5 overflow-x-auto pb-4 pt-1 px-1 scroll-smooth scrollbar-none snap-x snap-mandatory"
          >
            {[
              {
                id: 'weight_tracker',
                title: 'جدول توليد الأوزان',
                subtitle: '10 خانات يميناً ويساراً',
                desc: 'سجل أوزان تمارينك العشرة وحفظها تلقائياً بالذاكرة',
                icon: Scale,
                bgImg: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
                tag: 'سجل الأوزان',
                color: 'text-cyan-400 border-cyan-500/40'
              },
              {
                id: 'streak',
                title: 'تحدي الـ 30 يوماً',
                subtitle: 'الستريك والانضباط اليومي',
                desc: 'تتبع مهامك اليومية وبناء عادات حديدية خطوة بخطوة',
                icon: Flame,
                bgImg: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
                tag: 'تحدي الأبطال',
                color: 'text-amber-400 border-amber-500/40'
              },
              {
                id: 'beast_card',
                title: 'بطاقة وحش الجيم',
                subtitle: 'جاهزة للستوري والإنستا',
                desc: 'ولد بطاقة إنجازك الرياضية الفخمة وشاركها على إنستغرام',
                icon: Award,
                bgImg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
                tag: 'Instagram Story',
                color: 'text-pink-400 border-pink-500/40'
              },
              {
                id: 'live_session',
                title: 'وضع التمرين المباشر',
                subtitle: 'Live Workout Mode',
                desc: 'إدارة الجولات والتكرارات مع مؤقت الراحة الميداني التفاعلي',
                icon: Zap,
                bgImg: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop',
                tag: 'ميداني مباشر',
                color: 'text-emerald-400 border-emerald-500/40'
              },
              {
                id: 'timer',
                title: 'مؤقت الراحة الصوتي',
                subtitle: 'تنبيه ذكي بين الجولات',
                desc: 'مؤقت دقيق بالثواني مع أصوات وتنبيهات صوتية فورية',
                icon: Timer,
                bgImg: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop',
                tag: 'تنبيه ذكي',
                color: 'text-orange-400 border-orange-500/40'
              },
              {
                id: 'logger',
                title: 'سجل التمارين والـ PRs',
                subtitle: 'أرقامك وأوزانك القياسية',
                desc: 'توثيق كل جلسة لتطبيق الزيادة التدريجية Progressive Overload',
                icon: Activity,
                bgImg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop',
                tag: 'سجل الأبطال',
                color: 'text-blue-400 border-blue-500/40'
              },
              {
                id: 'water',
                title: 'خزان شرب الماء اليومي',
                subtitle: 'تفريغ وتعبئة ذكية',
                desc: 'حساب احتياجك ومتابعة تفريغ الخزان تدريجياً لترطيب كامل',
                icon: Droplets,
                bgImg: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop',
                tag: 'ترطيب وهيدريشن',
                color: 'text-sky-400 border-sky-500/40'
              },
              {
                id: 'onerm',
                title: 'حاسبة أقصى وزن (1RM)',
                subtitle: 'One Rep Max Calculator',
                desc: 'حساب أقصى وزن تستطيع رفعه لتكرار واحد بالمعادلات العلمية',
                icon: Dumbbell,
                bgImg: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop',
                tag: 'معادلات معتمدة',
                color: 'text-rose-400 border-rose-500/40'
              },
              {
                id: 'plates',
                title: 'حاسبة طارات البار',
                subtitle: 'Barbell Plate Calculator',
                desc: 'توزيع الأوزان والطارات بدقة وبدون تفكير على جانبي البار',
                icon: Layers,
                bgImg: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800&auto=format&fit=crop',
                tag: 'توزيع فوري',
                color: 'text-cyan-400 border-cyan-500/40'
              },
              {
                id: 'supplements',
                title: 'دليل وحاسبة المكملات',
                subtitle: 'جرعات الكرياتين والواي',
                desc: 'حساب الجرعات المثالية ومواعيد تناول المكملات حسب وزنك',
                icon: Pill,
                bgImg: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=800&auto=format&fit=crop',
                tag: 'بروتوكول علمي',
                color: 'text-emerald-400 border-emerald-500/40'
              },
              {
                id: 'bodyfat',
                title: 'حاسبة نسبة الدهون',
                subtitle: 'طريقة البحرية الأمريكية (Navy)',
                desc: 'تقدير دقيق لنسبة الدهون والكتلة اللادهنية بشريط القياس',
                icon: Target,
                bgImg: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop',
                tag: 'Navy Formula',
                color: 'text-amber-400 border-amber-500/40'
              },
              {
                id: 'substitutes',
                title: 'بدائل التمارين الذكية',
                subtitle: 'بدائل الأجهزة والكيابل',
                desc: 'إيجاد بديل مناسب فورياً لأي جهاز مشغول أو غير متوفر بالجيم',
                icon: RefreshCw,
                bgImg: 'https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=800&auto=format&fit=crop',
                tag: 'مرونة الجيم',
                color: 'text-indigo-400 border-indigo-500/40'
              },
              {
                id: 'grocery',
                title: 'قائمة التسوق الرياضية',
                subtitle: 'تجهيز وجبات الدايت',
                desc: 'مشتريات البروتين والكارب والدهون الصحية المنظمة حسب الأقسام',
                icon: ShoppingBag,
                bgImg: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop',
                tag: 'تجهيز الوجبات',
                color: 'text-lime-400 border-lime-500/40'
              },
              {
                id: 'warmup',
                title: 'دليل الإحماء والوقاية',
                subtitle: 'إحماء المفاصل والعضلات',
                desc: 'بروتوكول تحمية متكامل لرفع حرارة الجسم وحماية الأوتار والمفاصل',
                icon: ShieldCheck,
                bgImg: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop',
                tag: 'وقاية ومثالية',
                color: 'text-sky-400 border-sky-500/40'
              }
            ].map((tool) => {
              const isActive = activeSubTool === tool.id;
              const IconComp = tool.icon;
              return (
                <div
                  key={tool.id}
                  onClick={() => setActiveSubTool(tool.id as any)}
                  className={`relative shrink-0 w-[240px] sm:w-[270px] h-72 rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 snap-center group select-none ${
                    isActive
                      ? 'border-2 border-cyan-400 shadow-2xl shadow-cyan-500/30 scale-[1.02] ring-2 ring-cyan-400/40'
                      : 'border border-slate-800 hover:border-slate-600 hover:-translate-y-1 shadow-lg'
                  }`}
                >
                  {/* Background Gym Image with Zoom Effect */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{ backgroundImage: `url('${tool.bgImg}')` }}
                  />
                  
                  {/* Dark Multi-layer Gradient Overlay for High Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/45 group-hover:via-slate-950/70 transition-colors" />

                  {/* Card Content Header & Footer */}
                  <div className="relative h-full p-4 flex flex-col justify-between text-right">
                    
                    {/* Top Row: Tag & Icon Badge */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-black bg-slate-950/80 border ${tool.color} backdrop-blur-md`}>
                        {tool.tag}
                      </span>

                      <div className={`w-9 h-9 rounded-2xl flex items-center justify-center backdrop-blur-md transition-transform group-hover:scale-110 ${
                        isActive 
                          ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/50 font-black' 
                          : 'bg-slate-900/90 text-white border border-slate-700'
                      }`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Bottom Content: Titles, Desc & Active Button */}
                    <div>
                      <span className="text-[11px] font-bold text-cyan-400 block mb-1">
                        {tool.subtitle}
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-white font-heading leading-tight mb-1.5 drop-shadow">
                        {tool.title}
                      </h3>
                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
                        {tool.desc}
                      </p>

                      <div className={`w-full py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                        isActive
                          ? 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/40 ring-1 ring-white/40'
                          : 'bg-slate-900/85 hover:bg-slate-800 text-slate-300 group-hover:text-white border border-slate-800 backdrop-blur-md'
                      }`}>
                        {isActive ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>الأداة مفعلة الآن</span>
                          </>
                        ) : (
                          <>
                            <IconComp className="w-3.5 h-3.5 text-cyan-400" />
                            <span>فتح الأداة</span>
                          </>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pt-1">
            {[
              {
                id: 'weight_tracker',
                title: 'جدول توليد الأوزان',
                subtitle: '10 خانات يميناً ويساراً',
                desc: 'سجل أوزان تمارينك العشرة وحفظها تلقائياً بالذاكرة',
                icon: Scale,
                bgImg: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
                tag: 'سجل الأوزان',
                color: 'text-cyan-400 border-cyan-500/40'
              },
              {
                id: 'streak',
                title: 'تحدي الـ 30 يوماً',
                subtitle: 'الستريك والانضباط اليومي',
                desc: 'تتبع مهامك اليومية وبناء عادات حديدية خطوة بخطوة',
                icon: Flame,
                bgImg: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
                tag: 'تحدي الأبطال',
                color: 'text-amber-400 border-amber-500/40'
              },
              {
                id: 'beast_card',
                title: 'بطاقة وحش الجيم',
                subtitle: 'جاهزة للستوري والإنستا',
                desc: 'ولد بطاقة إنجازك الرياضية الفخمة وشاركها على إنستغرام',
                icon: Award,
                bgImg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
                tag: 'Instagram Story',
                color: 'text-pink-400 border-pink-500/40'
              },
              {
                id: 'live_session',
                title: 'وضع التمرين المباشر',
                subtitle: 'Live Workout Mode',
                desc: 'إدارة الجولات والتكرارات مع مؤقت الراحة الميداني التفاعلي',
                icon: Zap,
                bgImg: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop',
                tag: 'ميداني مباشر',
                color: 'text-emerald-400 border-emerald-500/40'
              },
              {
                id: 'timer',
                title: 'مؤقت الراحة الصوتي',
                subtitle: 'تنبيه ذكي بين الجولات',
                desc: 'مؤقت دقيق بالثواني مع أصوات وتنبيهات صوتية فورية',
                icon: Timer,
                bgImg: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop',
                tag: 'تنبيه ذكي',
                color: 'text-orange-400 border-orange-500/40'
              },
              {
                id: 'logger',
                title: 'سجل التمارين والـ PRs',
                subtitle: 'أرقامك وأوزانك القياسية',
                desc: 'توثيق كل جلسة لتطبيق الزيادة التدريجية Progressive Overload',
                icon: Activity,
                bgImg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop',
                tag: 'سجل الأبطال',
                color: 'text-blue-400 border-blue-500/40'
              },
              {
                id: 'water',
                title: 'خزان شرب الماء اليومي',
                subtitle: 'تفريغ وتعبئة ذكية',
                desc: 'حساب احتياجك ومتابعة تفريغ الخزان تدريجياً لترطيب كامل',
                icon: Droplets,
                bgImg: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop',
                tag: 'ترطيب وهيدريشن',
                color: 'text-sky-400 border-sky-500/40'
              },
              {
                id: 'onerm',
                title: 'حاسبة أقصى وزن (1RM)',
                subtitle: 'One Rep Max Calculator',
                desc: 'حساب أقصى وزن تستطيع رفعه لتكرار واحد بالمعادلات العلمية',
                icon: Dumbbell,
                bgImg: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop',
                tag: 'معادلات معتمدة',
                color: 'text-rose-400 border-rose-500/40'
              },
              {
                id: 'plates',
                title: 'حاسبة طارات البار',
                subtitle: 'Barbell Plate Calculator',
                desc: 'توزيع الأوزان والطارات بدقة وبدون تفكير على جانبي البار',
                icon: Layers,
                bgImg: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800&auto=format&fit=crop',
                tag: 'توزيع فوري',
                color: 'text-cyan-400 border-cyan-500/40'
              },
              {
                id: 'supplements',
                title: 'دليل وحاسبة المكملات',
                subtitle: 'جرعات الكرياتين والواي',
                desc: 'حساب الجرعات المثالية ومواعيد تناول المكملات حسب وزنك',
                icon: Pill,
                bgImg: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=800&auto=format&fit=crop',
                tag: 'بروتوكول علمي',
                color: 'text-emerald-400 border-emerald-500/40'
              },
              {
                id: 'bodyfat',
                title: 'حاسبة نسبة الدهون',
                subtitle: 'طريقة البحرية الأمريكية (Navy)',
                desc: 'تقدير دقيق لنسبة الدهون والكتلة اللادهنية بشريط القياس',
                icon: Target,
                bgImg: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop',
                tag: 'Navy Formula',
                color: 'text-amber-400 border-amber-500/40'
              },
              {
                id: 'substitutes',
                title: 'بدائل التمارين الذكية',
                subtitle: 'بدائل الأجهزة والكيابل',
                desc: 'إيجاد بديل مناسب فورياً لأي جهاز مشغول أو غير متوفر بالجيم',
                icon: RefreshCw,
                bgImg: 'https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=800&auto=format&fit=crop',
                tag: 'مرونة الجيم',
                color: 'text-indigo-400 border-indigo-500/40'
              },
              {
                id: 'grocery',
                title: 'قائمة التسوق الرياضية',
                subtitle: 'تجهيز وجبات الدايت',
                desc: 'مشتريات البروتين والكارب والدهون الصحية المنظمة حسب الأقسام',
                icon: ShoppingBag,
                bgImg: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop',
                tag: 'تجهيز الوجبات',
                color: 'text-lime-400 border-lime-500/40'
              },
              {
                id: 'warmup',
                title: 'دليل الإحماء والوقاية',
                subtitle: 'إحماء المفاصل والعضلات',
                desc: 'بروتوكول تحمية متكامل لرفع حرارة الجسم وحماية الأوتار والمفاصل',
                icon: ShieldCheck,
                bgImg: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop',
                tag: 'وقاية ومثالية',
                color: 'text-sky-400 border-sky-500/40'
              }
            ].map((tool) => {
              const isActive = activeSubTool === tool.id;
              const IconComp = tool.icon;
              return (
                <div
                  key={tool.id}
                  onClick={() => setActiveSubTool(tool.id as any)}
                  className={`relative h-64 rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 group select-none ${
                    isActive
                      ? 'border-2 border-cyan-400 shadow-2xl shadow-cyan-500/30 scale-[1.02] ring-2 ring-cyan-400/40'
                      : 'border border-slate-800 hover:border-slate-600 hover:-translate-y-1 shadow-lg'
                  }`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{ backgroundImage: `url('${tool.bgImg}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/45 group-hover:via-slate-950/70 transition-colors" />

                  <div className="relative h-full p-4 flex flex-col justify-between text-right">
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-black bg-slate-950/80 border ${tool.color} backdrop-blur-md`}>
                        {tool.tag}
                      </span>

                      <div className={`w-8 h-8 rounded-2xl flex items-center justify-center backdrop-blur-md transition-transform group-hover:scale-110 ${
                        isActive 
                          ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/50 font-black' 
                          : 'bg-slate-900/90 text-white border border-slate-700'
                      }`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-cyan-400 block mb-0.5">
                        {tool.subtitle}
                      </span>
                      <h3 className="text-base font-black text-white font-heading leading-tight mb-1">
                        {tool.title}
                      </h3>
                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-2.5">
                        {tool.desc}
                      </p>

                      <div className={`w-full py-1.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                        isActive
                          ? 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/40 ring-1 ring-white/40'
                          : 'bg-slate-900/85 hover:bg-slate-800 text-slate-300 group-hover:text-white border border-slate-800 backdrop-blur-md'
                      }`}>
                        {isActive ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>مفعل الآن</span>
                          </>
                        ) : (
                          <>
                            <IconComp className="w-3.5 h-3.5 text-cyan-400" />
                            <span>فتح الأداة</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* ================= 0. LIVE GYM WORKOUT SESSION (NEW) ================= */}
      {activeSubTool === 'live_session' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header & Session Controller */}
          <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-5 sm:p-7 shadow-2xl shadow-black/80 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-right w-full md:w-auto">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
                <h3 className="text-lg sm:text-xl font-black text-white font-heading">وضع التمرين الميداني المباشر (Live Gym Mode)</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                شاهد الحركة بالـ GIF، سجّل وزن كل جولة، ويبدأ مؤقت الراحة الصوتي تلقائياً فور إنهاء الجولة!
              </p>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-800">
              {/* Session Stopwatch */}
              <div className="bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 flex items-center gap-2 text-cyan-400 font-mono font-bold text-base sm:text-lg">
                <Timer className="w-4 h-4 text-cyan-400" />
                <span>{formatSessionTime(liveSessionSeconds)}</span>
              </div>

              <button
                onClick={() => setLiveSessionTimerRunning(!liveSessionTimerRunning)}
                className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer shadow-md ${
                  liveSessionTimerRunning
                    ? 'bg-amber-500/20 border border-amber-500/50 text-amber-300'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                }`}
              >
                {liveSessionTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{liveSessionTimerRunning ? 'إيقاف مؤقت' : 'بدء جلسة الجيم'}</span>
              </button>

              <button
                onClick={() => {
                  setLiveSessionSeconds(0);
                  setLiveSessionTimerRunning(false);
                }}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
                title="تصفير وقت الجلسة"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Muscle Category Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {[
              { id: 'chest', label: '🔥 يوم الصدر' },
              { id: 'back', label: '🦅 يوم الظهر' },
              { id: 'legs', label: '🦵 يوم الأرجل' },
              { id: 'shoulders', label: '🛡️ يوم الأكتاف' },
              { id: 'arms', label: '💪 يوم الذراعين (باي وتراي)' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setLiveRoutineCategory(cat.id as any);
                  setLiveCurrentExIndex(0);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                  liveRoutineCategory === cat.id
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Live Exercise Card with Animated GIF & Interactive Sets Tracker */}
          {currentLiveEx && (
            <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/40 rounded-3xl p-5 sm:p-8 shadow-2xl shadow-black/80 space-y-6">
              
              {/* Exercise Navigation Dots */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400">التمرين الحالي:</span>
                  <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                    {liveCurrentExIndex + 1} من {liveExercisesForCategory.length}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {liveExercisesForCategory.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setLiveCurrentExIndex(idx)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        liveCurrentExIndex === idx
                          ? 'bg-cyan-500 text-slate-950 font-black scale-110'
                          : 'bg-slate-950 text-slate-400 border border-slate-800'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Media & Details Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* GIF Player Card */}
                <div className="lg:col-span-5 bg-slate-950 rounded-2xl p-3 border border-slate-800 text-center relative overflow-hidden group">
                  <img
                    src={currentLiveEx.gifUrl}
                    alt={currentLiveEx.title}
                    className="w-full h-56 sm:h-64 object-contain rounded-xl bg-slate-900/50"
                    loading="lazy"
                  />
                  <div className="mt-2 text-[11px] text-cyan-400 font-bold flex items-center justify-center gap-1">
                    <Activity className="w-3.5 h-3.5" />
                    <span>حركة تفاعلية عالية الدقة للتكنيك الصحيح</span>
                  </div>
                </div>

                {/* Info & Sets Logger */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <span className="text-xs font-bold text-cyan-400 block mb-1">
                      العضلة: {currentLiveEx.targetMuscles}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
                      {currentLiveEx.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      {currentLiveEx.description}
                    </p>
                  </div>

                  {/* Sets Progress Checkboxes */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-white">الجولات المستهدفة (4 مجموعات):</span>
                      <span className="text-[11px] text-emerald-400 font-bold">كل نقرة تبدأ مؤقت الراحة ⏱️</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[0, 1, 2, 3].map((setIdx) => {
                        const isDone = (liveCompletedSets[currentLiveEx.id] || [])[setIdx];
                        return (
                          <button
                            key={setIdx}
                            onClick={() => handleSetComplete(currentLiveEx.id, setIdx)}
                            className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                              isDone
                                ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300 shadow-md shadow-emerald-500/10'
                                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-cyan-500/40 hover:text-white'
                            }`}
                          >
                            <div className="flex items-center gap-1">
                              {isDone ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4" />}
                              <span className="text-xs font-bold">جولة {setIdx + 1}</span>
                            </div>
                            <span className="text-[10px] opacity-80">
                              {isDone ? 'تم الإنجاز ✓' : 'انقر للإكمال'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Weight & Reps Quick Record to History */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <input
                        type="number"
                        placeholder="الوزن (كغ)"
                        value={liveWeightInputs[currentLiveEx.id] || ''}
                        onChange={(e) => setLiveWeightInputs({ ...liveWeightInputs, [currentLiveEx.id]: e.target.value })}
                        className="w-24 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white text-center focus:border-cyan-400 focus:outline-none"
                      />
                      <input
                        type="number"
                        placeholder="التكرار"
                        value={liveRepsInputs[currentLiveEx.id] || ''}
                        onChange={(e) => setLiveRepsInputs({ ...liveRepsInputs, [currentLiveEx.id]: e.target.value })}
                        className="w-20 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white text-center focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    <button
                      onClick={() => {
                        const w = parseFloat(liveWeightInputs[currentLiveEx.id]) || 0;
                        const r = parseInt(liveRepsInputs[currentLiveEx.id]) || 10;
                        if (w <= 0) return;
                        const newLog: WorkoutLogItem = {
                          id: Date.now().toString(),
                          date: new Date().toISOString().split('T')[0],
                          exercise: currentLiveEx.title,
                          muscle: currentLiveEx.categoryArabic,
                          weight: w,
                          reps: r,
                          sets: 4,
                          rpe: 8.5,
                          notes: 'تم التسجيل في جلسة الجيم المباشرة'
                        };
                        setLogs([newLog, ...logs]);
                        alert(`تم توثيق ${w} كغ في سجلك بنجاح! 💪`);
                      }}
                      className="w-full sm:w-auto px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>حفظ في سجل الأوزان (PR)</span>
                    </button>
                  </div>

                </div>
              </div>

              {/* Prev / Next Exercise Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <button
                  disabled={liveCurrentExIndex === 0}
                  onClick={() => setLiveCurrentExIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 disabled:opacity-30 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
                >
                  التمرين السابق
                </button>

                <span className="text-xs text-slate-400 hidden sm:block">
                  ركز على عصر العضلة في القمة وتفادي الارتداد السريع
                </span>

                <button
                  disabled={liveCurrentExIndex >= liveExercisesForCategory.length - 1}
                  onClick={() => setLiveCurrentExIndex((prev) => Math.min(liveExercisesForCategory.length - 1, prev + 1))}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 disabled:opacity-30 text-xs font-black text-slate-950 cursor-pointer shadow-md shadow-cyan-500/20"
                >
                  التمرين التالي ➔
                </button>
              </div>

            </div>
          )}

        </div>
      )}

      {/* ================= 1. REST TIMER TAB ================= */}
      {activeSubTool === 'timer' && (
        <div className="max-w-2xl mx-auto bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-10 text-center shadow-2xl shadow-black/80 animate-fadeIn">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-2 text-right">
              <Timer className="w-6 h-6 text-cyan-400" />
              <div>
                <h3 className="text-lg font-black text-white font-heading">مؤقت الراحة بين الجولات (Rest Timer)</h3>
                <span className="text-xs text-slate-400">الراحة المضبوطة تضمن استعادة الـ ATP وبناء العضلات</span>
              </div>
            </div>

            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                soundEnabled ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40' : 'bg-slate-800 text-slate-500 border-slate-700'
              }`}
              title={soundEnabled ? 'صوت التنبيه مفعل' : 'صوت التنبيه صامت'}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </div>

          {/* Big Time Display */}
          <div className="relative my-8 flex items-center justify-center">
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full border-4 border-slate-800 flex flex-col items-center justify-center bg-slate-950/80 shadow-inner relative overflow-hidden">
              
              {/* Progress Ring Highlight */}
              <div 
                className="absolute inset-0 rounded-full border-4 border-cyan-400 transition-all duration-1000"
                style={{
                  clipPath: `inset(0 0 ${100 - (initialSeconds > 0 ? (timerSeconds / initialSeconds) * 100 : 0)}% 0)`
                }}
              />

              <span className="text-5xl sm:text-6xl font-black text-white font-mono tracking-wider z-10">
                {formatTime(timerSeconds)}
              </span>
              <span className="text-xs font-bold text-cyan-400 mt-2 z-10">
                {isTimerRunning ? '🔥 جاري الاستشفاء العضلي...' : timerSeconds === 0 ? '🔔 انتهى الوقت! ابدأ الجولة الآن' : 'جاهز للبدء'}
              </span>
            </div>
          </div>

          {/* Adjust + / - Buttons */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <button
              onClick={() => handleAdjustTimer(-15)}
              className="px-3.5 py-1.5 rounded-xl bg-slate-950 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold cursor-pointer transition-colors"
            >
              - 15 ثانية
            </button>
            <button
              onClick={() => handleAdjustTimer(15)}
              className="px-3.5 py-1.5 rounded-xl bg-slate-950 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold cursor-pointer transition-colors"
            >
              + 15 ثانية
            </button>
            <button
              onClick={() => handleAdjustTimer(30)}
              className="px-3.5 py-1.5 rounded-xl bg-slate-950 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold cursor-pointer transition-colors"
            >
              + 30 ثانية
            </button>
          </div>

          {/* Main Action Buttons */}
          <div className="flex items-center justify-center gap-3 mb-8">
            {!isTimerRunning ? (
              <button
                onClick={() => handleStartTimer()}
                className="px-8 py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-base flex items-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/25 active:scale-95 transition-all"
              >
                <Play className="w-5 h-5 fill-slate-950" />
                <span>بدء المؤقت</span>
              </button>
            ) : (
              <button
                onClick={handlePauseTimer}
                className="px-8 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-base flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/25 active:scale-95 transition-all"
              >
                <Pause className="w-5 h-5 fill-slate-950" />
                <span>إيقاف مؤقت</span>
              </button>
            )}

            <button
              onClick={handleResetTimer}
              className="p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 cursor-pointer transition-colors"
              title="إعادة التعيين"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Presets Bar */}
          <div className="border-t border-slate-800/80 pt-5">
            <span className="block text-xs font-bold text-slate-400 mb-3">أوقات الراحة الموصى بها حسب التمارين:</span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { label: '30 ثانية', desc: 'بطن وكارديو', val: 30 },
                { label: '60 ثانية', desc: 'عزل وبايسبس', val: 60 },
                { label: '90 ثانية', desc: 'تمارين الضخامة', val: 90 },
                { label: '120 ثانية', desc: 'صدر وظهر', val: 120 },
                { label: '180 ثانية', desc: 'سكوات وديدليفت', val: 180 },
              ].map((preset) => (
                <button
                  key={preset.val}
                  onClick={() => handleStartTimer(preset.val)}
                  className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    initialSeconds === preset.val
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="block text-xs font-extrabold">{preset.label}</span>
                  <span className="block text-[10px] text-slate-400">{preset.desc}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ================= 1.1. 1-REP MAX (1RM) CALCULATOR TAB (NEW) ================= */}
      {activeSubTool === 'onerm' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80">
            
            <div className="border-b border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-2 mb-1">
                <Dumbbell className="w-6 h-6 text-cyan-400" />
                <h3 className="text-xl font-black text-white font-heading">حاسبة أقصى وزن (1RM Calculator) وجداول نسب الشدة</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                اكتب الوزن وعدد التكرارات التي حققتها في أي تمرين (بنش، سكوات، ديدليفت) لحساب أقصى تكرار تستطيع رفعه ونسب التدريب الدقيقة.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8">
              {/* Inputs */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    الوزن المرفوع (كغ):
                  </label>
                  <input
                    type="number"
                    value={oneRmWeightVal}
                    onChange={(e) => setOneRmWeightVal(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-2xl px-4 py-3 text-lg font-bold text-white focus:outline-none"
                    placeholder="مثال: 80"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    عدد التكرارات المحققة بهذا الوزن:
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={oneRmRepsVal}
                    onChange={(e) => setOneRmRepsVal(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-2xl px-4 py-3 text-lg font-bold text-white focus:outline-none"
                    placeholder="مثال: 6"
                  />
                </div>
              </div>

              {/* Big Result Card */}
              <div className="bg-gradient-to-br from-cyan-950/40 via-slate-950 to-blue-950/40 rounded-3xl p-6 border border-cyan-500/40 text-center shadow-xl">
                <span className="text-xs font-black text-cyan-400 uppercase tracking-wider block mb-2">
                  أقصى وزن لتكرار واحد متوقع (Estimated 1RM)
                </span>
                <div className="text-5xl sm:text-6xl font-black text-white font-mono my-2 drop-shadow-md">
                  {computed1RM} <span className="text-2xl font-bold text-cyan-400">كغ</span>
                </div>
                <p className="text-xs text-slate-300">
                  بناءً على معادلة Epley العلمية المعتمدة في معاهد القوة البدنية العالمية.
                </p>
              </div>
            </div>

            {/* Percentage Training Zones Table */}
            <div>
              <h4 className="text-sm font-black text-white mb-3 flex items-center gap-2">
                <Target className="w-4 h-4 text-amber-400" />
                <span>جدول أحمال التدريب الموصى بها حسب هدف الجلسة:</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {intensityZones.map((zone) => {
                  const targetLoad = Math.round((computed1RM * zone.percent) / 100);
                  return (
                    <div
                      key={zone.percent}
                      className={`p-4 rounded-2xl border ${zone.color} space-y-1.5 transition-all`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black px-2 py-0.5 rounded-lg bg-black/40 text-white">
                          {zone.percent}% من أقصى وزن
                        </span>
                        <strong className="text-lg font-mono font-black text-white">
                          {targetLoad} كغ
                        </strong>
                      </div>
                      <span className="text-xs font-bold text-slate-200 block">
                        التكرار: {zone.reps}
                      </span>
                      <p className="text-[11px] text-slate-300 opacity-90 leading-tight">
                        {zone.purpose}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ================= 1.2. SMART GROCERY LIST TAB (NEW) ================= */}
      {activeSubTool === 'grocery' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <ShoppingBag className="w-6 h-6 text-emerald-400" />
                  <h3 className="text-xl font-black text-white font-heading">قائمة تسوق السوبرماركت الأسبوعية الذكية</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  حدد ميزانيتك واحصل فوراً على أصناف بروتين وكارب ودهون صحية محسوبة تكفيك أسبوعاً كاملاً.
                </p>
              </div>

              <button
                onClick={copyGroceryList}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shadow-md shadow-emerald-500/20"
              >
                <Copy className="w-4 h-4" />
                <span>{groceryNotice ? 'تم نسخ القائمة!' : 'نسخ القائمة للهاتف'}</span>
              </button>
            </div>

            {/* Budget Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              {[
                { id: 'budget', title: '🌱 الباقة الاقتصادية', desc: 'أعلى قيمة بروتين بأقل تكلفة (بيض، دجاج، أرز، شوفان)' },
                { id: 'standard', title: '⚡ باقة الرياضي المتوازنة', desc: 'تنوع ممتاز (لحم مفروم، صدور، تونة، بطاطا، مكسرات)' },
                { id: 'premium', title: '👑 باقة الأبطال VIP', desc: 'سلمون، ستيك عالي الجودة، مكملات ومياه كهارل' }
              ].map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => setGroceryBudget(tier.id as any)}
                  className={`p-4 rounded-2xl border text-right transition-all cursor-pointer ${
                    groceryBudget === tier.id
                      ? 'bg-emerald-500/20 border-emerald-500/70 shadow-lg shadow-emerald-500/10'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <strong className="text-sm font-black text-white block mb-1">{tier.title}</strong>
                  <p className="text-xs text-slate-300 leading-relaxed">{tier.desc}</p>
                </button>
              ))}
            </div>

            {/* Checklist Items */}
            <div className="space-y-2.5">
              {groceryPacks[groceryBudget].map((item) => {
                const isChecked = !!groceryChecked[item.id];
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleGroceryItem(item.id)}
                    className={`p-4 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-emerald-950/20 border-emerald-500/40 opacity-70'
                        : 'bg-slate-950 border-slate-800 hover:border-cyan-500/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-colors ${
                        isChecked ? 'bg-emerald-500 border-emerald-400 text-slate-950' : 'bg-slate-900 border-slate-700'
                      }`}>
                        {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                      </div>
                      <div>
                        <span className={`text-sm font-black block ${isChecked ? 'line-through text-slate-400' : 'text-white'}`}>
                          {item.name}
                        </span>
                        <span className="text-xs text-cyan-400 font-bold">{item.category} • {item.note}</span>
                      </div>
                    </div>

                    <span className="text-xs font-black px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-amber-300 shrink-0">
                      {item.amount}
                    </span>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      )}

      {/* ================= 1.3. BEAST CARD / INSTAGRAM SHARE (NEW) ================= */}
      {activeSubTool === 'beast_card' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80">
            
            <div className="border-b border-slate-800 pb-4 mb-6 text-right">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-black text-white font-heading">بطاقة وحش الجيم للإنستغرام (Volkov Beast Card)</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                سجل أرقامك القياسية وشارك بطاقة إنجازك الأسطورية مع أصدقائك ومدربك على Instagram Story!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Inputs Form */}
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">اسمك المستعار في الجيم:</label>
                  <input
                    type="text"
                    value={beastName}
                    onChange={(e) => setBeastName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">البنش بريس</label>
                    <input
                      type="number"
                      value={beastBench}
                      onChange={(e) => setBeastBench(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-2 text-xs font-bold text-center text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">السكوات</label>
                    <input
                      type="number"
                      value={beastSquat}
                      onChange={(e) => setBeastSquat(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-2 text-xs font-bold text-center text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">الديدليفت</label>
                    <input
                      type="number"
                      value={beastDeadlift}
                      onChange={(e) => setBeastDeadlift(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-2 text-xs font-bold text-center text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={copyBeastCardSummary}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/25 active:scale-95 transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{beastCardCopied ? 'تم نسخ نص البطاقة للمشاركة!' : 'نسخ ملخص الإنجاز للستوري'}</span>
                </button>
              </div>

              {/* The Styled Shareable Graphic Card */}
              <div className="lg:col-span-7">
                <div className="max-w-md mx-auto bg-gradient-to-br from-slate-950 via-gray-900 to-black border-2 border-cyan-500/80 rounded-3xl p-6 sm:p-7 shadow-[0_0_50px_rgba(6,182,212,0.25)] relative overflow-hidden text-right">
                  {/* Decorative corner glows */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>
                  
                  {/* Top glowing bar */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 via-amber-400 to-blue-500"></div>

                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-cyan-400 flex items-center justify-center bg-slate-950 shadow-lg shadow-cyan-500/40 shrink-0">
                        <img 
                          src="/coach.jpg" 
                          alt="الكابتن فولكوف" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-sm font-black text-white tracking-wider block font-heading">
                          VOLKOV.SHADOW
                        </span>
                        <span className="text-[10px] text-cyan-400 font-bold">OFFICIAL ATHLETE PASSPORT</span>
                      </div>
                    </div>
                    
                    <div className="text-left">
                      <span className="text-[10px] text-amber-400/80 block font-bold">STREAK DAY</span>
                      <span className="text-sm font-black px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 inline-flex items-center gap-1 font-mono">
                        🔥 {currentChallengeDayNumber}/30
                      </span>
                    </div>
                  </div>

                  <div className="my-5 p-4 rounded-2xl bg-slate-950/90 border border-cyan-500/30 text-center relative">
                    <span className="text-[10px] tracking-widest uppercase text-slate-400 font-bold block mb-1">
                      👑 اسم المحارب المعتمد
                    </span>
                    <h4 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-amber-200 tracking-wide font-heading">
                      {beastName || 'بطل فولكوف'}
                    </h4>
                    <span className="inline-block mt-1 text-[11px] text-cyan-300 font-bold bg-cyan-950/60 px-3 py-0.5 rounded-full border border-cyan-500/40">
                      RANK: IRON BEAST LEVEL 1
                    </span>
                  </div>

                  {/* 3 Lifts Stats Grid */}
                  <div className="grid grid-cols-3 gap-2.5 my-5">
                    <div className="bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-colors text-center">
                      <span className="text-[10px] text-slate-400 block font-bold">بنش بريس</span>
                      <strong className="text-xl font-black text-cyan-400 font-mono block mt-0.5">{beastBench}</strong>
                      <span className="text-[9px] text-slate-500">KG BENCH</span>
                    </div>
                    <div className="bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800 hover:border-amber-500/50 transition-colors text-center">
                      <span className="text-[10px] text-slate-400 block font-bold">سكوات</span>
                      <strong className="text-xl font-black text-amber-400 font-mono block mt-0.5">{beastSquat}</strong>
                      <span className="text-[9px] text-slate-500">KG SQUAT</span>
                    </div>
                    <div className="bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800 hover:border-rose-500/50 transition-colors text-center">
                      <span className="text-[10px] text-slate-400 block font-bold">ديدليفت</span>
                      <strong className="text-xl font-black text-rose-400 font-mono block mt-0.5">{beastDeadlift}</strong>
                      <span className="text-[9px] text-slate-500">KG DEADLIFT</span>
                    </div>
                  </div>

                  {/* Total Power Index */}
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-950/80 via-slate-900 to-amber-950/80 border border-slate-800 flex items-center justify-between text-xs mb-4">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block">مجموع الرفعات الثلاثية (TOTAL):</span>
                      <strong className="text-cyan-300 font-black font-mono text-sm">
                        {(parseFloat(beastBench) || 0) + (parseFloat(beastSquat) || 0) + (parseFloat(beastDeadlift) || 0)} كغ قوة حديدية
                      </strong>
                    </div>
                    <span className="text-xs font-black px-2.5 py-1 rounded-xl bg-cyan-500 text-slate-950">
                      VERIFIED ✅
                    </span>
                  </div>

                  {/* Footer Tag */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-1 text-cyan-400 font-bold">
                      <span>Coach: @volkov.shadow</span>
                    </div>
                    <span className="font-extrabold text-white">#VOLKOV_BEAST</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ================= 2. WATER TRACKER TAB (WITH EMPTY TANK BUTTON) ================= */}
      {activeSubTool === 'water' && (
        <div className="max-w-2xl mx-auto bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 text-center shadow-2xl shadow-black/80 animate-fadeIn">
          
          <div className="border-b border-slate-800 pb-4 mb-6 text-right flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-white font-heading">خزان شرب الماء اليومي (Hydration Tracker)</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                شرب كميات كافية من الماء ضروري لضخ الدم في العضلات وتجنب التقلصات وزيادة كفاءة حرق الدهون.
              </p>
            </div>
            <Droplets className="w-8 h-8 text-sky-400 shrink-0" />
          </div>

          {/* Success Toast */}
          {waterResetToast && (
            <div className="mb-4 p-3 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-xs sm:text-sm font-bold animate-fadeIn flex items-center justify-center gap-2">
              <Check className="w-4 h-4 text-cyan-400" />
              <span>تم تفريغ الخزان بنجاح! بداية يوم جديد مفعم بالطاقة 💪</span>
            </div>
          )}

          {/* Progress Cylinder / Bottle */}
          <div className="my-6">
            <div className="relative w-44 h-60 mx-auto bg-slate-950 rounded-3xl border-4 border-sky-500/40 overflow-hidden flex flex-col justify-end shadow-2xl shadow-sky-500/10">
              
              {/* Water fill animation */}
              <div 
                className="w-full bg-gradient-to-t from-sky-600 via-sky-500 to-cyan-400 transition-all duration-700 opacity-90"
                style={{ height: `${waterPercentage}%` }}
              />

              {/* Overlay text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-4xl font-black text-white drop-shadow-lg font-mono">
                  {waterPercentage}%
                </span>
                <span className="text-xs font-bold text-white drop-shadow mt-1">
                  {(currentWaterMl / 1000).toFixed(2)} / {(dailyGoalMl / 1000).toFixed(1)} لتر
                </span>
              </div>
            </div>

            {waterPercentage >= 100 && (
              <div className="mt-4 text-xs font-bold text-emerald-400 bg-emerald-500/15 px-4 py-1.5 rounded-full inline-block border border-emerald-500/30">
                🎉 رائع يا بطل! حققت هدفك اليومي من شرب الماء بنجاح
              </div>
            )}
          </div>

          {/* Quick Add Buttons */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <button
              onClick={() => handleAddWater(250)}
              className="py-3 px-2 rounded-2xl bg-slate-950 hover:bg-sky-950/50 text-sky-300 border border-slate-800 hover:border-sky-500/50 text-xs sm:text-sm font-bold transition-all cursor-pointer shadow active:scale-95"
            >
              + 250 مل (كوب)
            </button>

            <button
              onClick={() => handleAddWater(500)}
              className="py-3 px-2 rounded-2xl bg-slate-950 hover:bg-sky-950/50 text-sky-300 border border-slate-800 hover:border-sky-500/50 text-xs sm:text-sm font-bold transition-all cursor-pointer shadow active:scale-95"
            >
              + 500 مل (شيكر)
            </button>

            <button
              onClick={() => handleAddWater(1000)}
              className="py-3 px-2 rounded-2xl bg-slate-950 hover:bg-sky-950/50 text-sky-300 border border-slate-800 hover:border-sky-500/50 text-xs sm:text-sm font-bold transition-all cursor-pointer shadow active:scale-95"
            >
              + 1 لتر (قارورة)
            </button>
          </div>

          {/* PROMINENT EMPTY WATER TANK BUTTON */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-right">
              <strong className="text-sm text-white block">بدء يوم تدريبي جديد؟</strong>
              <span className="text-xs text-slate-400">قُم بتفريغ الخزان لتتبع شرب الماء من الصفر لليوم الجديد</span>
            </div>

            <button
              onClick={handleEmptyWaterTank}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600/80 to-rose-600/80 hover:from-red-600 hover:to-rose-600 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all active:scale-95"
            >
              <RotateCcw className="w-4 h-4" />
              <span>تفريغ الخزان وبدء يوم جديد 🔄</span>
            </button>
          </div>

          {/* Goal selection */}
          <div className="flex items-center justify-between border-t border-slate-800 pt-4 text-xs">
            <div className="flex items-center gap-2 text-right">
              <span className="text-slate-400 font-bold">تعديل هدفك اليومي:</span>
              <select
                value={dailyGoalMl}
                onChange={(e) => setDailyGoalMl(parseInt(e.target.value))}
                className="bg-slate-950 text-cyan-300 border border-slate-700 rounded-lg px-2 py-1 focus:outline-none"
              >
                <option value="2500">2.5 لتر</option>
                <option value="3000">3.0 لتر</option>
                <option value="3500">3.5 لتر</option>
                <option value="4000">4.0 لتر</option>
                <option value="4500">4.5 لتر</option>
              </select>
            </div>
            <span className="text-slate-500">الحفظ تلقائي</span>
          </div>

        </div>
      )}

      {/* ================= 3. DISCIPLINE & STREAK TRACKER ================= */}
      {activeSubTool === 'streak' && (
        <div className="max-w-3xl mx-auto bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80 animate-fadeIn text-right">
          
          <div className="border-b border-slate-800 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-extrabold text-xs">
                  حفظ تلقائي في الهاتف 📱
                </span>
                <span className="text-xs text-slate-400">بدون إنترنت أو سيرفر</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white font-heading mt-1">
                تحدي الـ 30 يوماً بلا انقطاع (Iron Habit Streak)
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                تحديث يومي تلقائي: يتم حساب اليوم 1، 2، 3... حتى اليوم 30 وحفظ إنجازاتك في هاتفك.
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 border border-amber-500/40 font-black text-sm shadow-md">
                <Flame className="w-5 h-5 text-amber-400 fill-amber-400 animate-pulse" />
                <span>أنت في اليوم {currentChallengeDayNumber} من 30 🔥</span>
              </div>
            </div>
          </div>

          {/* 30 Days Dynamic Progress Bar */}
          <div className="mb-6 bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-cyan-400">
                اليوم الحالي: <strong className="text-white font-mono text-sm">{currentChallengeDayNumber}</strong> / 30 يوماً
              </span>
              <span className="text-amber-400 font-mono">
                {Math.round((currentChallengeDayNumber / 30) * 100)}% من التحدي مكتمل
              </span>
            </div>
            <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-amber-400 transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(100, (currentChallengeDayNumber / 30) * 100)}%` }}
              ></div>
            </div>

            {/* 30 Days Quick Grid (Days 1 to 30) */}
            <div className="mt-4 pt-3 border-t border-slate-900">
              <span className="text-[11px] text-slate-400 font-bold block mb-2">خريطة الـ 30 يوماً التدريبية:</span>
              <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5 text-center">
                {Array.from({ length: 30 }, (_, i) => i + 1).map((dayNum) => {
                  const isPastOrCurrent = dayNum <= currentChallengeDayNumber;
                  const isCurrent = dayNum === currentChallengeDayNumber;
                  return (
                    <div
                      key={dayNum}
                      className={`py-1.5 px-1 rounded-xl text-[10px] font-mono font-black transition-all ${
                        isCurrent
                          ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30 scale-105 border border-amber-300'
                          : isPastOrCurrent
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                          : 'bg-slate-900 text-slate-600 border border-slate-800'
                      }`}
                      title={`اليوم ${dayNum}`}
                    >
                      {isCurrent ? `★ ${dayNum}` : `يوم ${dayNum}`}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Today's Checklist */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-cyan-400 block">
                مهام اليوم التدريبي ({todayKey}):
              </span>
              <button
                onClick={() => {
                  if (window.confirm('هل تريد إعادة بدء تحدي الـ 30 يوماً من اليوم 1؟')) {
                    resetChallengeStart();
                  }
                }}
                className="text-[11px] text-slate-400 hover:text-red-400 cursor-pointer underline"
              >
                إعادة ضبط بداية التحدي (اليوم 1)
              </button>
            </div>

            {[
              { id: 'gym', label: '🏋️‍♂️ الذهاب للجيم وأداء التمرين بتركيز', done: todayStreak.gym },
              { id: 'diet', label: '🥗 الالتزام بالدايت وسد احتياج البروتين', done: todayStreak.diet },
              { id: 'water', label: '💧 شرب ما لا يقل عن 3 لترات من الماء', done: todayStreak.water },
              { id: 'sleep', label: '😴 النوم العميق لمدة 7-8 ساعات للاستشفاء', done: todayStreak.sleep },
            ].map((habit) => (
              <button
                key={habit.id}
                onClick={() => toggleStreakHabit(habit.id as any)}
                className={`w-full p-4 rounded-2xl border text-right transition-all flex items-center justify-between cursor-pointer ${
                  habit.done
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                    habit.done ? 'bg-emerald-500 text-slate-950' : 'border border-slate-600 bg-slate-900'
                  }`}>
                    {habit.done && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                  <span className={`text-sm font-bold ${habit.done ? 'text-emerald-300 line-through opacity-90' : 'text-white'}`}>
                    {habit.label}
                  </span>
                </div>
                <span className="text-xs text-slate-400">{habit.done ? 'مكتمل ✅' : 'انقر للإكمال'}</span>
              </button>
            ))}
          </div>

          {/* Motivation card */}
          <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-xs sm:text-sm text-cyan-200">
            <strong>💡 حكمة الكابتن فولكوف:</strong>
            <p className="mt-1 text-slate-300">
              "الانضباط هو أن تفعل ما يجب عليك فعله حتى عندما لا تشعر بالرغبة في ذلك. هذا هو الفرق الوحيد بين البطل والشخص العادي."
            </p>
          </div>

        </div>
      )}

      {/* ================= 4. SUPPLEMENTS & CREATINE PROTOCOL ================= */}
      {activeSubTool === 'supplements' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Creatine Calculator Card */}
          <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-2 mb-1">
                <Pill className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-black text-white font-heading">حاسبة جرعات الكرياتين مونوهيدرات (Creatine Dosage)</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                الكرياتين هو المكمل رقم #1 عالمياً المثبت علمياً لزيادة القوة وتضخيم الألياف العضلية وحبس الماء داخل الخلايا.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">وزن جسمك الحالي (كغ)</label>
                <input
                  type="number"
                  value={bodyWeightKg}
                  onChange={(e) => setBodyWeightKg(parseFloat(e.target.value) || 70)}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-lg font-bold text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">طريقة الاستخدام المفضلة</label>
                <select
                  value={creatineProtocol}
                  onChange={(e) => setCreatineProtocol(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                >
                  <option value="maintenance">الاستخدام المستمر الثابت (5 غرام يومياً) - موصى به</option>
                  <option value="loading">مرحلة التحميل السريعة (5-7 أيام ثم تثبيت)</option>
                </select>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-xs text-slate-400 block mb-1">الجرعة اليومية</span>
                <span className="text-2xl font-black text-cyan-400">
                  {creatineProtocol === 'maintenance' ? '5 غرام' : `${calculatedCreatineLoading} غرام`}
                </span>
                <span className="text-[11px] text-slate-400 block mt-1">
                  {creatineProtocol === 'maintenance' ? 'سكوب واحد يومياً' : 'مقسمة على 4 جرعات باليوم'}
                </span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-xs text-slate-400 block mb-1">التوقيت المثالي</span>
                <span className="text-base font-black text-emerald-400">بعد التمرين مباشرة</span>
                <span className="text-[11px] text-slate-400 block mt-1">مع كارب سريع (موز/عصير) لسرعة الامتصاص</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-xs text-slate-400 block mb-1">الماء الإلزامي يومياً</span>
                <span className="text-2xl font-black text-sky-400">{waterForCreatine} لتر</span>
                <span className="text-[11px] text-slate-400 block mt-1">لتجنب الجفاف ومساعدة الكلى</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 text-xs text-slate-300 leading-relaxed">
              💡 <strong>خرافات شائعة:</strong> الكرياتين لا يسبب تساقط الشعر عند الأشخاص الأصحاء ولا يحتاج لفترة انقطاع (Cycle)؛ يمكنك الاستمرار عليه طوال العام بأمان طالما تشرب كمية كافية من الماء.
            </div>
          </div>

          {/* Other Core Supplements Guide */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-2">
              <strong className="text-sm font-bold text-amber-400 block">🥛 بروتين مصل اللبن (Whey Protein)</strong>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>الجرعة:</strong> 1-2 سكوب (25-50g بروتين).<br />
                <strong>التوقيت:</strong> بعد التمرين أو كوجبة خفيفة لسد عجز البروتين اليومي بسهولة.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-2">
              <strong className="text-sm font-bold text-emerald-400 block">⚡ الكافيين والـ Pre-Workout</strong>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>الجرعة:</strong> 150-300mg كافيين (أو كوب قهوة مركز).<br />
                <strong>التوقيت:</strong> قبل التمرين بـ 30-45 دقيقة لزيادة التركيز وقوة التحمل العضلي.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-2">
              <strong className="text-sm font-bold text-purple-400 block">🐟 أوميغا 3 والمغنيسيوم</strong>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>الجرعة:</strong> 1000-2000mg أوميغا 3 + 400mg مغنيسيوم.<br />
                <strong>التوقيت:</strong> الأوميغا بعد وجبة دهنية، والمغنيسيوم قبل النوم لارتخاء العضلات.
              </p>
            </div>
          </div>

        </div>
      )}

      {/* ================= 5. US NAVY BODY FAT CALCULATOR ================= */}
      {activeSubTool === 'bodyfat' && (
        <div className="max-w-2xl mx-auto bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80 animate-fadeIn text-right">
          
          <div className="border-b border-slate-800 pb-4 mb-6">
            <h3 className="text-lg font-black text-white font-heading">حاسبة نسبة الدهون الدقيقة (US Navy Body Fat)</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              طريقة قياس معتمدة عالمياً لقياس نسبة الدهون الصافية باستخدام شريط القياس المتري.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">الجنس</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    gender === 'male' ? 'bg-cyan-500 text-slate-950 font-black' : 'bg-slate-950 text-slate-300 border border-slate-800'
                  }`}
                >
                  ذكر 👨
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    gender === 'female' ? 'bg-pink-500 text-slate-950 font-black' : 'bg-slate-950 text-slate-300 border border-slate-800'
                  }`}
                >
                  أنثى 👩
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">الطول (سم)</label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(parseFloat(e.target.value) || 170)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">محيط الخصر عند السرة (سم)</label>
              <input
                type="number"
                value={waistCm}
                onChange={(e) => setWaistCm(parseFloat(e.target.value) || 80)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">محيط الرقبة تحت الحنجرة (سم)</label>
              <input
                type="number"
                value={neckCm}
                onChange={(e) => setNeckCm(parseFloat(e.target.value) || 38)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
              />
            </div>

            {gender === 'female' && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-300 mb-1">محيط الورك في أعرض نقطة (سم)</label>
                <input
                  type="number"
                  value={hipCm}
                  onChange={(e) => setHipCm(parseFloat(e.target.value) || 95)}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Result Card */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-cyan-500/40 text-center mb-4">
            <span className="text-xs text-slate-400 block mb-1">نسبة الدهون المقدرة في جسمك</span>
            <span className="text-4xl sm:text-5xl font-black text-white font-mono block my-2">
              {calculatedBf}%
            </span>
            <span className={`text-base font-extrabold block ${bfCategoryInfo.color}`}>
              {bfCategoryInfo.label}
            </span>
            <p className="text-xs text-slate-400 mt-1">{bfCategoryInfo.desc}</p>
          </div>

        </div>
      )}

      {/* ================= 6.5. 10-ROW EXERCISE & WEIGHT TABLE GENERATOR ================= */}
      {activeSubTool === 'weight_tracker' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header Card & Generate Action */}
          <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 mb-6 gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg">
                  ⚖️
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
                    جدول الأوزان والتمارين (10 خانات يميناً و 10 يساراً)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    اضغط على زر <strong className="text-cyan-400 font-bold">"توليد جدول الأوزان"</strong> ليظهر لك جدول مخصص مكون من 10 خانات: اسم التمرين على اليمين والوزن بالكيلوغرام على اليسار.
                  </p>
                </div>
              </div>
              <span className="text-xs text-cyan-400 font-bold bg-cyan-500/10 px-3.5 py-1.5 rounded-full border border-cyan-500/20 self-start sm:self-auto shrink-0">
                ⚡ حفظ تلقائي في هاتفك
              </span>
            </div>

            {!isTableGenerated ? (
              <div className="text-center py-10 px-4 bg-slate-950/70 border-2 border-dashed border-cyan-500/40 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-3 text-2xl">
                  📋
                </div>
                <h4 className="text-lg font-black text-white mb-2 font-heading">جاهز لإنشاء وتوليد جدول أوزانك؟</h4>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto mb-6">
                  سيتم توليد 10 خانات منظمة لكتابة تمارينك وأوزانك مع حفظ تلقائي دائم في هاتفك.
                </p>
                <button
                  onClick={handleGenerate10Table}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 hover:brightness-110 text-slate-950 font-black text-base shadow-xl shadow-cyan-500/25 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <Sparkles className="w-5 h-5 fill-slate-950" />
                  <span>توليد جدول الأوزان والتمارين</span>
                </button>
              </div>
            ) : (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-xs sm:text-sm font-bold text-slate-200">
                      تم توليد الجدول بنجاح (10 تمارين يميناً + 10 أوزان يساراً)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopy10Table}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-cyan-300 border border-cyan-500/40 cursor-pointer flex items-center gap-1.5 transition-colors"
                    >
                      <Copy className="w-4 h-4 text-cyan-400" />
                      <span>{tableCopiedNotice ? 'تم النسخ بنجاح!' : 'نسخ الجدول كاملاً'}</span>
                    </button>
                    <button
                      onClick={handleReset10Table}
                      className="px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-xs font-bold text-red-400 border border-red-500/30 cursor-pointer transition-colors"
                    >
                      تفريغ الخانات
                    </button>
                  </div>
                </div>

                {/* 10-Row Exercise Table (Right: Exercise Name, Left: Weight in Kg) */}
                <div className="overflow-hidden border border-slate-800 rounded-2xl bg-slate-950">
                  <div className="grid grid-cols-12 bg-slate-900/90 text-xs font-black text-slate-300 py-3.5 px-4 border-b border-slate-800">
                    <div className="col-span-2 sm:col-span-1 text-center text-cyan-400">#</div>
                    <div className="col-span-6 sm:col-span-7 text-right">
                      🏋️‍♂️ اسم التمرين (يمين)
                    </div>
                    <div className="col-span-4 sm:col-span-4 text-left">
                      ⚖️ الوزن (يسار)
                    </div>
                  </div>

                  <div className="divide-y divide-slate-900">
                    {tableRows.map((row) => (
                      <div
                        key={row.id}
                        className="grid grid-cols-12 items-center gap-2 p-2.5 sm:p-3 hover:bg-slate-900/40 transition-colors"
                      >
                        {/* Number Index */}
                        <div className="col-span-2 sm:col-span-1 text-center font-mono font-black text-cyan-400 text-xs sm:text-sm">
                          {row.id}
                        </div>

                        {/* Right: Exercise Name */}
                        <div className="col-span-6 sm:col-span-7">
                          <input
                            type="text"
                            value={row.exerciseName}
                            onChange={(e) => handleUpdateRowExercise(row.id, e.target.value)}
                            placeholder={`مثال: بنش بريس، سكوات...`}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2 text-xs sm:text-sm text-white font-bold placeholder-slate-600 focus:outline-none transition-colors"
                          />
                        </div>

                        {/* Left: Weight in Kg */}
                        <div className="col-span-4 sm:col-span-4">
                          <div className="relative">
                            <input
                              type="text"
                              value={row.weightKg}
                              onChange={(e) => handleUpdateRowWeight(row.id, e.target.value)}
                              placeholder="80"
                              className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 rounded-xl px-3 py-2 text-xs sm:text-sm font-mono font-black text-amber-300 placeholder-slate-600 focus:outline-none text-left pl-10 transition-colors"
                            />
                            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-500 pointer-events-none">
                              كغ
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary / Total Footnote */}
                <div className="mt-4 p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <div className="text-slate-300">
                    💡 <strong className="text-white">نصيحة الكابتن فولكوف:</strong> سجّل أوزانك في كل تمرين بدقة لتطبيق مبدأ الزيادة التدريجية (Progressive Overload) وكسر أرقامك السابقة.
                  </div>
                  <button
                    onClick={handleCopy10Table}
                    className="w-full sm:w-auto px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs cursor-pointer shadow-md transition-all shrink-0"
                  >
                    نسخ القائمة
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= 6. WORKOUT LOGGER TAB ================= */}
      {activeSubTool === 'logger' && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Add Log Form */}
          <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">تسجيل جولة أو رقم قياسي جديد (PR)</h3>
              </div>
              <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                💾 يتم الحفظ التلقائي في جهازك
              </span>
            </div>

            <form onSubmit={handleAddLog} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-300 mb-1">اسم التمرين</label>
                <input
                  type="text"
                  value={logExercise}
                  onChange={(e) => setLogExercise(e.target.value)}
                  placeholder="مثال: سكوات، بنش بريس، سحب ظهر..."
                  required
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">العضلة المستهدفة</label>
                <select
                  value={logMuscle}
                  onChange={(e) => setLogMuscle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                >
                  <option value="الصدر">الصدر (Chest)</option>
                  <option value="الظهر">الظهر (Back)</option>
                  <option value="الأرجل">الأرجل (Legs)</option>
                  <option value="الأكتاف">الأكتاف (Shoulders)</option>
                  <option value="البايسبس">البايسبس (Biceps)</option>
                  <option value="الترايسبس">الترايسبس (Triceps)</option>
                  <option value="البطن">البطن (Abs)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">الوزن المرفوع (كغ)</label>
                <input
                  type="number"
                  step="0.5"
                  value={logWeight}
                  onChange={(e) => setLogWeight(e.target.value)}
                  placeholder="مثال: 90"
                  required
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">عدد التكرارات (Reps)</label>
                <input
                  type="number"
                  value={logReps}
                  onChange={(e) => setLogReps(e.target.value)}
                  placeholder="مثال: 8"
                  required
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">عدد الجولات (Sets)</label>
                <input
                  type="number"
                  value={logSets}
                  onChange={(e) => setLogSets(e.target.value)}
                  placeholder="مثال: 4"
                  required
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">مقياس الجهد RPE (من 1 إلى 10)</label>
                <select
                  value={logRpe}
                  onChange={(e) => setLogRpe(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                >
                  <option value="6">6 - سهل ومريح</option>
                  <option value="7">7 - جهد متوسط مع 3 تكرارات متبقية</option>
                  <option value="8">8 - جهد قوي مع تكرارين متبقيين</option>
                  <option value="9">9 - جهد شاق جداً مع تكرار واحد متبقي</option>
                  <option value="10">10 - فشل عضلي تام أقصى طاقة</option>
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-xs font-bold text-slate-300 mb-1">ملاحظة أداء أو إحساس (اختياري)</label>
                <input
                  type="text"
                  value={logNotes}
                  onChange={(e) => setLogNotes(e.target.value)}
                  placeholder="مثال: تحكم رائع في النزول السلبي، زيادة 2.5 كغ عن الأسبوع الماضي..."
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-1 flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-cyan-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>حفظ التمرين</span>
                </button>
              </div>
            </form>
          </div>

          {/* Logs History List */}
          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white">سجل تمارينك الموثقة ({logs.length})</h3>
              </div>

              {logs.length > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyLogs}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 cursor-pointer flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{copiedLogNotice ? 'تم النسخ!' : 'نسخ السجل'}</span>
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('هل أنت متأكد من رغبتك في تفريغ السجل بالكامل؟')) {
                        setLogs([]);
                      }
                    }}
                    className="px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-xs font-bold text-red-400 border border-red-500/30 cursor-pointer"
                  >
                    تفريغ
                  </button>
                </div>
              )}
            </div>

            {logs.length === 0 ? (
              <div className="text-center py-10">
                <AlertCircle className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                <p className="text-sm text-slate-400">لم تسجل أي تمرين بعد. املأ النموذج أعلاه لتوثيق أوزانك وتتبع تطورك!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {logs.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-950 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs text-slate-400">{item.date}</span>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300">
                          {item.muscle}
                        </span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300">
                          RPE {item.rpe}/10
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white">{item.exercise}</h4>
                      {item.notes && (
                        <p className="text-xs text-slate-400 italic">💡 {item.notes}</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-800">
                      <div className="text-left sm:text-right">
                        <span className="text-xl font-black text-cyan-400 block">{item.weight} كغ</span>
                        <span className="text-xs text-slate-400">{item.sets} مجموعات × {item.reps} تكرار</span>
                      </div>

                      <button
                        onClick={() => handleDeleteLog(item.id)}
                        className="p-2 rounded-lg bg-slate-900 text-slate-500 hover:text-red-400 hover:bg-red-500/10 cursor-pointer transition-colors"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>
      )}

      {/* ================= 7. SUBSTITUTES TAB ================= */}
      {activeSubTool === 'substitutes' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-5 sm:p-7 shadow-2xl shadow-black/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-black text-white font-heading">دليل بدائل التمارين الذكية (Smart Exercise Swaps)</h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  هل الجهاز مشغول في الجيم أو تشعر بألم في المفصل؟ اعثر فوراً على أفضل بديل يمنحك نفس النتيجة العضلية.
                </p>
              </div>
            </div>

            <input
              type="text"
              value={subSearch}
              onChange={(e) => setSubSearch(e.target.value)}
              placeholder="ابحث بالتمرين الأصلي أو العضلة (مثال: سكوات، بنش، عقلة، ديدليفت)..."
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          <div className="space-y-6">
            {filteredSubstitutes.map((sub, idx) => (
              <div
                key={idx}
                className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 rounded-3xl p-6 sm:p-7 shadow-xl"
              >
                {/* Header */}
                <div className="border-b border-slate-800 pb-4 mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                      {sub.muscle}
                    </span>
                  </div>
                  <h4 className="text-lg font-black text-white font-heading">{sub.original}</h4>
                  <span className="text-xs text-rose-300 block mt-1">⚠️ سبب البحث عن بديل: {sub.reason}</span>
                </div>

                {/* Alternatives List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sub.alternatives.map((alt, aIdx) => (
                    <div
                      key={aIdx}
                      className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <strong className="text-sm text-white">{alt.name}</strong>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed pr-6">
                        {alt.benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ================= 8. PLATES CALCULATOR TAB ================= */}
      {activeSubTool === 'plates' && (
        <div className="max-w-2xl mx-auto bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80 animate-fadeIn">
          
          <div className="border-b border-slate-800 pb-4 mb-6">
            <h3 className="text-lg font-black text-white font-heading">حاسبة طارات البار الأولمبي (Barbell Plate Math)</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              أدخل الوزن الإجمالي المستهدف وسنحسب لك بدقة الطارات التي تضعها على كل جهة من البار.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">الوزن الإجمالي المستهدف (كغ)</label>
              <input
                type="number"
                step="2.5"
                min="20"
                max="500"
                value={targetWeight}
                onChange={(e) => setTargetWeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-lg font-bold text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">وزن البار نفسه</label>
              <select
                value={barWeight}
                onChange={(e) => setBarWeight(parseFloat(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
              >
                <option value="20">بار أولمبي قياسي (20 كغ)</option>
                <option value="15">بار أولمبي نسائي/تقني (15 كغ)</option>
                <option value="10">بار خفيف (10 كغ)</option>
                <option value="8">بار زجزاج EZ-Bar (8 كغ)</option>
              </select>
            </div>
          </div>

          {/* Quick preset weight buttons */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[60, 80, 100, 120, 140, 160].map((w) => (
              <button
                key={w}
                onClick={() => setTargetWeight(w)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  targetWeight === w ? 'bg-cyan-500 text-slate-950 font-black' : 'bg-slate-950 text-slate-300 border border-slate-800'
                }`}
              >
                {w} كغ
              </button>
            ))}
          </div>

          {/* Visual Plates Result */}
          <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 mb-4 text-center">
            <span className="text-xs text-slate-400 block mb-2">الطارات المطلوبة على كل جهة (Per Side):</span>
            
            {targetWeight < barWeight ? (
              <p className="text-sm text-rose-400">الوزن المستهدف أقل من وزن البار نفسه ({barWeight} كغ)!</p>
            ) : plateCalcResult.platesPerSide.length === 0 ? (
              <p className="text-sm text-cyan-400 font-bold">البار فارغ بدون أي طارات ({barWeight} كغ)</p>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-3 py-3">
                {plateCalcResult.platesPerSide.map((p, idx) => (
                  <div
                    key={idx}
                    className={`px-4 py-3 rounded-2xl border flex flex-col items-center justify-center shadow-lg font-black ${
                      p.weight === 25
                        ? 'bg-red-500/20 text-red-300 border-red-500/40'
                        : p.weight === 20
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                        : p.weight === 15
                        ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40'
                        : p.weight === 10
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-800 text-slate-200 border-slate-700'
                    }`}
                  >
                    <span className="text-lg">{p.weight} كغ</span>
                    <span className="text-[11px] font-bold text-white">× {p.count} طارة</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-slate-900 text-xs text-slate-400">
              الوزن في كل جهة: <strong>{((targetWeight - barWeight) / 2).toFixed(1)} كغ</strong> | وزن البار: <strong>{barWeight} كغ</strong>
            </div>
          </div>

        </div>
      )}

      {/* ================= 9. WARMUP TAB ================= */}
      {activeSubTool === 'warmup' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg font-black text-white font-heading">دليل الإحماء الديناميكي والوقاية من التمزقات</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                5 إلى 7 دقائق من الإحماء الحركي ترفع درجة حرارة المفاصل وتفرز السائل الزليلي (Synovial Fluid) وتزيد القوة بنسبة 15%.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Upper Body Routine */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 text-cyan-400 font-bold border-b border-slate-800/80 pb-2">
                  <Flame className="w-4 h-4" />
                  <span>روتين إحماء الجزء العلوي (صدر، ظهر، أكتاف)</span>
                </div>
                
                {/* Movement GIF & Tips */}
                <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-800 p-2 text-center">
                  <img
                    src="https://fitnessprogramer.com/wp-content/uploads/2021/06/Arm-Circles.gif"
                    alt="دوران الذراعين والإحماء الحركي"
                    className="w-full h-36 object-contain rounded-lg bg-slate-950"
                    loading="lazy"
                  />
                  <span className="text-[11px] text-cyan-400 font-bold block mt-1.5">
                    1. إحماء وتليين مفصل الكتف والكفة المدورة
                  </span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pr-4 list-disc">
                  <li><strong>دوران الذراعين والأكتاف:</strong> 15 دورة للأمام و 15 دورة للخلف لتنشيط مفصل الكتف.</li>
                  <li><strong>إحماء الكفة المدورة (Rotator Cuff):</strong> سحب خارجي وداخلي بالباند الخفيف 15 تكرار.</li>
                  <li><strong>سحب الحبل للوجه (Face Pulls):</strong> وزن خفيف جداً لتنبيه عضلات أعلى الظهر.</li>
                  <li><strong>جولات إحماء تصاعدية:</strong> جولة بالبار فارغاً ثم 50% من وزن التشغيل قبل البدء بالجولات الشاقة.</li>
                </ul>
              </div>

              {/* Lower Body Routine */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold border-b border-slate-800/80 pb-2">
                  <Flame className="w-4 h-4" />
                  <span>روتين إحماء الجزء السفلي (أرجل، حوض، ركبتين)</span>
                </div>

                {/* Movement GIF & Tips */}
                <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-800 p-2 text-center">
                  <img
                    src="https://fitnessprogramer.com/wp-content/uploads/2021/05/bodyweight-squat.gif"
                    alt="سكوات حركي بوزن الجسم"
                    className="w-full h-36 object-contain rounded-lg bg-slate-950"
                    loading="lazy"
                  />
                  <span className="text-[11px] text-amber-400 font-bold block mt-1.5">
                    2. فتح الحوض وتليين أربطة الركبة والكاحل
                  </span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pr-4 list-disc">
                  <li><strong>تأرجح الساقين (Leg Swings):</strong> 15 تكرار لكل قدم للأمام والخلف وللجانبين لفتح الحوض.</li>
                  <li><strong>سكوات عميق بوزن الجسم (Deep Squat Hold):</strong> البقاء في أسفل الحركة 20 ثانية.</li>
                  <li><strong>تمديد أوتار المأبض (Inchworms):</strong> المشي باليدين وتمديد عضلات الفخذ الخلفية وأسفل الظهر.</li>
                  <li><strong>إحماء الكواحيل (Ankle Mobility):</strong> دفع الركبة للأمام نحو الجدار لزيادة مرونة النزول في السكوات.</li>
                </ul>
              </div>
            </div>

            {/* Post-Workout Cool Down */}
            <div className="mt-6 p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-xs sm:text-sm text-emerald-200">
              <strong>💡 نصيحة ما بعد التمرين (Cool Down):</strong>
              <p className="mt-1 leading-relaxed text-slate-300">
                بعد الانتهاء من رفع الأوزان، قُم بعمل إطالات ثابتة (Static Stretches) لمدة 30 ثانية لكل عضلة تم تدريبها لتقليل الشد العضلي وتسريع تدفق الدم الاستشفائي.
              </p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
