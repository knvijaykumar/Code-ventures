import { useEffect, useRef, useState } from 'react';

const INTRO_STORAGE_KEY = 'cv_rocket_intro_seen';
const MAX_INTRO_DURATION_MS = 3800;
const FADE_OUT_MS = 650;

export function RocketIntro() {
  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [fadingOut, setFadingOut] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const dismissedRef = useRef(false);

  const dismissIntro = (immediate = false) => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;

    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    if (immediate) {
      setShouldRender(false);
      return;
    }

    setFadingOut(true);
    window.setTimeout(() => {
      setShouldRender(false);
    }, FADE_OUT_MS);
  };

  useEffect(() => {
    if (!shouldRender) return;

    const maxTimer = window.setTimeout(() => {
      dismissIntro(false);
    }, MAX_INTRO_DURATION_MS);

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If mobile/desktop browser blocks autoplay, skip immediately
          dismissIntro(true);
        });
      }
    }

    return () => {
      window.clearTimeout(maxTimer);
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] bg-[#04091b] flex items-center justify-center overflow-hidden transition-opacity duration-[650ms] ease-out ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full h-full flex items-center justify-center animate-rocket-launch-up">
        <video
          ref={videoRef}
          src="/rocket-intro.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={() => dismissIntro(false)}
          onError={() => dismissIntro(true)}
          className="w-full h-full max-w-[100vw] max-h-[100dvh] object-contain select-none"
        />
      </div>

      <button
        type="button"
        onClick={() => dismissIntro(false)}
        className="absolute bottom-5 right-5 px-3.5 py-1.5 rounded-full border border-cyan-400/40 bg-[#050d26]/80 backdrop-blur-md font-mono text-[11px] tracking-[0.18em] uppercase text-cyan-200 hover:border-cyan-300 hover:text-white transition-colors"
      >
        Skip
      </button>
    </div>
  );
}

