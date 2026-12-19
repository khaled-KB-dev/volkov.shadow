export interface CoachProfile {
  name: string;
  brandName: string;
  tagline: string;
  handle: string;
  instagramUrl: string;
  avatarUrl: string;
  bio: string;
  highlights: {
    index: string;
    title: string;
    desc: string;
  }[];
  motivationalQuotes: string[];
}

export const COACH_DATA: CoachProfile = {
  name: 'فولكوف شادو',
  brandName: 'VOLKOV.SHADOW',
  tagline: 'تدريب القوة وبناء الأجسام الطبيعي',
  handle: '@volkov.shadow',
  instagramUrl: 'https://www.instagram.com/volkov.shadow/',
  avatarUrl: '/coach.jpg',
  bio: 'مدرب ورياضي طبيعي متخصص في بناء القوة والكتلة العضلية وفق أسس فسيولوجية واضحة: تدرج مدروس في الأحمال، تغذية دقيقة، واستمرارية يومية قابلة للقياس.',
  highlights: [
    {
      index: '01',
      title: 'منهجية قائمة على القياس',
      desc: 'كل برنامج يعتمد على حساب دقيق للاحتياج اليومي من السعرات والبروتين، وتتبع أسبوعي للأوزان والتكرارات.'
    },
    {
      index: '02',
      title: 'التدرج في الأحمال',
      desc: 'النمو العضلي نتيجة مباشرة للتقدم المنتظم في الأداء داخل الصالة، وليس للتغيير العشوائي في التمارين.'
    },
    {
      index: '03',
      title: 'بناء أجسام طبيعي ومستدام',
      desc: 'خطط مصممة للالتزام طويل المدى، مع مراعاة الاستشفاء العضلي وجودة النوم وحماية المفاصل.'
    }
  ],
  motivationalQuotes: [
    'الالتزام المنتظم يتفوق على الحماس المؤقت',
    'ما يُقاس بدقة يمكن تطويره باستمرار',
    'التدرج في الأحمال هو أساس التطور العضلي',
    'النتائج تُبنى في الصالة والمطبخ وساعات النوم',
    'الانضباط اليومي يصنع الفارق على المدى الطويل'
  ]
};
