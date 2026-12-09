import { useId, useRef } from 'react';

export function SmileySticker() {
  const ringId = useId();
  const linkRef = useRef<HTMLAnchorElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = linkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    el.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
    el.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
  };

  const handleLeave = () => {
    const el = linkRef.current;
    if (!el) return;
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
  };

  return (
    <a
      ref={linkRef}
      href="#contact"
      className="fixed-sticker"
      data-cursor="تواصل ↗"
      aria-label="تواصل مع ريفتلس — ابعتلنا كلمة أوتوميشن"
      title="ابعتلنا كلمة أوتوميشن"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <svg
        className="sticker-svg"
        viewBox="0 0 150 150"
        direction="ltr"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <path
            id={ringId}
            d="M 75, 75 m -56, 0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
          />
        </defs>

        <g className="sticker-ring-spin">
          <text
            fill="#1a1a1a"
            fontSize="11"
            fontFamily="Inter, Arial, sans-serif"
            fontWeight="700"
            letterSpacing="2.2"
            direction="ltr"
            unicodeBidi="bidi-override"
          >
            <textPath href={`#${ringId}`} startOffset="0%">
              RIFTLESS AI · AUTOMATION · GET IN TOUCH ·
            </textPath>
          </text>
        </g>

        {/* 60px black line-drawn smiley with x-eyes */}
        <g stroke="#1a1a1a" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="75" cy="75" r="28" />
          <line x1="62" y1="66" x2="68" y2="72" />
          <line x1="68" y1="66" x2="62" y2="72" />
          <line x1="82" y1="66" x2="88" y2="72" />
          <line x1="88" y1="66" x2="82" y2="72" />
          <path d="M 61 81 Q 75 94 89 81" />
        </g>
      </svg>
    </a>
  );
}
