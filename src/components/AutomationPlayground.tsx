import { useEffect, useRef, useState } from 'react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';

interface PlaygroundScenario {
  id: string;
  label: string;
  sector: string;
  sampleMessage: string;
  aiReply: string;
  crmAction: string;
  invoiceAction: string;
}

const SCENARIOS: PlaygroundScenario[] = [
  {
    id: 'clinic',
    label: 'حجز عيادة',
    sector: 'عيادات نبض التخصصية',
    sampleMessage: 'السلام عليكم، عايز أحجز كشف باطنة بكرة بالليل عند دكتور كريم.',
    aiReply:
      'أهلاً بيك في عيادات نبض. دكتور كريم متاح بكرة الساعة 8:00 م أو 9:15 م، تحب أثبتلك أنهي ميعاد؟',
    crmAction: 'تم فتح ملف المريض في Clinic CRM + حجز موعد #NB-412 على Google Calendar.',
    invoiceAction: 'جدولة رسالة تذكير تلقائية قبل الكشف بـ 24 ساعة مع موقع العيادة.',
  },
  {
    id: 'ecommerce',
    label: 'فين الأوردر؟',
    sector: 'فولت ستور للإلكترونيات',
    sampleMessage: 'لو سمحت فين الأوردر رقم #V-9124 وعايز الفاتورة بتاعته؟',
    aiReply:
      'أهلاً يا فندم، أوردرك #V-9124 خرج مع المندوب في مدينة نصر وهيكون عندك النهاردة بين 4 و6 مساءً. بعتلك الفاتورة PDF هنا.',
    crmAction: 'استعلام فوري من API شركة الشحن + تحديث حالة الطلب في لوحة المتجر.',
    invoiceAction: 'إرسال الفاتورة الإلكترونية + رابط تتبع الشحنة EG-77412 على واتساب.',
  },
  {
    id: 'realestate',
    label: 'عميل عقارات',
    sector: 'أركان للتطوير العقاري',
    sampleMessage: 'مساء الخير، شفت إعلان شقق التجمع الخامس، الأسعار بتبدأ من كام؟',
    aiReply:
      'أهلاً بيك في أركان! الوحدات المتاحة حاليًا تبدأ من 5.8 مليون بتقسيط حتى 8 سنين. هل بتدور على سكن ولا استثمار عشان أبعتلك أنسب بروشور؟',
    crmAction: 'تسجيل العميل في HubSpot CRM وتصنيفه Hot Lead وتوزيعه على مستشار المبيعات.',
    invoiceAction: 'جدولة متابعة تلقائية بعد 3 ساعات لو العميل ماردش.',
  },
];

function buildCustomSimulation(message: string): PlaygroundScenario {
  const clean = message.trim();
  if (/سعر|كام|بك|تكلف|باقة/.test(clean)) {
    return {
      id: 'custom',
      label: 'رسالتك المخصصة',
      sector: 'سيستم شركتك الذكي',
      sampleMessage: clean,
      aiReply:
        'أهلاً بيك! بعتلك تفاصيل الباقات والأسعار المناسبة لطلبك، ولو تحب نحددلك مكالمة 10 دقايق النهاردة قولي أنسب وقت ليك.',
      crmAction: 'تسجيل استفسار السعر تلقائيًا في الـ CRM ووسمه «عميل مهتم بالشراء».',
      invoiceAction: 'تجهيز عرض سعر PDF وجدولة متابعة تلقائية في الميعاد.',
    };
  }
  if (/حجز|موعد|كشف|معاد/.test(clean)) {
    return {
      id: 'custom',
      label: 'رسالتك المخصصة',
      sector: 'سيستم شركتك الذكي',
      sampleMessage: clean,
      aiReply:
        'أهلاً بيك! راجعت الجدول المتاح وعندنا مواعيد فاضية بكرة الساعة 6 م و8 م، اختار اللي يناسبك وأثبتهولك فورًا.',
      crmAction: 'حجز الموعد في الـ Calendar وتسجيل بيانات العميل بدون تدخل يدوي.',
      invoiceAction: 'تفعيل تذكير تلقائي للعميل قبل الموعد بـ 24 ساعة.',
    };
  }
  return {
    id: 'custom',
    label: 'رسالتك المخصصة',
    sector: 'سيستم شركتك الذكي',
    sampleMessage: clean,
    aiReply:
      'أهلاً بيك! استلمت رسالتك وفهمت طلبك بالكامل. سجّلت بياناتك عندنا وهتابع معاك كل خطوة لحظة بلحظة من غير انتظار.',
    crmAction: 'تحليل نية العميل بالـ AI وتسجيل تذكرة منظمة في الـ CRM فورًا.',
    invoiceAction: 'إرسال ملخص فوري لصاحب الشغل + جدولة المتابعة التلقائية.',
  };
}

export function AutomationPlayground() {
  const [selected, setSelected] = useState<PlaygroundScenario>(SCENARIOS[0]);
  const [customInput, setCustomInput] = useState('');
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(3);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const runScenario = (scenario: PlaygroundScenario) => {
    clearTimers();
    setSelected(scenario);
    setStage(1);
    timersRef.current.push(window.setTimeout(() => setStage(2), 550));
    timersRef.current.push(window.setTimeout(() => setStage(3), 1150));
  };

  const handleCustomRun = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim().length < 3) return;
    runScenario(buildCustomSimulation(customInput));
  };

  return (
    <section id="playground" className="band-night playground-band" data-nav-tone="dark">
      <div className="clau-container">
        <h2 className="chapter-sculpture" data-reveal="heading">
          جرّبه
          <br />
          بنفسك.
        </h2>

        <div className="playground-grid">
          {/* Controls Column */}
          <div data-reveal style={{ display: 'flex', flexDirection: 'column', gap: '2rem', ['--reveal-delay' as string]: 0 }}>
            <p className="lead-voice">
              اختار سيناريو جاهز أو اكتب أي رسالة عميل بالمصري — وشوف سيستم{' '}
              <strong>Riftless</strong> بيرد ويسجّل الـ CRM والفاتورة في أقل من ثانيتين.
            </p>

            <div className="playground-presets" role="group" aria-label="سيناريوهات جاهزة للتجربة">
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  className="playground-preset-link"
                  aria-pressed={selected.id === sc.id}
                  onClick={() => runScenario(sc)}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleCustomRun}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <label htmlFor="playground-msg" className="clau-field-label">
                أو اكتب رسالة عميل من شغلك:
              </label>
              <input
                id="playground-msg"
                type="text"
                className="clau-input"
                placeholder="مثال: بكام الاشتراك الشهري ومحتاج أحجز بكرة؟"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
              />
              <div>
                <button type="submit" className="clau-link lead-voice">
                  شغّل السيستم على رسالتك ↗
                </button>
              </div>
            </form>
          </div>

          {/* Live Execution Stream Column */}
          <div className="playground-stream" data-reveal style={{ ['--reveal-delay' as string]: 1 }} aria-live="polite">
            <div className="playground-step" data-active={stage >= 1}>
              <div className="playground-step-meta">
                <span>01 // RECEIVE_MESSAGE</span>
                <span>{selected.sector}</span>
              </div>
              <p className="lead-voice">«{selected.sampleMessage}»</p>
            </div>

            <div className="playground-step" data-active={stage >= 2} data-tone="green">
              <div className="playground-step-meta">
                <span>02 // AI_INSTANT_REPLY</span>
                <span>{stage >= 2 ? '1.1s' : 'جاري التحليل...'}</span>
              </div>
              <p className="lead-voice">
                {stage >= 2 ? selected.aiReply : 'الذكاء الاصطناعي بيقرأ الرسالة وبيجهز الرد...'}
              </p>
            </div>

            <div className="playground-step" data-active={stage >= 3} data-tone="lavender">
              <div className="playground-step-meta">
                <span>03 // CRM_&_AUTOMATION</span>
                <span>{stage >= 3 ? 'DONE' : 'قيد التسجيل...'}</span>
              </div>
              {stage >= 3 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <p className="body-voice">{selected.crmAction}</p>
                  <p className="body-voice" style={{ opacity: 0.82 }}>
                    {selected.invoiceAction}
                  </p>
                </div>
              ) : (
                <p className="body-voice" style={{ opacity: 0.7 }}>
                  جاري التسجيل في الـ CRM وجدولة المتابعة...
                </p>
              )}
            </div>

            <div style={{ paddingTop: '0.5rem' }}>
              <a
                href={buildWhatsAppUrl(
                  `أهلاً Riftless، ${BRAND_CONFIG.triggerWord} — جربت الـ Playground وعايز سيستم شبيه لشركتي.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="clau-link"
              >
                ابني سيستم زي ده لشركتي ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
