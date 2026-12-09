export type ProjectSector = 'all' | 'clinics' | 'ecommerce' | 'real_estate' | 'hospitality';

export interface WorkflowNode {
  id: string;
  stage: string;
  title: string;
  detail: string;
}

export interface SimulationStep {
  actor: 'client' | 'ai' | 'crm' | 'owner';
  label: string;
  message: string;
  timestamp: string;
}

export interface RealProjectCase {
  id: string;
  code: string;
  sector: Exclude<ProjectSector, 'all'>;
  sectorLabel: string;
  clientName: string;
  location: string;
  headline: string;
  image: string;
  imageAlt: string;
  problem: string;
  solution: string;
  outcomeSummary: string;
  tools: string[];
  nodes: WorkflowNode[];
  simulation: SimulationStep[];
}

export const SECTOR_FILTERS: Array<{ id: ProjectSector; code: string; label: string }> = [
  { id: 'all', code: 'ALL', label: 'كل المشاريع' },
  { id: 'clinics', code: 'MED_CRM', label: 'العيادات الطبية' },
  { id: 'ecommerce', code: 'ECOM_OPS', label: 'المتاجر الإلكترونية' },
  { id: 'real_estate', code: 'PROP_AI', label: 'العقارات' },
  { id: 'hospitality', code: 'F&B_POS', label: 'المطاعم والكافيهات' },
];

export const REAL_PROJECTS: RealProjectCase[] = [
  {
    id: 'nabd-clinics',
    code: 'SYS_01 // CLINICS',
    sector: 'clinics',
    sectorLabel: 'قطاع طبي — عيادات',
    clientName: 'عيادات نبض التخصصية',
    location: 'المعادي، القاهرة',
    headline: 'حجز مواعيد تلقائي باللهجة المصرية وربط مباشر بجدول الأطباء',
    image: '/assets/case-nabd-clinics.jpg',
    imageAlt: 'مخطط أوتوميشن حجز مواعيد عيادات نبض التخصصية',
    problem:
      'تكدس رسائل الاستفسار والحجز على واتساب وإنستجرام بعد مواعيد العمل، مع ضياع حجوزات بسبب تأخر الرد ونسيان تذكير المرضى.',
    solution:
      'بوت ذكاء اصطناعي يفهم التخصص والفرع المطلوب، يعرض المواعيد المتاحة لحظيًا من جدول العيادة، يسجل المريض في الـ CRM، ويبعت تذكير تلقائي قبل الكشف بيوم.',
    outcomeSummary: 'الحجوزات بتتأكد ليل ونهار من غير انتظار موظف الاستقبال، وملف كل مريض بيتسجل جاهز.',
    tools: ['WhatsApp Cloud API', 'n8n', 'OpenAI GPT', 'Google Calendar', 'Clinic CRM'],
    nodes: [
      {
        id: 'N1',
        stage: 'TRIGGER',
        title: 'رسالة المريض على واتساب',
        detail: 'استقبال الاستفسار الصوتي أو النصي باللهجة المصرية.',
      },
      {
        id: 'N2',
        stage: 'AI_ROUTER',
        title: 'فهم التخصص وفحص المواعيد',
        detail: 'مراجعة جدول الطبيب المتاح واقتراح أقرب موعد فاضي.',
      },
      {
        id: 'N3',
        stage: 'CRM_SYNC',
        title: 'تسجيل الموعد وملف المريض',
        detail: 'حفظ الاسم والرقم والتخصص تلقائيًا في سيستم العيادة.',
      },
      {
        id: 'N4',
        stage: 'FOLLOW_UP',
        title: 'تذكير تلقائي قبل الكشف',
        detail: 'إرسال رسالة تأكيد وموقع العيادة قبل الموعد بـ 24 ساعة.',
      },
    ],
    simulation: [
      {
        actor: 'client',
        label: 'المريض (واتساب)',
        message: 'السلام عليكم، عايز أحجز كشف باطنة بكرة بالليل عند دكتور كريم.',
        timestamp: '22:14',
      },
      {
        actor: 'ai',
        label: 'مساعد نبض الذكي',
        message: 'أهلاً بيك في عيادات نبض. دكتور كريم متاح بكرة الساعة 8:00 م أو 9:15 م، تحب أثبتلك أنهي ميعاد؟',
        timestamp: '22:14',
      },
      {
        actor: 'client',
        label: 'المريض (واتساب)',
        message: 'الساعة 8 مناسب، اسمي أحمد محمود.',
        timestamp: '22:15',
      },
      {
        actor: 'crm',
        label: 'سيستم العيادة & Calendar',
        message: '[تم] حجز موعد #NB-408 للأستاذ أحمد محمود — باطنة — 8:00 م + جدولة تذكير تلقائي.',
        timestamp: '22:15',
      },
    ],
  },
  {
    id: 'volt-ecommerce',
    code: 'SYS_02 // ECOMMERCE',
    sector: 'ecommerce',
    sectorLabel: 'تجارة إلكترونية',
    clientName: 'فولت ستور للإلكترونيات',
    location: 'القاهرة والرياض',
    headline: 'تأكيد الأوردرات وإصدار الفاتورة وتتبع الشحنة بدون تدخل يدوي',
    image: '/assets/case-volt-ecommerce.jpg',
    imageAlt: 'منظومة أوتوميشن الطلبات والفواتير لمتجر فولت ستور',
    problem:
      'نقل بيانات الطلبات يدويًا من رسائل الصفحات لشيتات الشحن، تأخر إصدار الفواتير، وتكرار سؤال العملاء: «فين الأوردر؟».',
    solution:
      'ربط المتجر الإلكتروني مع الواتساب وشركة الشحن؛ تأكيد الأوردر تلقائيًا، إصدار الفاتورة وبوليصة الشحن فورًا، والرد اللحظي على العميل بحالة الشحنة.',
    outcomeSummary: 'كل طلب بيتأكد وتطلع فاتورته وبوليصة شحنه في نفس اللحظة، والعميل بيعرف مكان شحنته فورًا.',
    tools: ['Shopify / WooCommerce', 'n8n', 'WhatsApp API', 'PDF Invoice Engine', 'Shipping Webhook'],
    nodes: [
      {
        id: 'E1',
        stage: 'ORDER_HOOK',
        title: 'استلام طلب جديد من المتجر',
        detail: 'قراءة الأصناف والعنوان وطريقة الدفع لحظيًا.',
      },
      {
        id: 'E2',
        stage: 'WA_CONFIRM',
        title: 'تأكيد العنوان وإصدار الفاتورة',
        detail: 'إرسال فاتورة PDF للعميل وتأكيد الأوردر بضغطة واحدة.',
      },
      {
        id: 'E3',
        stage: 'COURIER_API',
        title: 'توليد بوليصة الشحن آليًا',
        detail: 'تسجيل الشحنة لدى شركة التوصيل واستلام رقم التتبع.',
      },
      {
        id: 'E4',
        stage: 'LIVE_TRACK',
        title: 'رد فوري على سؤال «فين الأوردر؟»',
        detail: 'إبلاغ العميل بمكان المندوب وموعد التسليم المتوقع تلقائيًا.',
      },
    ],
    simulation: [
      {
        actor: 'client',
        label: 'العميل (واتساب)',
        message: 'لو سمحت فين الأوردر رقم #V-9124؟',
        timestamp: '14:02',
      },
      {
        actor: 'crm',
        label: 'ربط شركة الشحن',
        message: '[استعلام فوري] الشحنة خرجت مع المندوب — منطقة مدينة نصر — رقم التتبع EG-77412.',
        timestamp: '14:02',
      },
      {
        actor: 'ai',
        label: 'سيستم فولت ستور',
        message: 'أهلاً يا فندم، أوردرك #V-9124 خرج للتوصيل مع المندوب وهيكون عندك النهاردة بين 4 و6 مساءً. الفاتورة مرفقة هنا.',
        timestamp: '14:02',
      },
    ],
  },
  {
    id: 'arkan-realestate',
    code: 'SYS_03 // REAL_ESTATE',
    sector: 'real_estate',
    sectorLabel: 'التطوير العقاري',
    clientName: 'أركان للتطوير والتسويق العقاري',
    location: 'التجمع الخامس ودبي',
    headline: 'تأهيل عملاء الإعلانات الممولة وتوزيعهم على السيلز في ثوانٍ',
    image: '/assets/case-arkan-realestate.jpg',
    imageAlt: 'سيستم تأهيل عملاء العقارات وربط الـ CRM لشركة أركان',
    problem:
      'العملاء اللي بيسجلوا في إعلانات Meta بيبردوا لأن السيلز بيكلمهم تاني يوم، وبياناتهم بتتبعثر بين شيتات الإكسيل والواتساب.',
    solution:
      'رسالة واتساب ذكية بتوصل للعميل فور تسجيله، تسأله عن الميزانية والمنطقة والغرض، تسجل ملفه الكامل في الـ CRM وتعينه لمندوب المبيعات المناسب مع تذكير بالمتابعة.',
    outcomeSummary: 'مندوب المبيعات بيكلم عميل مؤهل ومتسجلة بياناته وميزانيته كاملة من أول مكالمة.',
    tools: ['Meta Lead Ads', 'AI Qualifier Agent', 'HubSpot / Odoo CRM', 'WhatsApp API', 'Slack / Team Alerts'],
    nodes: [
      {
        id: 'R1',
        stage: 'LEAD_IN',
        title: 'تسجيل عميل من إعلان Meta',
        detail: 'سحب بيانات الفورم تلقائيًا بدون تصدير شيتات.',
      },
      {
        id: 'R2',
        stage: 'QUALIFY_AI',
        title: 'حوار تأهيل ذكي على واتساب',
        detail: 'معرفة الميزانية، المنطقة، وسكن ولا استثمار + إرسال البروشور.',
      },
      {
        id: 'R3',
        stage: 'CRM_ASSIGN',
        title: 'تسجيل وتوزيع في الـ CRM',
        detail: 'تصنيف العميل وتوجيهه لمستشار المبيعات المختص بالمشروع.',
      },
      {
        id: 'R4',
        stage: 'SLA_TIMER',
        title: 'متابعة تلقائية لو المندوب اتأخر',
        detail: 'تنبيه فوري للمدير أو رسالة متابعة للعميل لضمان عدم ضياعه.',
      },
    ],
    simulation: [
      {
        actor: 'crm',
        label: 'Meta Lead Form',
        message: '[عميل جديد] سارة طارق سجّلت اهتمام بمشروع التجمع الخامس.',
        timestamp: '19:40',
      },
      {
        actor: 'ai',
        label: 'مستشار أركان الآلي',
        message: 'أهلاً أستاذة سارة، شكرًا لتسجيلك في أركان. هل بتدوري على وحدة سكنية ولا استثمارية، وفي حدود ميزانية كام تقريبًا عشان أبعتلك أنسب اختيار؟',
        timestamp: '19:40',
      },
      {
        actor: 'client',
        label: 'العميلة (واتساب)',
        message: 'سكن، شقة 3 غرف تقسيط في حدود 7 مليون.',
        timestamp: '19:42',
      },
      {
        actor: 'owner',
        label: 'توزيع الـ CRM',
        message: '[Hot Lead] تم تسجيل الملف في HubSpot وتعيينه للمستشار طارق + إرسال البروشور للعميلة.',
        timestamp: '19:42',
      },
    ],
  },
  {
    id: 'roaster-hospitality',
    code: 'SYS_04 // HOSPITALITY',
    sector: 'hospitality',
    sectorLabel: 'مطاعم وكافيهات — فروع متعددة',
    clientName: 'مجموعة كافيهات ومطاعم روستر',
    location: 'الإسكندرية (4 فروع)',
    headline: 'تجميع مبيعات الفروع وجدولة فواتير الموردين في تقرير صباحي واحد',
    image: '/assets/case-roaster-hospitality.jpg',
    imageAlt: 'لوحة تحكم تقارير الفروع وفواتير الموردين لمجموعة روستر',
    problem:
      'صاحب الشغل بيقضي ساعتين كل يوم يجمع تقارير المبيعات من جروبات الواتساب، ويتابع مواعيد فواتير الموردين المتأخرة يدويًا.',
    solution:
      'ربط نقاط البيع (POS) بسحابة مركزية، مراجعة فواتير الموردين ومواعيد استحقاقها آليًا، وإرسال ملخص مالي واضح كل يوم الساعة 8 صباحًا على واتساب الإدارة.',
    outcomeSummary: 'الأرقام جاهزة قدام الإدارة كل صباح بدون سؤال الفروع ولا مطاردة الشيتات.',
    tools: ['POS Webhook', 'n8n', 'Google Sheets / Postgres', 'Invoice Scheduler', 'Owner WhatsApp Digest'],
    nodes: [
      {
        id: 'H1',
        stage: 'POS_SYNC',
        title: 'سحب إغلاق الشيفت من الـ 4 فروع',
        detail: 'قراءة الكاش والفيزا والمرتجعات تلقائيًا عند الإغلاق.',
      },
      {
        id: 'H2',
        stage: 'AP_AUDIT',
        title: 'مطابقة فواتير الموردين',
        detail: 'تسجيل الفواتير المستلمة والتنبيه قبل ميعاد السداد.',
      },
      {
        id: 'H3',
        stage: 'INV_ALERT',
        title: 'تنبيه نواقص المخزون الحرجة',
        detail: 'إشعار فوري لمدير المشتريات عند انخفاض صنف أساسي.',
      },
      {
        id: 'H4',
        stage: 'DIGEST_8AM',
        title: 'التقرير الصباحي لصاحب الشغل',
        detail: 'ملخص تنفيذي يومي جاهز على الواتساب الساعة 8:00 ص.',
      },
    ],
    simulation: [
      {
        actor: 'crm',
        label: 'تجميع الفروع الليلي',
        message: '[إغلاق اليوم] تم سحب مبيعات فروع سموحة، جليم، كفر عبده، ومحطة الرمل بنجاح.',
        timestamp: '02:30',
      },
      {
        actor: 'owner',
        label: 'التقرير الصباحي (واتساب الإدارة)',
        message: 'صباح الخير يا فندم — ملخص أمس: كل الفروع مقفلة بدون عجز كاش، أعلى فرع في المبيعات: جليم، وعندنا فاتورتين موردين مستحقين بكرة تم تجهيزهم للمراجعة.',
        timestamp: '08:00',
      },
    ],
  },
];
