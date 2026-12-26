import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const NAV_LINKS = [
  { href: '#story', label: 'عن ريفتلس' },
  { href: '#playground', label: 'جرّبه' },
  { href: '#projects', label: 'المشاريع' },
  { href: '#reel', label: 'الريل' },
  { href: '#contact', label: 'تواصل' },
] as const;

export function Navbar() {
  const [tone, setTone] = useState<'light' | 'dark'>('light');
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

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

  // Measure whether the inline navigation row fits; switch to native popover when narrow
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const list = listRef.current;
    if (!header || !inner || !list) return;

    let lastWidth = inner.clientWidth;

    const syncLayout = (forceMeasure = false) => {
      const currentWidth = inner.clientWidth;
      const isWideNow = header.classList.contains('is-wide');
      if (!forceMeasure && !isWideNow && currentWidth <= lastWidth) {
        lastWidth = currentWidth;
        return;
      }
      lastWidth = currentWidth;

      const wasOpen = list.matches(':popover-open');
      header.classList.add('is-measuring', 'is-wide');
      list.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        header.classList.add('is-wide');
        list.removeAttribute('popover');
      } else {
        header.classList.remove('is-wide');
        list.setAttribute('popover', 'auto');
        if (wasOpen && typeof list.showPopover === 'function') {
          try {
            list.showPopover();
          } catch {
            // Ignore if already open or not yet in top layer
          }
        }
      }

      window.requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    syncLayout(true);

    const ro = new ResizeObserver(() => syncLayout(false));
    ro.observe(inner);
    ro.observe(list);

    return () => ro.disconnect();
  }, []);

  const handleLinkClick = () => {
    const list = listRef.current;
    if (list && list.matches(':popover-open') && typeof list.hidePopover === 'function') {
      list.hidePopover();
    }
  };

  return (
    <header ref={headerRef} className="corner-nav" data-tone={tone}>
      <nav ref={innerRef} className="corner-nav-inner" aria-label="التنقل الرئيسي">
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

        <button
          type="button"
          className="corner-nav-toggle"
          aria-controls="site-menu"
          {...({ popovertarget: 'site-menu', popovertargetaction: 'toggle' } as Record<string, string>)}
        >
          <Menu size={20} aria-hidden="true" />
          <span>القائمة</span>
        </button>

        <ul
          ref={listRef}
          id="site-menu"
          className="corner-nav-list"
          {...({ popover: 'auto' } as Record<string, string>)}
        >
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="clau-link-bare"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
