import { useEffect } from 'react';

/**
 * Single 60fps scroll choreography engine:
 * 1. Updates `--scroll-progress` (0..1) for the top scroll progress bar.
 * 2. Drives subtle vertical parallax on `[data-parallax]` elements (hero art, gallery columns).
 */
export function useScrollEffects() {
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      doc.style.setProperty('--scroll-progress', progress.toFixed(4));

      const vh = window.innerHeight || 900;
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax || '0');
        const rect = el.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-70, Math.min(70, centerOffset * speed));
        el.style.setProperty('--py', `${shift.toFixed(1)}px`);
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}
