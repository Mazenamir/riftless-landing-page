import { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

export function Navbar() {
  const [tone, setTone] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-tone]'));
    if (!sections.length) return;

    const updateTone = () => {
      const probeY = 48;
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const next = sec.dataset.navTone === 'dark' ? 'dark' : 'light';
          setTone(next);
          return;
        }
      }
    };

    updateTone();
    window.addEventListener('scroll', updateTone, { passive: true });
    window.addEventListener('resize', updateTone, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTone);
      window.removeEventListener('resize', updateTone);
    };
  }, []);

  return (
    <header className="corner-nav" data-tone={tone}>
      <nav className="corner-nav-inner" aria-label="التنقل الرئيسي">
        <div className="corner-nav-cluster">
          <a
            href="#top"
            className="brand-logo-badge"
            aria-label={`${BRAND_CONFIG.companyNameEn} الرئيسية`}
          >
            <img
              src="/assets/logo.png"
              alt="شعار شركة Riftless"
              width={1024}
              height={341}
            />
          </a>

          <a href="#story" className="clau-link-bare">
            عن ريفتلس
          </a>
          <a href="#playground" className="clau-link-bare">
            جرّبه
          </a>
          <a href="#reel" className="clau-link-bare">
            الريل
          </a>
          <a href="#contact" className="clau-link-bare">
            تواصل
          </a>
        </div>

        <div className="corner-nav-solo">
          <a href="#projects" className="clau-link-bare">
            المشاريع
          </a>
        </div>
      </nav>
    </header>
  );
}
