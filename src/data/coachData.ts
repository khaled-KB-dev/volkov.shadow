export interface CoachProfile {
  name: string;
  brandName: string;
  tagline: string;
  handle: string;
  instagramUrl: string;
  avatarUrl: string;
  bio: string;
  highlights: {
    icon: string;
    title: string;
    desc: string;
  }[];
  motivationalQuotes: string[];
}

export const COACH_DATA: CoachProfile = {
  name: 'فولكوف شادو | Volkov Shadow',
  brandName: 'فولكوف شادو • VOLKOV.SHADOW',
  tagline: 'منطقة الأبطال وتجاوز الحدود القصوى',
  handle: '@volkov.shadow',
  instagramUrl: 'https://www.instagram.com/volkov.shadow/',
  avatarUrl: '/coach.jpg',
  bio: 'Athlet Natural 💪 | أطور نفسي في كل مجال لأصل إلى أفضل نسخة ممكنة من ذاتي. هدفي مساعدة كل شاب ومتابع على بناء جسد حديدي بعلم وانضباط وبأبسط الطرق الممكنة.',
  highlights: [
    {
      icon: '⚡',
      title: 'قوة وإرادة حديدية',
      desc: 'لا مكان للضعف؛ برامج مصممة لرفع كفاءتك البدنية والقوة العضلية لأقصى درجة ممكنة.'
    },
    {
      icon: '🩸',
      title: 'طريق الانضباط والعظمة',
      desc: 'تحمل العناء اليومي والتدرج بالأوزان لتصنع أرقاماً قياسية يعجز عنها الكثيرون.'
    },
    {
      icon: '🎯',
      title: 'نتائج علمية ومتابعة',
      desc: 'انضباط صارم، سعرات محسوبة، وهندسة تغذية دقيقة وهدف واحد وهو الانتصار وتحقيق جسد أحلامك.'
    }
  ],
  motivationalQuotes: [
    'منطقة الأبطال وتجاوز الحدود القصوى',
    'طريق القوة، العرق، وتجاوز الألم',
    'اصنع جسداً لا يُقهر مع فولكوف تيم',
    'الانضباط هو الجسر بين أهدافك وإنجازاتك الواقعية',
    'لا تنتظر الدافع.. ابدأ وسيلحق بك الدافع لاحقاً'
  ]
};
