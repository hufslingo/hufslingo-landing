'use client';

import Lenis from 'lenis';
import { useEffect } from 'react';

/** 홈에서 마우스 휠 입력에만 짧은 감속을 적용한다. */
export function LandingSmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia(
      '(any-pointer: fine) and (prefers-reduced-motion: no-preference)'
    );

    let scroll: Lenis | undefined;

    function syncMotion() {
      scroll?.destroy();

      scroll = motion.matches
        ? new Lenis({
            autoRaf: true,
            lerp: 0.18,
            syncTouch: false,
            stopInertiaOnNavigate: true,
          })
        : undefined;
    }

    syncMotion();
    motion.addEventListener('change', syncMotion);

    return () => {
      motion.removeEventListener('change', syncMotion);
      scroll?.destroy();
    };
  }, []);

  return null;
}
