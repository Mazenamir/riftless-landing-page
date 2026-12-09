import { useEffect } from 'react';

/**
 * Observes elements with `[data-reveal]` (including dynamically filtered elements)
 * and marks them `[data-visible="true"]` on viewport entry for Clau. 0.75s reveals.
 */
export function useScrollReveal() {
  useEffect(() => {
    const observeAll = (observer: IntersectionObserver) => {
      document
        .querySelectorAll<HTMLElement>('[data-reveal]:not([data-visible="true"])')
        .forEach((el) => observer.observe(el));
    };

    if (typeof IntersectionObserver === 'undefined') {
      document
        .querySelectorAll<HTMLElement>('[data-reveal]')
        .forEach((el) => el.setAttribute('data-visible', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observeAll(observer);

    const mutationObserver = new MutationObserver(() => observeAll(observer));
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);
}
