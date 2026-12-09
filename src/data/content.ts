export interface PainSolutionRow {
  id: string;
  code: string;
  pain: string;
  solution: string;
  beforeDetail: string;
  afterDetail: string;
}

export interface CoreService {
  id: string;
  code: string;
  title: string;
  summary: string;
  highlights: string[];
  gridSpan: 'span-7' | 'span-5' | 'span-4' | 'span-8' | 'span-12';
  accent: 'blue' | 'cyan' | 'pink' | 'purple' | 'gold';
}

export interface ProcessStep {
  number: string;
  code: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ReelChapter {
  id: string;
  timeSeconds: number;
  timeLabel: string;
  title: string;
  caption: string;
  tone: 'pain' | 'freeze' | 'transform' | 'payoff';
}

export const HERO_PIPELINE_NODES = [
  { id: 'NODE_01', label: 'رسالة العميل', sub: 'WhatsApp / IG' },
  { id: 'NODE_02', label: 'رد فوري بالـ AI', sub: 'لهجة مصرية' },
  { id: 'NODE_03', label: 'تسجيل في الـ CRM', sub: 'ملف كامل آلي' },
  { id: 'NODE_04', label: 'الفاتورة تتبعت', sub: 'في ميعادها' },
  { id: 'NODE_05', label: 'متابعة تلقائية', sub: 'وتقارير جاهزة' },
];

export const PAIN_SOLUTION_ROWS: PainSolutionRow[] = [
  {
    id: 'PS_01',
    code: 'MSG_QUEUE',
    pain: 'رسايل وإشعارات بتتكدس والعميل مستني الرد',
    solution: 'ردود فورية بالذكاء الاصطناعي',
    beforeDetail: 'ترد على كل رسالة بإيدك نفس الإجابات طول اليوم وبالليل.',
    afterDetail: 'الرد بيطلع تلقائي بأسلوب شركتك ويفهم صوت وكتابة العميل.',
  },
  {
    id: 'PS_02',
    code: 'DATA_SCATTER',
    pain: 'بيانات العملاء مبعثرة بين شيتات وتطبيقات',
    solution: 'تسجيل تلقائي في الـ CRM',
    beforeDetail: 'تنقل البيانات يدوي من شيت لشيت ومن جروب واتساب لتاني.',
    afterDetail: 'كل عميل بيتسجل ويتصنف لوحده لحظة التواصل من غير نقل يدوي.',
  },
  {
    id: 'PS_03',
    code: 'INVOICE_DELAY',
    pain: 'فواتير بتتأخر أو بتتنسي',
    solution: 'إرسال الفواتير في ميعادها',
    beforeDetail: 'مراجعة الفواتير ومواعيد التحصيل بتاخد ساعات وممكن تسقط سهوًا.',
    afterDetail: 'الفاتورة بتتجهز وتتبعت للعميل أو تتفكّر بيها الإدارة أوتوماتيك.',
  },
  {
    id: 'PS_04',
    code: 'LOST_LEADS',
    pain: 'عملاء بيضيعوا بسبب نسيان المتابعة',
    solution: 'متابعة تلقائية في الميعاد',
    beforeDetail: 'تفتكر تتابع العميل المهتم بعد ما يكون اشترى من منافس… أو تنسى.',
    afterDetail: 'المتابعة بتتبعت في ميعادها المظبوط وبأسلوب شخصي غير مزعج.',
  },
  {
    id: 'PS_05',
    code: 'REPORT_NOISE',
    pain: 'وقت ضايع في تجميع الأرقام',
    solution: 'تقارير جاهزة قدامك',
    beforeDetail: 'تضيع نص يومك بتسأل الفريق على مبيعات وحالة الطلبات.',
    afterDetail: 'ملخص تنفيذي واضح بيوصلك كل صباح جاهز للقرار.',
  },
];

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'ai-support',
    code: 'SRV_01 // AI_CHAT',
    title: 'رد فوري على العملاء بالـ AI',
    summary:
      'مساعد ذكي مدرب على تفاصيل منتجاتك وخدماتك يرد على واتساب وإنستجرام ومسنجر باللهجة المصرية أو الفصحى على مدار الساعة.',
    highlights: ['فهم الرسائل الصوتية والنصية', 'تحويل الحالات المعقدة لموظف مختص فورًا'],
    gridSpan: 'span-7',
    accent: 'blue',
  },
  {
    id: 'crm-sync',
    code: 'SRV_02 // CRM_PIPE',
    title: 'تسجيل العملاء في الـ CRM',
    summary:
      'أي عميل يكلمك أو يسجل في إعلان بيتفتحله ملف كامل، يتحدد اهتمامه وميزانيته، ويتوزع على فريق المبيعات أوتوماتيك.',
    highlights: ['بدون نسخ ولصق بين الشيتات', 'متوافق مع HubSpot وOdoo وGoogle Sheets'],
    gridSpan: 'span-5',
    accent: 'cyan',
  },
  {
    id: 'auto-invoicing',
    code: 'SRV_03 // BILLING_OPS',
    title: 'إرسال الفواتير تلقائيًا',
    summary:
      'إصدار الفواتير وإرسالها للعميل فور تأكيد الطلب أو اشتراك الخدمة، مع تنبيهات ذكية لمواعيد التحصيل والموردين.',
    highlights: ['فواتير PDF جاهزة باسم شركتك', 'ربط مع بوابات الدفع وشركات الشحن'],
    gridSpan: 'span-4',
    accent: 'pink',
  },
  {
    id: 'smart-followup',
    code: 'SRV_04 // FOLLOW_UP',
    title: 'متابعة العملاء في الميعاد',
    summary:
      'تذكير المواعيد، متابعة السلات المتروكة، وإعادة تنشيط العملاء المهتمين برسائل مخصصة تحافظ على فرص البيع.',
    highlights: ['توقيت ذكي غير مزعج', 'تحديث حالة العميل تلقائيًا بعد الرد'],
    gridSpan: 'span-8',
    accent: 'purple',
  },
  {
    id: 'exec-reports',
    code: 'SRV_05 // INTEL_HUB',
    title: 'تقارير جاهزة وربط أدواتك الحالية',
    summary:
      'بنربط أنظمة شغلك ببعض (n8n / Make / WhatsApp API / POS / Sheets) عشان يوصلك تقرير صباحي واضح بالأرقام من غير ما تطلب من حد.',
    highlights: ['ملخص مبيعات يومي على واتساب', 'تنبيه فوري لأي عطل أو تأخير في التشغيل'],
    gridSpan: 'span-12',
    accent: 'gold',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    code: 'DISCOVERY // AUDIT',
    title: 'نفهم شغلك',
    description:
      'بنقعد معاك نرسم خط سير الشغل اليومي عندك ونعرف إيه اللي بياكل وقتك ووقت فريقك كل يوم.',
    deliverable: 'خريطة واضحة للنقاط اللي هتتأتمت والأدوات اللي هتتربط.',
  },
  {
    number: '02',
    code: 'ARCHITECTURE // BUILD',
    title: 'نبني السيستم',
    description:
      'بنبني نظام الأوتوميشن والذكاء الاصطناعي ونربطه بأدواتك اللي بتستخدمها فعلًا من غير ما نوقف شغلك.',
    deliverable: 'ربط WhatsApp API والـ CRM والفواتير مع اختبارات حقيقية.',
  },
  {
    number: '03',
    code: 'DEPLOY // OPTIMIZE',
    title: 'نشغّل ونتابع',
    description:
      'بنطلق السيستم في الشغل الفعلي، نراقب أداءه مع فريقك، ونظبط أي تفصيلة محتاجة تحسين.',
    deliverable: 'متابعة مستمرة وتعديلات سريعة مع نمو حجم شغلك.',
  },
];

export const REEL_CHAPTERS: ReelChapter[] = [
  {
    id: 'hook',
    timeSeconds: 0,
    timeLabel: '00:00',
    title: 'الهوك: زحمة الإشعارات',
    caption: 'شركتك شغالة ليك… ولا إنت اللي شغال عندها؟',
    tone: 'pain',
  },
  {
    id: 'pain',
    timeSeconds: 5,
    timeLabel: '00:05',
    title: 'المشكلة: عاصفة الشغل اليومي',
    caption: 'رسايل… فواتير… متابعة عملاء… كل يوم!',
    tone: 'freeze',
  },
  {
    id: 'transform',
    timeSeconds: 10,
    timeLabel: '00:10',
    title: 'التحويل: فوضى بتتحول لسيستم',
    caption: 'خلّي السيستم يشتغل بدالك',
    tone: 'transform',
  },
  {
    id: 'payoff',
    timeSeconds: 15,
    timeLabel: '00:15',
    title: 'النتيجة: صباح مرتاح',
    caption: 'وإنت ركّز إنك تكبّر شغلك',
    tone: 'payoff',
  },
];
