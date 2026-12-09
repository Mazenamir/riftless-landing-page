import { CheckCircle, GitBranch } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';

const ALIGNMENTS: Array<'start' | 'center' | 'end'> = ['start', 'center', 'end'];

export function ProcessSection() {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <GitBranch size={14} aria-hidden="true" />
            <span>EXECUTION_CIRCUIT // 03_STEPS</span>
          </span>
          <h2 className="section-title">
            من الزحمة للسيستم <span className="text-blue">في 3 خطوات</span>
          </h2>
          <p className="section-subtitle">
            منهجية واضحة بنبني بيها السيستم على مقاس شغلك خطوة بخطوة بدون تعقيد تقني.
          </p>
        </div>

        <div className="process-zig">
          {PROCESS_STEPS.map((step, index) => (
            <article
              key={step.number}
              className="process-step-card retro-card"
              data-align={ALIGNMENTS[index]}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                <span
                  className="mono"
                  style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: 700,
                    color: 'var(--color-tertiary)',
                  }}
                >
                  STEP_{step.number} // {step.code}
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                  }}
                >
                  #{step.number}
                </span>
              </div>

              <h3 style={{ margin: 0, fontSize: 'var(--text-h2)', fontWeight: 900 }}>
                {step.title}
              </h3>

              <p style={{ margin: 0, color: 'var(--color-silver)' }}>{step.description}</p>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginTop: '0.25rem',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text)',
                }}
              >
                <CheckCircle size={16} color="#00FFFF" aria-hidden="true" />
                <span>{step.deliverable}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
