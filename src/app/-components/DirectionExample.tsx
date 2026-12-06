'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import * as s from './DirectionExample.css';

/** 예시가 화면에 들어올 때 재생하고, 다시 방문하면 처음부터 보여준다. */
export function DirectionExample({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const figure = ref.current;

    if (!figure || !('IntersectionObserver' in window)) return;

    // 작은 스크롤 흔들림으로 처음부터 재생되지 않도록 완전히 벗어날 때만 초기화한다.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) figure.dataset.playing = 'true';
        else if (!entry.isIntersecting) delete figure.dataset.playing;
      },
      { threshold: [0, 0.35] }
    );

    observer.observe(figure);

    return () => observer.disconnect();
  }, []);

  return (
    <figure
      className={s.example}
      ref={ref}>
      {children}
    </figure>
  );
}
