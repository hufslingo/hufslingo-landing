'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { reachedEnd } from '@/domains/demo/lib/playback';
import { createReplayScheduler } from '@/domains/demo/lib/replayScheduler';
import { loadAPI, type Player } from '@/lib/youtube/player';

/** 체험에서 쓰는 구절 재생과 반복만 관리한다. */
export function useYouTubePlayer(
  youtubeId: string,
  segment: { id: string; start: number; end: number },
  autoReplay: boolean
) {
  const container = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const bounds = useRef(segment);
  const repeat = useRef(autoReplay);
  const engaged = useRef(false);
  const manuallyPaused = useRef(false);
  const pendingSeek = useRef<{ target: number; at: number } | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState('');
  const [blocked, setBlocked] = useState(false);
  const [scheduler] = useState(() => createReplayScheduler(setWaiting));

  useEffect(() => {
    bounds.current = segment;
  }, [segment]);

  useEffect(() => {
    repeat.current = autoReplay;
  }, [autoReplay]);

  const seek = useCallback(
    (target: number, manual = true) => {
      scheduler.cancel();
      manuallyPaused.current = false;
      const current = player.current;

      if (!current || typeof current.seekTo !== 'function') return;
      pendingSeek.current = { target, at: Date.now() };
      current.seekTo(target, true);
      engaged.current = true;
      if (manual) setBlocked(false);
      current.playVideo();
    },
    [scheduler]
  );

  const scheduleReplay = useCallback(() => {
    const range = bounds.current;

    if (!repeat.current || manuallyPaused.current) return;

    scheduler.schedule(() => {
      // 예약 뒤 선택한 구절이 달라졌다면 이전 구절을 다시 재생하지 않는다.
      if (
        repeat.current &&
        bounds.current.id === range.id &&
        !manuallyPaused.current
      )
        seek(range.start, false);
    });
  }, [scheduler, seek]);

  useEffect(() => {
    let disposed = false;
    const element = container.current;

    loadAPI()
      .then((api) => {
        if (disposed || !element) return;
        const mount = document.createElement('div');

        element.appendChild(mount);

        player.current = new api.Player(mount, {
          videoId: youtubeId,
          width: '100%',
          height: '100%',
          playerVars: {
            playsinline: 1,
            controls: 1,
            rel: 0,
            cc_load_policy: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (!disposed) setReady(true);
            },
            onStateChange: (event: { data: number }) => {
              if (disposed) return;
              setPlaying(event.data === 1);

              if (event.data === 1) {
                scheduler.cancel();
                engaged.current = true;
                manuallyPaused.current = false;
                setBlocked(false);
              }

              if (event.data === 0) scheduleReplay();
            },
            onAutoplayBlocked: () => {
              if (!disposed) {
                scheduler.cancel();
                setBlocked(true);
              }
            },
            onError: () => {
              if (!disposed) {
                scheduler.cancel();

                setError(
                  '영상을 재생하지 못했습니다. 외부 재생 허용 여부와 네트워크 연결을 확인해 주세요.'
                );
              }
            },
          },
        });
      })
      .catch((cause: unknown) => {
        if (!disposed)
          setError(
            cause instanceof Error
              ? cause.message
              : 'YouTube에 연결하지 못했습니다.'
          );
      });

    const interval = setInterval(() => {
      const current = player.current;
      const range = bounds.current;

      if (!current || typeof current.getCurrentTime !== 'function') return;
      const time = current.getCurrentTime();
      const pending = pendingSeek.current;

      // 탐색 직후 이전 재생 시각이 돌아와 구절 종료를 오판하는 것을 막는다.
      if (pending) {
        if (Math.abs(time - pending.target) <= 0.75) pendingSeek.current = null;
        else if (Date.now() - pending.at < 4000) return;
        else {
          pendingSeek.current = null;
          scheduler.cancel();
          manuallyPaused.current = true;
          current.pauseVideo();
          setBlocked(true);

          return;
        }
      }

      if (current.getPlayerState() === 1 && reachedEnd(time, range.end)) {
        current.pauseVideo();
        scheduleReplay();
      }
    }, 50);

    return () => {
      // 화면을 떠난 뒤 도착한 SDK 응답은 플레이어를 생성하지 않는다.
      disposed = true;
      clearInterval(interval);
      scheduler.cancel();
      player.current?.destroy();
      player.current = null;
      element?.replaceChildren();
    };
  }, [youtubeId, scheduleReplay, scheduler]);

  useEffect(() => {
    if (!ready) return;
    scheduler.cancel();
    if (engaged.current) seek(segment.start);
    manuallyPaused.current = false;
    if (!engaged.current) scheduleReplay();

    return () => scheduler.cancel();
  }, [ready, segment, seek, scheduler, scheduleReplay]);

  useEffect(() => {
    scheduler.cancel();

    if (ready && autoReplay) {
      manuallyPaused.current = false;
      if (player.current?.getPlayerState() !== 1) scheduleReplay();
    }
  }, [ready, autoReplay, scheduleReplay, scheduler]);

  const replay = useCallback(() => seek(bounds.current.start), [seek]);

  const toggle = useCallback(() => {
    const current = player.current;
    const range = bounds.current;

    if (!current) return;

    if (current.getPlayerState() === 1 || scheduler.waiting) {
      manuallyPaused.current = true;
      scheduler.cancel();
      current.pauseVideo();
    } else if (
      current.getCurrentTime() < range.start ||
      current.getCurrentTime() >= range.end
    )
      seek(range.start);
    else {
      manuallyPaused.current = false;
      scheduler.cancel();
      engaged.current = true;
      setBlocked(false);
      current.playVideo();
    }
  }, [seek, scheduler]);

  const mount = useCallback((element: HTMLDivElement | null) => {
    container.current = element;
  }, []);

  return { mount, ready, playing, waiting, error, blocked, replay, toggle };
}
