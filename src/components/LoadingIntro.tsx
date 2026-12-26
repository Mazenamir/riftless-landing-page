import { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

interface LoadingIntroProps {
  onFinish: () => void;
}

const INTRO_DURATION_MS = 2400;
const EXIT_DURATION_MS = 520;

export function LoadingIntro({ onFinish }: LoadingIntroProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setProgress(100);
      const exitTimer = window.setTimeout(() => setIsExiting(true), 120);
      const doneTimer = window.setTimeout(onFinish, 320);
      return () => {
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
      };
    }

    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / INTRO_DURATION_MS);
      // Ease-out cubic so the counter accelerates early and lands cleanly at 100%
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setIsExiting(true);
          doneTimer = window.setTimeout(onFinish, EXIT_DURATION_MS);
        }, 220);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onFinish]);

  const handleSkip = () => {
    setProgress(100);
    setIsExiting(true);
    window.setTimeout(onFinish, 240);
  };

  return (
    <div
      className={`loading-intro${isExiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل موقع ريفتلس"
    >
      <div className="loading-intro-top">
        <span className="loading-intro-pill">
          <span className="loading-intro-dot" aria-hidden="true" />
          RIFTLESS AI // SYSTEM BOOT
        </span>

        <button type="button" className="loading-intro-skip" onClick={handleSkip}>
          تخطي
        </button>
      </div>

      <div className="loading-intro-center">
        <div className="loading-intro-wordmark" aria-hidden="true">
          Riftless<span>.</span>
        </div>
        <p className="loading-intro-sub">{BRAND_CONFIG.tagline} جاري تشغيل السيستم…</p>
      </div>

      <div className="loading-intro-bottom">
        <div className="loading-intro-meta">
          <span>AUTOMATION ENGINE</span>
          <span className="loading-intro-percent">{String(progress).padStart(2, '0')}%</span>
        </div>
        <div className="loading-intro-track" aria-hidden="true">
          <div className="loading-intro-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
