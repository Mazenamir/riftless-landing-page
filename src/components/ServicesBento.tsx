import { BarChart3, BellRing, Bot, Database, FileSpreadsheet, Layers } from 'lucide-react';
import { CORE_SERVICES, type CoreService } from '../data/content';

function getServiceIcon(id: CoreService['id']) {
  switch (id) {
    case 'ai-support':
      return <Bot size={20} aria-hidden="true" />;
    case 'crm-sync':
      return <Database size={20} aria-hidden="true" />;
    case 'auto-invoicing':
      return <FileSpreadsheet size={20} aria-hidden="true" />;
    case 'smart-followup':
      return <BellRing size={20} aria-hidden="true" />;
    default:
      return <BarChart3 size={20} aria-hidden="true" />;
  }
}

export function ServicesBento() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>CORE_SYSTEMS // MODULAR_AUTOMATION</span>
          </span>
          <h2 className="section-title">
            سيستم واحد <span className="text-blue">يشيل عنك التكرار</span>
          </h2>
          <p className="section-subtitle">
            مكونات أوتوميشن عملية بتتركب على أدوات شغلك الحالية بدون تغيير نظام فريقك بالكامل.
          </p>
        </div>

        <div className="bento-12">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className={`retro-card bento-card ${service.gridSpan}`}
              data-accent={service.accent}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div className="bento-top">
                  <div className="bento-icon-box">{getServiceIcon(service.id)}</div>
                  <span className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-silver)' }}>
                    {service.code}
                  </span>
                </div>

                <h3 style={{ margin: 0, fontSize: 'var(--text-h2)', fontWeight: 900 }}>
                  {service.title}
                </h3>

                <p style={{ margin: 0, color: 'var(--color-silver)' }}>{service.summary}</p>
              </div>

              <ul className="bento-list">
                {service.highlights.map((item) => (
                  <li key={item} className="bento-chip">
                    <span className="text-cyan" aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
