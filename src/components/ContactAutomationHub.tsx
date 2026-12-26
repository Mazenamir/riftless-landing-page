import { useEffect, useId, useRef, useState } from 'react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';

interface ContactAutomationHubProps {
  onNotify: (message: string) => void;
}

function TickerSmiley() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 60 60"
      fill="none"
      stroke="#1a1a1a"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <circle cx="30" cy="30" r="24" />
      <line x1="19" y1="22" x2="25" y2="28" />
      <line x1="25" y1="22" x2="19" y2="28" />
      <line x1="35" y1="22" x2="41" y2="28" />
      <line x1="41" y1="22" x2="35" y2="28" />
      <path d="M 18 35 Q 30 46 42 35" />
    </svg>
  );
}

export function ContactAutomationHub({ onNotify }: ContactAutomationHubProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const announceTimerRef = useRef<number | undefined>(undefined);

  const nameId = useId();
  const nameHintId = useId();
  const nameErrId = useId();

  const phoneId = useId();
  const phoneHintId = useId();
  const phoneErrId = useId();

  const sectorId = useId();
  const taskId = useId();
  const taskHintId = useId();
  const taskErrId = useId();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sector, setSector] = useState('عيادات ومراكز طبية');
  const [task, setTask] = useState('');
  const [marqueePaused, setMarqueePaused] = useState(false);

  // Sync aria-invalid & aria-describedby with :user-invalid / fallback per Modern Web Guidance
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announcedField: Element | null = null;
    const supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    const dirtyMap = new WeakMap<Element, { interacted: boolean; blurred: boolean }>();

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
      const errorEl = el.dataset.error ? document.getElementById(el.dataset.error) : null;
      const announcer = announcerRef.current;
      if (!errorEl || !announcer) return;

      const labelText = el.labels?.[0]?.textContent?.trim() ?? '';
      window.clearTimeout(announceTimerRef.current);
      announcer.textContent = '';
      announcedField = el;
      announceTimerRef.current = window.setTimeout(() => {
        announcer.textContent = `${labelText ? `${labelText}: ` : ''}${errorEl.textContent?.trim() ?? ''}`;
      }, 450);
    };

    const syncAria = (el: EventTarget | null, shouldAnnounce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement)) {
        return;
      }

      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el && announcerRef.current) {
          window.clearTimeout(announceTimerRef.current);
          announcerRef.current.textContent = '';
        }
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

    const handleBlur = (e: FocusEvent) => {
      const target = e.target;
      if (!supportsUserInvalid && (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) {
        const state = dirtyMap.get(target) || { interacted: false, blurred: false };
        state.blurred = true;
        dirtyMap.set(target, state);
        if (state.interacted) {
          const valid = target.validity.valid;
          target.classList.toggle('user-invalid-fallback', !valid);
          target.classList.toggle('user-valid-fallback', valid);
        }
      }
      syncAria(target, true);
    };

    const handleInput = (e: Event) => {
      const target = e.target;
      if (!supportsUserInvalid && (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) {
        const state = dirtyMap.get(target) || { interacted: false, blurred: false };
        state.interacted = true;
        dirtyMap.set(target, state);
        if (state.blurred) {
          const valid = target.validity.valid;
          target.classList.toggle('user-invalid-fallback', !valid);
          target.classList.toggle('user-valid-fallback', valid);
        }
      }
      if (target instanceof Element && target.hasAttribute('aria-invalid')) {
        syncAria(target);
      }
    };

    const handleInvalid = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        if (!supportsUserInvalid) {
          dirtyMap.set(target, { interacted: true, blurred: true });
          target.classList.add('user-invalid-fallback');
          target.classList.remove('user-valid-fallback');
        }
        announced.add(target);
        syncAria(target);
      }
    };

    form.addEventListener('blur', handleBlur, true);
    form.addEventListener('input', handleInput);
    form.addEventListener('invalid', handleInvalid, true);

    return () => {
      window.clearTimeout(announceTimerRef.current);
      form.removeEventListener('blur', handleBlur, true);
      form.removeEventListener('input', handleInput);
      form.removeEventListener('invalid', handleInvalid, true);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    const customMsg = `أهلاً Riftless، ${BRAND_CONFIG.triggerWord}
الاسم: ${name.trim()}
الواتساب: ${phone.trim()}
القطاع: ${sector}
المهمة المتكررة: ${task.trim()}`;

    window.open(buildWhatsAppUrl(customMsg), '_blank', 'noopener,noreferrer');
    onNotify('تم تجهيز رسالتك وفتح محادثة الواتساب بكلمة «أوتوميشن».');
  };

  return (
    <footer id="contact" className="contact-close-band" data-nav-tone="dark">
      <div className="clau-container">
        <h2 className="chapter-sculpture" data-reveal="heading">
          ابعت
          <br />
          أوتوميشن.
        </h2>

        <div className="contact-close-grid">
          <form
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

            <p className="lead-voice">
              إيه أكتر حاجة بتكررها كل يوم؟ احكيلنا عليها، ونقولك تتأتمت إزاي.
            </p>

            <div className="clau-field-group">
              <label htmlFor={nameId} className="clau-field-label">
                الاسم أو اسم الشركة
              </label>
              <span id={nameHintId} className="clau-field-hint">
                مثال: أحمد محمود — عيادات نبض
              </span>
              <input
                id={nameId}
                name="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                className="clau-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-describedby={nameHintId}
                data-error={nameErrId}
              />
              <div id={nameErrId} className="clau-error-msg">
                من فضلك اكتب اسمك أو اسم الشركة (حرفين على الأقل).
              </div>
            </div>

            <div className="clau-field-group">
              <label htmlFor={phoneId} className="clau-field-label">
                رقم الواتساب للتواصل
              </label>
              <span id={phoneHintId} className="clau-field-hint">
                مثال: 010xxxxxxxx أو +9665xxxxxxxx
              </span>
              <input
                id={phoneId}
                name="phone"
                type="tel"
                required
                pattern="^\+?[0-9\s\-]{8,16}$"
                autoComplete="tel"
                className="clau-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-describedby={phoneHintId}
                data-error={phoneErrId}
              />
              <div id={phoneErrId} className="clau-error-msg">
                اكتب رقم واتساب صحيح (من 8 إلى 16 رقم).
              </div>
            </div>

            <div className="clau-field-group">
              <label htmlFor={sectorId} className="clau-field-label">
                قطاع الشغل
              </label>
              <select
                id={sectorId}
                name="sector"
                className="clau-input"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
              >
                <option value="عيادات ومراكز طبية">عيادات ومراكز طبية</option>
                <option value="متاجر إلكترونية وإيكوميرس">متاجر إلكترونية وإيكوميرس</option>
                <option value="عقارات وتطوير عقاري">عقارات وتطوير عقاري</option>
                <option value="مطاعم وكافيهات وضيافة">مطاعم وكافيهات وضيافة</option>
                <option value="شركة خدمات أو قطاع آخر">شركة خدمات أو قطاع آخر</option>
              </select>
            </div>

            <div className="clau-field-group">
              <label htmlFor={taskId} className="clau-field-label">
                أكتر مهمة متكررة عايزها تشتغل لوحدها
              </label>
              <span id={taskHintId} className="clau-field-hint">
                10 حروف على الأقل — مثل: الرد على رسايل الحجز وتسجيلها.
              </span>
              <textarea
                id={taskId}
                name="task"
                required
                minLength={10}
                rows={2}
                className="clau-input"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                aria-describedby={taskHintId}
                data-error={taskErrId}
              />
              <div id={taskErrId} className="clau-error-msg">
                اكتب وصف مختصر للمهمة المتكررة (10 حروف على الأقل).
              </div>
            </div>

            <div>
              <button type="submit" className="clau-link lead-voice">
                ابعت التفاصيل بكلمة «{BRAND_CONFIG.triggerWord}» ↗
              </button>
            </div>
          </form>

          <div className="contact-meta-footer">
            <div className="brand-logo-badge" style={{ width: 'fit-content' }}>
              <img
                src="/assets/logo.png"
                alt="شعار شركة Riftless"
                width={1024}
                height={341}
                loading="lazy"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0.6rem' }}>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clau-link"
                >
                  واتساب مباشر — ابعت كلمة «{BRAND_CONFIG.triggerWord}» ↗
                </a>
                <span dir="ltr" style={{ opacity: 0.85, fontVariantNumeric: 'tabular-nums' }}>
                  {BRAND_CONFIG.whatsappDisplay}
                </span>
              </div>
              <a href={`mailto:${BRAND_CONFIG.email}`} className="clau-link">
                {BRAND_CONFIG.email} ↗
              </a>
              <a href="#projects" className="clau-link">
                المشاريع الحقيقية ↗
              </a>
              <a href="#reel" className="clau-link">
                فيديو الريل ↗
              </a>
            </div>

            <p className="lead-voice" style={{ marginTop: '2rem' }}>
              © 2026 {BRAND_CONFIG.companyNameEn} — {BRAND_CONFIG.serviceRegion}
            </p>

            <div>
              <button
                type="button"
                className="clau-link"
                style={{ opacity: 0.72 }}
                onClick={() => setMarqueePaused((prev) => !prev)}
              >
                {marqueePaused ? 'تشغيل الشريط المتحرك' : 'إيقاف الشريط المتحرك'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Signal-Green Marquee Ticker Strip Along Bottom Edge */}
      <div
        className="marquee-strip"
        data-paused={marqueePaused ? 'true' : 'false'}
        aria-label="دعوة للتواصل مع ريفتلس"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
              <span className="marquee-text">
                ابعتلنا كلمة «أوتوميشن» وخلّي السيستم يشتغل بدالك
              </span>
              <TickerSmiley />
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="ticker-pill"
                tabIndex={dup === 1 ? -1 : 0}
              >
                Get in touch
              </a>
              <span className="marquee-text">
                مش بنبيع أدوات — بنبيع وقتك اللي راجع
              </span>
              <TickerSmiley />
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="ticker-pill"
                tabIndex={dup === 1 ? -1 : 0}
              >
                تواصل معنا
              </a>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
