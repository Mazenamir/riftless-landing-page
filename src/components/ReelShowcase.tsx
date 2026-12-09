import { useEffect, useRef, useState } from 'react';
import { REEL_CHAPTERS } from '../data/content';

export function ReelShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(REEL_CHAPTERS[0].id);

  // Auto-play muted when section scrolls into view (reliable across all browsers)
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    video.muted = true;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              /* User can click video to start if browser policy blocks autoplay */
            });
          } else if (!video.paused) {
            video.pause();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
      } catch {
        video.muted = true;
        setIsMuted(true);
        await video.play().catch(() => {});
      }
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  const handleVideoSurfaceClick = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void togglePlay();
    } else if (video.muted) {
      video.muted = false;
      setIsMuted(false);
    } else {
      video.pause();
    }
  };

  const jumpToChapter = async (chapterId: string, timeSeconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = timeSeconds;
    setActiveChapter(chapterId);
    try {
      await video.play();
    } catch {
      video.muted = true;
      setIsMuted(true);
      await video.play().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    if (video.duration > 0) {
      setProgress((t / video.duration) * 100);
    }
    for (let i = REEL_CHAPTERS.length - 1; i >= 0; i -= 1) {
      if (t >= REEL_CHAPTERS[i].timeSeconds) {
        setActiveChapter(REEL_CHAPTERS[i].id);
        break;
      }
    }
  };

  return (
    <section ref={sectionRef} id="reel" className="band-cobalt" data-nav-tone="dark">
      <div className="clau-container">
        <h2 className="chapter-sculpture" data-reveal="heading">
          23 ثانية.
        </h2>

        <div className="reel-band-grid">
          <div data-reveal style={{ ['--reveal-delay' as string]: 0 }}>
            <div
              className="reel-video-unframed"
              data-cursor={isPlaying ? (isMuted ? 'شغّل الصوت' : 'إيقاف') : 'تشغيل'}
              onClick={handleVideoSurfaceClick}
            >
              <video
                ref={videoRef}
                src="/assets/final_reel_vo.mp4"
                poster="/assets/reel-poster.jpg"
                muted
                loop
                playsInline
                controls
                preload="auto"
                onWaiting={() => setIsBuffering(true)}
                onCanPlay={() => setIsBuffering(false)}
                onPlaying={() => {
                  setIsBuffering(false);
                  setIsPlaying(true);
                }}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={handleTimeUpdate}
                onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
              />

              {isBuffering && (
                <div className="reel-status-badge" aria-live="polite">
                  جاري تحميل الفيديو...
                </div>
              )}
            </div>

            <div className="reel-progress-bar" aria-hidden="true">
              <div className="reel-progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="reel-text-controls">
              <button type="button" className="clau-link" onClick={togglePlay}>
                {isPlaying ? 'إيقاف مؤقت' : 'تشغيل الريل'}
              </button>
              <button type="button" className="clau-link" onClick={toggleMute}>
                {isMuted ? 'شغّل الصوت' : 'كتم الصوت'}
              </button>
              <button
                type="button"
                className="clau-link"
                onClick={() => jumpToChapter(REEL_CHAPTERS[0].id, 0)}
              >
                إعادة من البداية
              </button>
            </div>
          </div>

          <div data-reveal style={{ display: 'flex', flexDirection: 'column', gap: '2rem', ['--reveal-delay' as string]: 1 }}>
            <p className="lead-voice">
              الريل بيشتغل تلقائيًا أول ما توصل هنا — اضغط على الفيديو لتشغيل الصوت أو اختار أي مشهد
              تحت للانتقال فورًا.
            </p>

            <div className="reel-chapters-list">
              {REEL_CHAPTERS.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  className="reel-chapter-row"
                  aria-current={activeChapter === chapter.id}
                  onClick={() => jumpToChapter(chapter.id, chapter.timeSeconds)}
                >
                  <span style={{ fontSize: '20px', opacity: 0.78 }}>{chapter.timeLabel}</span>
                  <span className="lead-voice">{chapter.title}</span>
                  <span style={{ fontSize: '20px', opacity: 0.85 }}>«{chapter.caption}»</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
