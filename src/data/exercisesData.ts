export interface Exercise {
  id: string;
  title: string;
  category: 'chest' | 'back' | 'legs' | 'shoulders' | 'biceps' | 'triceps' | 'abs';
  categoryArabic: string;
  gifUrl: string;
  description: string;
  tags: string[];
  difficulty: 'مبتدئ' | 'متوسط' | 'متقدم';
  equipment: string;
  tips?: string[];
  targetMuscles: string;
}

export const EXERCISES_DATA: Exercise[] = [
  // ================= 1. الصدر (Chest) =================
  {
    id: 'chest-1',
    title: '1. ضغط الصدر بالبار (أفقي)',
    category: 'chest',
    categoryArabic: 'الصدر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif',
    description: 'يبني الكتلة الأساسية لعضلات الصدر الوسطى ويقوي الدفع العلوي.',
    tags: ['الصدر', 'مركب', 'بار'],
    difficulty: 'متوسط',
    equipment: 'بار مستقيم + مقعد مستوي',
    targetMuscles: 'عضلات الصدر الكبرى (Pectoralis Major) والترايسبس والكتف الأمامي',
    tips: [
      'ثبت لوحي الكتف (Scapula) بقوة على المقعد.',
      'اجعل مسار نزول البار أسفل عظمة القص بقليل بزاوية مرفق 45 إلى 60 درجة.',
      'لا تدع البار يرتطم بالصدر بل تحكم في النزول والصعود.'
    ]
  },
  {
    id: 'chest-2',
    title: '2. ضغط صدر علوي بالدمبل',
    category: 'chest',
    categoryArabic: 'الصدر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Dumbbell-Press.gif',
    description: 'يستهدف الجزء العلوي والترقوي للصدر ويمنحه مظهر ممتلئ وعريض.',
    tags: ['الصدر', 'علوي', 'دمبل'],
    difficulty: 'متوسط',
    equipment: 'دمبل + مقعد مائل 30-45 درجة',
    targetMuscles: 'الصدر العلوي (Clavicular Head) والكتف الأمامي',
    tips: [
      'اضبط زاوية المقعد على 30 درجة لتجنب تحويل الحمل بالكامل للكتف.',
      'انزل بالدمبلز حتى مستوى محاذاة الصدر مع التمدد الكامل ثم ادفع للأعلى بحركة طبيعية.'
    ]
  },
  {
    id: 'chest-3',
    title: '3. ضغط صدر مستوي بالدمبل',
    category: 'chest',
    categoryArabic: 'الصدر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Press.gif',
    description: 'تمرين أساسي لعزل وتطوير عضلات الصدر بمدى حركي أعمق من البار.',
    tags: ['الصدر', 'دمبل', 'أساسي'],
    difficulty: 'مبتدئ',
    equipment: 'دمبل + مقعد مستوي',
    targetMuscles: 'الصدر الأوسط والألياف الخارجية',
    tips: [
      'تحكم بمسار الدمبل في الصعود دون أن تجعل الأوزان تتصادم بقوة في الأعلى.',
      'حافظ على قوس خفيف وطبيعي في أسفل الظهر مع تثبيت القدمين بالأرض.'
    ]
  },
  {
    id: 'chest-4',
    title: '4. تمرين فتح الصدر بالدمبل (Chest Fly)',
    category: 'chest',
    categoryArabic: 'الصدر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Fly.gif',
    description: 'يمنح استطالة ممتازة وعرضاً إضافياً لألياف عضلات الصدر مع عزل عالٍ.',
    tags: ['الصدر', 'عزل', 'استطالة'],
    difficulty: 'متوسط',
    equipment: 'دمبل خفيف إلى متوسط + مقعد',
    targetMuscles: 'الألياف الخارجية للصدر والتمدد العضلي',
    tips: [
      'حافظ على انثناء طفيف وثابت في المرفقين لحماية المفصل.',
      'ركز على الإحساس بتمدد ألياف الصدر وليس على رفع أوزان هائلة.'
    ]
  },
  {
    id: 'chest-5',
    title: '5. تمرين المتوازي للصدر (Dips)',
    category: 'chest',
    categoryArabic: 'الصدر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/06/Chest-Dips.gif',
    description: 'يبني الجزء السفلي والخارجي للصدر بقوة خارقة باستخدام وزن الجسم.',
    tags: ['الصدر', 'سفلي', 'وزن الجسم'],
    difficulty: 'متقدم',
    equipment: 'جهاز المتوازي (Dip Station)',
    targetMuscles: 'الصدر السفلي (Lower Chest) والترايسبس',
    tips: [
      'مل بجذعك للأمام بمقدار 30 درجة لتوجيه الحمل الأكبر لعضلة الصدر بدلاً من الترايسبس.',
      'انزل حتى زاوية 90 درجة للمرفق ثم ادفع بقوة.'
    ]
  },

  // ================= 2. الظهر (Back) =================
  {
    id: 'back-1',
    title: '3. سحب عالي للظهر (Lat Pulldown)',
    category: 'back',
    categoryArabic: 'الظهر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Lat-Pulldown.gif',
    description: 'يوسع عضلات الظهر العريضة ويعزز التوازن العلوي بشكل حرف V.',
    tags: ['الظهر', 'عرض', 'كابل'],
    difficulty: 'مبتدئ',
    equipment: 'جهاز سحب الكابل العالي',
    targetMuscles: 'المجنص (Latissimus Dorsi) والظهر العلوي',
    tips: [
      'اسحب البار باتجاه أعلى الصدر واعتمد على سحب المرفقين للأسفل والخلف.',
      'تجنب التأرجح المفرط بالجذع للخلف.'
    ]
  },
  {
    id: 'back-2',
    title: '4. سحب أرضي كابل (Seated Cable Row)',
    category: 'back',
    categoryArabic: 'الظهر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/06/close-grip-cable-row.gif',
    description: 'يزيد من سماكة منتصف الظهر ويقوي عضلات الرويد والترابيس الوسطى.',
    tags: ['الظهر', 'سمك', 'سحب'],
    difficulty: 'مبتدئ',
    equipment: 'جهاز السحب الأرضي',
    targetMuscles: 'منتصف الظهر (Rhomboids) والمجنص الأوسط',
    tips: [
      'اجلس بظهر مستقيم واثنِ الركبتين قليلاً.',
      'اسحب المقبض لأسفل البطن مع ضم لوحي الكتف لثانية واحدة.'
    ]
  },
  {
    id: 'back-3',
    title: '6. سحب بار منحني (Barbell Bent-Over Row)',
    category: 'back',
    categoryArabic: 'الظهر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Cable-Row.gif',
    description: 'أفضل تمرين لبناء سمك وقوة الظهر والكتلة العضلية الإجمالية.',
    tags: ['الظهر', 'سمك', 'بار'],
    difficulty: 'متقدم',
    equipment: 'بار أولمبي مع أوزان',
    targetMuscles: 'كامل عضلات الظهر والقطنية والترابيس',
    tips: [
      'اثنِ الورك بزاوية 45 درجة مع الحفاظ على استقامة الظهر التامة لمنع الإصابات.',
      'اسحب البار نحو السرة مع التركيز على عصر الظهر.'
    ]
  },
  {
    id: 'back-4',
    title: '7. سحب دمبل مفرد (One Arm Dumbbell Row)',
    category: 'back',
    categoryArabic: 'الظهر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Row.gif',
    description: 'يعالج التفاوت العضلي بين الجانبين ويمنح الظهر مدى حركي واسع.',
    tags: ['الظهر', 'مفرد', 'دمبل'],
    difficulty: 'متوسط',
    equipment: 'دمبل + بنش مستوي',
    targetMuscles: 'المجنص (Latissimus) والظهر الأوسط',
    tips: [
      'ثبت ركبة ويد على البنش واسحب الدمبل في اتجاه الورك وليس الصدر.',
      'تجنب لف الجذع أثناء السحب.'
    ]
  },
  {
    id: 'back-5',
    title: '8. ديدليفت أساسي (Barbell Deadlift)',
    category: 'back',
    categoryArabic: 'الظهر',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Deadlift.gif',
    description: 'تمرين القوة الشامل الذي يبني الظهر بالكامل، السلسلة الخلفية والأرجل.',
    tags: ['الظهر', 'قوة', 'مركب'],
    difficulty: 'متقدم',
    equipment: 'بار أولمبي + أوزان أرضية',
    targetMuscles: 'كامل الظهر، القطنية، الهامسترينغ والمقعدة',
    tips: [
      'اجعل البار ملاصقاً للساقين من البداية حتى النهاية.',
      'ادفع الأرض بقدميك ولا تقوس أسفل الظهر أبداً.'
    ]
  },

  // ================= 3. الأرجل (Legs) =================
  {
    id: 'legs-1',
    title: '5. سكوات بالبار (Barbell Squat)',
    category: 'legs',
    categoryArabic: 'الأرجل',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2024/10/smith-machine-squat.gif',
    description: 'ملك التمارين السفلية والأقوى لتضخيم الفخذين وبناء القوة الانفجارية.',
    tags: ['الأرجل', 'شامل', 'مركب'],
    difficulty: 'متقدم',
    equipment: 'راك السكوات + بار أولمبي',
    targetMuscles: 'الفخذ الأمامي (Quadriceps)، المؤخرة، وعضلات الجذع',
    tips: [
      'افتح القدمين بعرض الكتفين مع توجيه أصابع القدم للخارج قليلاً.',
      'اهبط بدفع الحوض للخلف والأسفل حتى توازي الفخذين مع الأرض.',
      'حافظ على الصدر مرفوعاً والتنفس المنتظم.'
    ]
  },
  {
    id: 'legs-2',
    title: '9. جهاز دفع الأرجل (Leg Press)',
    category: 'legs',
    categoryArabic: 'الأرجل',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif',
    description: 'لتضخيم الفخذين بأمان وعزل الأحمال الثقيلة دون إجهاد العمود الفقري.',
    tags: ['الأرجل', 'جهاز', 'ضخامة'],
    difficulty: 'مبتدئ',
    equipment: 'جهاز مكبس الأرجل 45 درجة',
    targetMuscles: 'الفخذ الأمامي والخلفي والمقعدة',
    tips: [
      'لا تقفل الركبتين تماماً في أعلى الحركة لحماية المفصل من الصدمات.',
      'اضغط بكعب القدم على المنصة.'
    ]
  },
  {
    id: 'legs-3',
    title: '10. طعن الأمام بالدمبل (Lunges)',
    category: 'legs',
    categoryArabic: 'الأرجل',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2023/07/bodyweight-lunges.gif',
    description: 'يركز على توازن وتناسق الفخذين والمؤخرة ويقوي استقرار الركبة.',
    tags: ['الأرجل', 'توازن', 'دمبل'],
    difficulty: 'متوسط',
    equipment: 'دمبلز في اليدين أو وزن الجسم',
    targetMuscles: 'الفخذ الأمامي، أوتار الركبة، والألوية',
    tips: [
      'اخطُ خطوة واسعة للأمام بحيث تكون زاوية الركبة 90 درجة.',
      'حافظ على الجذع مستقيماً ومشدوداً.'
    ]
  },
  {
    id: 'legs-4',
    title: '11. مرجحة الفخذ الخلفي (Leg Curl)',
    category: 'legs',
    categoryArabic: 'الأرجل',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/08/Seated-Leg-Curl.gif',
    description: 'يعزل عضلات الفخذ الخلفية (Hamstrings) ويمنحها كروية وقوة عالية.',
    tags: ['الأرجل', 'خلفي', 'عزل'],
    difficulty: 'مبتدئ',
    equipment: 'جهاز ثني الأرجل الخلفي',
    targetMuscles: 'عضلات الفخذ الخلفية (Hamstrings)',
    tips: [
      'اثنِ الركبتين للأقصى مع التوقف لجزء من الثانية في ذروة الانقباض.',
      'ارجع ببطء في مرحلة النزول (الانبساط العضلي).'
    ]
  },
  {
    id: 'legs-5',
    title: '12. تمرين السمانة واقفاً (Calf Raise)',
    category: 'legs',
    categoryArabic: 'الأرجل',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Calf-Raise.gif',
    description: 'لتضخيم وتشكيل عضلات الساق السفلية والبطات وحمايتها من التشنجات.',
    tags: ['الأرجل', 'سمانة', 'عزل'],
    difficulty: 'مبتدئ',
    equipment: 'دمبلز أو جهاز السمانة',
    targetMuscles: 'عضلات السمانة (Gastrocnemius & Soleus)',
    tips: [
      'ارتفع لأعلى نقطة ممكنة على مشط القدمين.',
      'اهبط ببطء للحصول على استطالة كاملة للعضلة.'
    ]
  },

  // ================= 4. الأكتاف (Shoulders) =================
  {
    id: 'shoulders-1',
    title: '6. رفرفة أكتاف جانبي (Lateral Raise)',
    category: 'shoulders',
    categoryArabic: 'الأكتاف',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif',
    description: 'التمرين الذهبي والأساس الحقيقي لتوسيع عرض الأكتاف وإبراز الـ 3D.',
    tags: ['الأكتاف', 'جانبي', 'عزل'],
    difficulty: 'مبتدئ',
    equipment: 'دمبلز خفيفة إلى متوسطة',
    targetMuscles: 'الكتف الجانبي (Lateral Deltoid)',
    tips: [
      'ارفع المرفقين بمستوى الكتف كأنك تصب إبريق ماء.',
      'لا تتأرجح بظهرك؛ الوزن المعتدل مع التكنيك الصارم هو المفتاح.'
    ]
  },
  {
    id: 'shoulders-2',
    title: '13. ضغط أكتاف بالدمبل (Shoulder Press)',
    category: 'shoulders',
    categoryArabic: 'الأكتاف',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Shoulder-Press.gif',
    description: 'يبني الحجم الكلي والكتلة الضخمة للأكتاف الأمامية والجانبية.',
    tags: ['الأكتاف', 'مركب', 'دمبل'],
    difficulty: 'متوسط',
    equipment: 'دمبلز + مقعد بظهر عمودي 80-90 درجة',
    targetMuscles: 'الكتف الأمامي والجانبي والترايسبس',
    tips: [
      'انزل بالدمبل حتى مستوى شحمة الأذن ثم ادفع للأعلى دون ارتطام الأوزان.',
      'حافظ على المرفقين للأمام قليلاً لحماية المفصل.'
    ]
  },
  {
    id: 'shoulders-3',
    title: '14. رفرفة أكتاف أمامي بالدمبل (Front Raise)',
    category: 'shoulders',
    categoryArabic: 'الأكتاف',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2022/02/Dumbbell-4-Ways-Lateral-Raise.gif',
    description: 'يستهدف الجزء الأمامي للكتف بدقة ويعزز اتصاله مع عضلات الصدر العلوية.',
    tags: ['الأكتاف', 'أمامي', 'دمبل'],
    difficulty: 'مبتدئ',
    equipment: 'دمبلز أو بار مستقيم',
    targetMuscles: 'الكتف الأمامي (Anterior Deltoid)',
    tips: [
      'ارفع الذراع حتى مستوى العين فقط دون رفع مبالغ فيه.',
      'انزل ببطء للتحكم العضلي التام.'
    ]
  },
  {
    id: 'shoulders-4',
    title: '15. رفرفة خلفي منحني (Rear Delt Fly)',
    category: 'shoulders',
    categoryArabic: 'الأكتاف',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/45-Degree-Incline-Row.gif',
    description: 'يقوي الكتف الخلفي ويحسن وضعية الجسد والوقوف (Posture) ويمنع انحناء الأكتاف.',
    tags: ['الأكتاف', 'خلفي', 'عزل'],
    difficulty: 'متوسط',
    equipment: 'دمبلز خفيفة أو جهاز الفراشة الخلفي',
    targetMuscles: 'الكتف الخلفي (Posterior Deltoid) وأعلى الظهر',
    tips: [
      'اثنِ الجذع للأمام وافتح الذراعين باتجاه الجوانب كالأجنحة.',
      'ركز على عزل الكتف الخلفي دون الضغط على عضلات الترابيس.'
    ]
  },
  {
    id: 'shoulders-5',
    title: '16. سحب بار عمودي للكتف (Upright Row)',
    category: 'shoulders',
    categoryArabic: 'الأكتاف',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Upright-Row.gif',
    description: 'يقوي أعلى الظهر، عضلات الترابيس والكتف الجانبي بفاعلية عالية.',
    tags: ['الأكتاف', 'قوة', 'بار'],
    difficulty: 'متوسط',
    equipment: 'بار مع أوزان أو كابل',
    targetMuscles: 'الترابيس (Trapezius) والكتف الجانبي',
    tips: [
      'اجعل المسافة بين يديك بعرض الكتفين.',
      'اسحب البار حتى منتصف الصدر مع قيادة الحركة بالمرفقين.'
    ]
  },

  // ================= 5. البايسبس (Biceps) =================
  {
    id: 'biceps-1',
    title: '7. بايسبس بالبار المستقيم (Barbell Curl)',
    category: 'biceps',
    categoryArabic: 'البايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Curl.gif',
    description: 'التمرين الأقوى والأعرق لتكبير كتلة الذراع الأمامية بالكامل.',
    tags: ['البايسبس', 'كتلة', 'بار'],
    difficulty: 'متوسط',
    equipment: 'بار أولمبي مستقيم أو بار EZ',
    targetMuscles: 'الرأس الطويل والقصير للبايسبس',
    tips: [
      'ثبت المرفقين بجانب الخصر ولا تحركهما للأمام أو الخلف أثناء الرفع.',
      'تجنب استخدام المرجحة بأسفل الظهر.'
    ]
  },
  {
    id: 'biceps-2',
    title: '17. بايسبس دمبل تبادل (Dumbbell Curl)',
    category: 'biceps',
    categoryArabic: 'البايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Curl.gif',
    description: 'يمنح مدى حركي ممتاز مع دوران المعصم (Supination) لإبراز قمة البايسبس.',
    tags: ['البايسبس', 'دمبل', 'عزل'],
    difficulty: 'مبتدئ',
    equipment: 'دمبلز فردية',
    targetMuscles: 'قمة البايسبس (Biceps Peak) والساعد',
    tips: [
      'لف المعصم للخارج في أعلى نقطة لتعظيم عصر العضلة.',
      'انزل بالدمبل للأسفل ببطء تام.'
    ]
  },
  {
    id: 'biceps-3',
    title: '18. بايسبس هامر (Hammer Curl)',
    category: 'biceps',
    categoryArabic: 'البايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Hammer-Curl.gif',
    description: 'يستهدف عضلة البراكيلس (Brachialis) لزيادة سمك الذراع وعضلات الساعد.',
    tags: ['البايسبس', 'هامر', 'سمك'],
    difficulty: 'مبتدئ',
    equipment: 'دمبلز مسكة شاكوش محايدة',
    targetMuscles: 'عضلة البراكيلس والساعد الخارجي',
    tips: [
      'حافظ على راحة اليدين متقابلتين طوال الحركة.',
      'ارفع الدمبل بثبات وتحكم.'
    ]
  },
  {
    id: 'biceps-4',
    title: '19. بايسبس كابل (Cable Curl)',
    category: 'biceps',
    categoryArabic: 'البايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/One-Arm-Cable-Curl.gif',
    description: 'يحافظ على التوتر والضغط العضلي المستمر في جميع مراحل الحركة.',
    tags: ['البايسبس', 'كابل', 'توتر مستمر'],
    difficulty: 'مبتدئ',
    equipment: 'جهاز كابل سفلي مع مقبض مستقيم أو حبل',
    targetMuscles: 'عضلة البايسبس بالكامل',
    tips: [
      'استفد من المقاومة المستمرة للكابل ولا تدع الوزن يسحبك للأسفل بسرعة.'
    ]
  },
  {
    id: 'biceps-5',
    title: '20. بايسبس سكوت (Preacher Curl)',
    category: 'biceps',
    categoryArabic: 'البايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Preacher-Curl.gif',
    description: 'يعزل عضلة البايسبس عزل تام ويمنع أي غش أو مساعدة من باقي الجسم.',
    tags: ['البايسبس', 'عزل', 'سكوت'],
    difficulty: 'متوسط',
    equipment: 'مقعد سكوت + بار EZ',
    targetMuscles: 'الرأس القصير وعزل البايسبس السفلي',
    tips: [
      'ثبت الإبط وأعلى الذراع بالكامل على الوسادة المائلة.',
      'لا تفرد الذراع 100% لتجنب إجهاد أوتار الكوع.'
    ]
  },

  // ================= 6. الترايسبس (Triceps) =================
  {
    id: 'triceps-1',
    title: '8. تراسبس دفع كابل لأسفل (Pushdown)',
    category: 'triceps',
    categoryArabic: 'الترايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Pushdown.gif',
    description: 'يفصل ويعرف الرأس الجانبي للتراسبس ويمنح الذراع عرضاً ملحوظاً من الجانب.',
    tags: ['الترايسبس', 'عزل', 'كابل'],
    difficulty: 'مبتدئ',
    equipment: 'جهاز كابل علوي + بار V أو حبل',
    targetMuscles: 'الرأس الجانبي والأوسط للترايسبس',
    tips: [
      'ثبت المرفقين تماماً بمحاذاة جانبي الصدر.',
      'افرد الذراعين للأسفل مع عصر الترايسبس لثانية كاملة.'
    ]
  },
  {
    id: 'triceps-2',
    title: '21. تراسبس جمجمة بالبار (Skull Crusher)',
    category: 'triceps',
    categoryArabic: 'الترايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Triceps-Extension.gif',
    description: 'التمرين الأقوى لتضخيم الحجم الكلي للتراسبس وبناء القوة المفصلية.',
    tags: ['الترايسبس', 'كتلة', 'بار'],
    difficulty: 'متقدم',
    equipment: 'بار EZ + بنش مستوي',
    targetMuscles: 'الرأس الطويل للترايسبس',
    tips: [
      'انزل بالبار باتجاه الجبهة أو خلف الرأس قليلاً.',
      'حافظ على المرفقين موجهين للأعلى دون تباعدهما للخارج.'
    ]
  },
  {
    id: 'triceps-3',
    title: '22. تراسبس خلف الرأس بالدمبل (Overhead Extension)',
    category: 'triceps',
    categoryArabic: 'الترايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/06/Dumbbell-Incline-Two-Arm-Extension.gif',
    description: 'يركز بشدة على استطالة الرأس الطويل المسؤول عن ثلثي حجم الذراع الخلفي.',
    tags: ['الترايسبس', 'طويل', 'دمبل'],
    difficulty: 'متوسط',
    equipment: 'دمبل واحد ثقيل بكلتا اليدين',
    targetMuscles: 'الرأس الطويل للترايسبس (Long Head)',
    tips: [
      'انزل بالدمبل خلف الرأس لأقصى استطالة ممكنة.',
      'ادفع للأعلى مع الحفاظ على استقرار الجذع.'
    ]
  },
  {
    id: 'triceps-4',
    title: '23. تراسبس متوازي على المقعد (Bench Dips)',
    category: 'triceps',
    categoryArabic: 'الترايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2022/04/parallel-bar-dip.gif',
    description: 'تمرين ممتاز يعتمد على وزن الجسم لضخ الدم بكثافة في عضلات الترايسبس.',
    tags: ['الترايسبس', 'وزن الجسم', 'بنش'],
    difficulty: 'مبتدئ',
    equipment: 'مقعدين أو مقعد واحد مستوي',
    targetMuscles: 'كامل عضلات الترايسبس',
    tips: [
      'اجعل ظهرك قريباً جداً من المقعد أثناء الهبوط.',
      'انزل حتى تصبح زاوية الكوع 90 درجة ثم ادفع للأعلى.'
    ]
  },
  {
    id: 'triceps-5',
    title: '24. تراسبس سحب حبل مفرد (Single Arm Pushdown)',
    category: 'triceps',
    categoryArabic: 'الترايسبس',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/04/Shoulder-Stretch-Behind-Back.gif',
    description: 'لتعريف وعزل تفاصيل عضلة الترايسبس وتصحيح التفاوت العضلي بين الذراعين.',
    tags: ['الترايسبس', 'عزل', 'مفرد'],
    difficulty: 'مبتدئ',
    equipment: 'كابل فردي بحبل أو مقبض D',
    targetMuscles: 'عزل الرأس الخارجي للترايسبس',
    tips: [
      'ركز على الضغط الكامل في نهاية المدى الحركي لكل يد بمفردها.'
    ]
  },

  // ================= 7. البطن والجذع (Abs & Core) =================
  {
    id: 'abs-1',
    title: '9. رفع الأرجل معلقاً (Hanging Leg Raise)',
    category: 'abs',
    categoryArabic: 'البطن',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/10/weighted-hanging-knee-raises.gif',
    description: 'الأفضل على الإطلاق لتطوير وشد أسفل البطن وتكثيف عمق عضلات الـ 6-Pack.',
    tags: ['البطن', 'سفلي', 'عقلة'],
    difficulty: 'متقدم',
    equipment: 'عقلة (Pull-up Bar)',
    targetMuscles: 'أسفل البطن (Lower Rectus Abdominis) والجذع',
    tips: [
      'ارفع الحوض مع الأرجل للأعلى وليس الساقين فقط.',
      'تجنب التأرجح واستخدم عضلات البطن لرفع الأرجل.'
    ]
  },
  {
    id: 'abs-2',
    title: '25. طحن البطن الأرضي (Crunch)',
    category: 'abs',
    categoryArabic: 'البطن',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2015/11/Crunch.gif',
    description: 'التمرين التقليدي الأساسي لعزل وبناء عضلات البطن العليا.',
    tags: ['البطن', 'علوي', 'أرضي'],
    difficulty: 'مبتدئ',
    equipment: 'سجادة أرضية (Mat)',
    targetMuscles: 'أعلى البطن (Upper Abs)',
    tips: [
      'لا تسحب رقبتك بيديك؛ اجعل يديك تلامسان الصدغين برفق.',
      'اطرد الهواء بالكامل (زفير) في قمة الحركة لعصر العضلة.'
    ]
  },
  {
    id: 'abs-3',
    title: '26. تمرين الثبات بلانك (Plank)',
    category: 'abs',
    categoryArabic: 'البطن',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/04/Weighted-Front-Plank.gif',
    description: 'يقوي عضلات الجذع والبطن العميقة ويحمي الظهر ويشد البطن من الداخل.',
    tags: ['البطن', 'ثبات', 'جذع'],
    difficulty: 'متوسط',
    equipment: 'وزن الجسم وسجادة',
    targetMuscles: 'عضلات الجذع العميقة (Transverse Abdominis)',
    tips: [
      'حافظ على خط مستقيم يمتد من الرأس حتى الكعبين دون إسقاط الحوض أو رفعه مفرطاً.',
      'شد عضلات البطن والمؤخرة بقوة طوال فترة الثبات.'
    ]
  },
  {
    id: 'abs-4',
    title: '27. تمرين الدراجة للبطن (Bicycle Crunch)',
    category: 'abs',
    categoryArabic: 'البطن',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dead-Bug.gif',
    description: 'يستهدف عضلات البطن الجانبية (الخواصر Obliques) ويحرق الدهون المحيطة.',
    tags: ['البطن', 'جانبي', 'حركي'],
    difficulty: 'متوسط',
    equipment: 'سجادة أرضية',
    targetMuscles: 'الخواصر (Obliques) وكامل عضلات البطن',
    tips: [
      'المس الكوع المعاكس للركبة المقابلة بالتناوب بحركة بطيئة ومحكومة.'
    ]
  },
  {
    id: 'abs-5',
    title: '28. تمرين رفع الجذع المتقدم (Dragon Flag / Machine)',
    category: 'abs',
    categoryArabic: 'البطن',
    gifUrl: 'https://fitnessprogramer.com/wp-content/uploads/2022/07/Leg-Raise-Dragon-Flag.gif',
    description: 'تمرين متقدم لبناء قوة واستقرار عضلات البطن الوسطى.',
    tags: ['البطن', 'جهاز', 'محترف'],
    difficulty: 'متقدم',
    equipment: 'بنش مستوي أو جهاز بطن',
    targetMuscles: 'كامل جدار البطن والعضلات المثبتة للجسم',
    tips: [
      'انزل ببطء شديد مع الحفاظ على استقامة الجسم كاملاً كلوح خشب.'
    ]
  }
];
