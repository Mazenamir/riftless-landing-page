import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Zap } from 'lucide-react';
import { PAIN_SOLUTION_ROWS } from '../data/content';

export function BeforeAfterSection() {
  const [mode, setMode] = useState<'before' | 'after'>('after');

  return (
    <section id="before-after" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Zap size={14} aria-hidden="true" />
            <span>WORKFLOW_COMPARISON // BEFORE_VS_AFTER</span>
          </span>
          <h2 className="section-title">
            نفس الشغل… <span className="text-cyan">بس يوم تاني خالص</span>
          </h2>
          <p className="section-subtitle">
            بدّل بين الوضع اليدوي المعتاد وبين يوم شغلك لما سيستم Riftless يستلم التكرار.
          </p>
        </div>

        <div className="mode-switch-bar" role="group" aria-label="تبديل عرض المقارنة">
          <button
            type="button"
            className="mode-switch-btn"
            data-mode="before"
            aria-pressed={mode === 'before'}
            onClick={() => setMode('before')}
          >
            <AlertTriangle size={16} aria-hidden="true" />
            <span>من غير أوتوميشن</span>
          </button>

          <button
            type="button"
            className="mode-switch-btn"
            data-mode="after"
            aria-pressed={mode === 'after'}
            onClick={() => setMode('after')}
          >
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>مع سيستم Riftless</span>
          </button>
        </div>

        <div className="grid-5-7">
          <div className="comparison-summary-panel" data-mode={mode}>
            <span className="mono" style={{ fontSize: 'var(--text-xs)', color: mode === 'before' ? 'var(--color-secondary)' : 'var(--color-tertiary)' }}>
              {mode === 'before' ? 'STATUS // MANUAL_OVERLOAD' : 'STATUS // AUTONOMOUS_FLOW'}
            </span>

            <h3 style={{ margin: 0, fontSize: 'var(--text-h2)', fontWeight: 900 }}>
              {mode === 'before'
                ? 'إنت اللي بتحرك كل تفصيلة بإيدك'
                : 'السيستم بيرد ويسجّل ويتابع لوحده'}
            </h3>

            <p style={{ margin: 0, color: 'var(--color-silver)' }}>
              {mode === 'before'
                ? 'أغلب يوم صاحب الشركة بيضيع في الرد على نفس الأسئلة، نقل بيانات العملاء بين الشيتات، وملاحقة الفواتير والمتابعات.'
                : 'كل رسالة عميل بتتحول لمسار واضح: رد فوري بالذكاء الاصطناعي، تسجيل في الـ CRM، فاتورة في ميعادها، وتقرير جاهز قدامك.'}
            </p>

            <div
              style={{
                padding: '0.85rem 1rem',
                borderRadius: 'var(--radius-base)',
                background: 'var(--color-bg-deep)',
                border: 'var(--border-subtle)',
              }}
            >
              <span className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gold)' }}>
                {mode === 'before' ? 'BOTTLENECK_DETECTED: 05_TASKS' : 'SYSTEM_ACTIVE: 05_PIPELINES'}
              </span>
            </div>
          </div>

          <div className="comparison-rows">
            {PAIN_SOLUTION_ROWS.map((row) => (
              <article key={row.id} className="comparison-row" data-mode={mode}>
                <div style={{ flexShrink: 0, marginTop: '0.2rem' }}>
                  {mode === 'before' ? (
                    <AlertTriangle size={20} color="#FF006E" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 size={20} color="#00FFFF" aria-hidden="true" />
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                    <span className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-silver)' }}>
                      {row.code}
                    </span>
                    <strong style={{ fontSize: '1.05rem', color: mode === 'before' ? '#FF9CC2' : 'var(--color-text)' }}>
                      {mode === 'before' ? row.pain : row.solution}
                    </strong>
                  </div>
                  <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-silver)' }}>
                    {mode === 'before' ? row.beforeDetail : row.afterDetail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
