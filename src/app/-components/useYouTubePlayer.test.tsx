import { act, useEffect } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadAPI } from '@/lib/youtube/player';
import { useYouTubePlayer } from './useYouTubePlayer';

vi.mock('@/lib/youtube/player', () => ({ loadAPI: vi.fn() }));

type Segment = { id: string; start: number; end: number };
type Events = {
  onReady(): void;
  onStateChange(event: { data: number }): void;
};
let events: Events;
let state: number;
let time: number;
let container: HTMLDivElement;
let root: Root;
let controls: ReturnType<typeof useYouTubePlayer>;
const first = { id: 'first', start: 10, end: 15 };
const next = { id: 'next', start: 20, end: 25 };

const player = {
  getCurrentTime: () => time,
  getPlayerState: () => state,
  seekTo: vi.fn((target: number) => {
    time = target;
  }),
  playVideo: vi.fn(() => {
    state = 1;
    events.onStateChange({ data: 1 });
  }),
  pauseVideo: vi.fn(() => {
    state = 2;
    events.onStateChange({ data: 2 });
  }),
  destroy: vi.fn(),
};

function Harness({ segment, repeat }: { segment: Segment; repeat: boolean }) {
  const value = useYouTubePlayer('local-test', segment, repeat);

  useEffect(() => {
    controls = value;
  });

  return (
    <div
      ref={(element) => {
        value.mount(element);
      }}
    />
  );
}

async function render(segment = first, repeat = true) {
  await act(async () => {
    root.render(
      <Harness
        segment={segment}
        repeat={repeat}
      />
    );
  });
}

function advance(milliseconds: number) {
  act(() => {
    vi.advanceTimersByTime(milliseconds);
  });
}

beforeEach(async () => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  state = -1;
  time = 0;

  vi.mocked(loadAPI).mockResolvedValue({
    Player: class {
      getCurrentTime = player.getCurrentTime;
      getPlayerState = player.getPlayerState;
      seekTo = player.seekTo;
      playVideo = player.playVideo;
      pauseVideo = player.pauseVideo;
      destroy = player.destroy;
      constructor(_element: HTMLElement, options: Record<string, unknown>) {
        events = options.events as Events;

        return player;
      }
    },
  });

  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  await render();

  act(() => {
    events.onReady();
  });
});

afterEach(() => {
  act(() => {
    root.unmount();
  });

  container.remove();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('체험 구절 재생', () => {
  it('종료 이벤트가 겹쳐도 1초 뒤 선택한 구절을 한 번만 반복한다', () => {
    advance(1000);
    expect(player.seekTo).toHaveBeenLastCalledWith(10, true);
    time = 15;
    advance(50);

    act(() => {
      events.onStateChange({ data: 0 });
    });

    expect(controls.waiting).toBe(true);
    const calls = player.seekTo.mock.calls.length;

    advance(999);
    expect(player.seekTo).toHaveBeenCalledTimes(calls);
    advance(1);
    expect(player.seekTo).toHaveBeenCalledTimes(calls + 1);
    expect(player.seekTo).toHaveBeenLastCalledWith(10, true);
  });

  it('수동 정지는 대기 중 반복을 취소하고 구절 이동은 새 구절을 재생한다', async () => {
    act(() => {
      controls.toggle();
    });

    advance(2000);
    expect(player.playVideo).not.toHaveBeenCalled();

    act(() => {
      controls.replay();
    });

    time = 15;
    advance(50);
    await render(next);
    expect(player.seekTo).toHaveBeenLastCalledWith(20, true);
    const calls = player.seekTo.mock.calls.length;

    advance(1500);
    expect(player.seekTo).toHaveBeenCalledTimes(calls);
  });

  it('반복 해제와 화면 이탈은 예약된 외부 재생을 취소한다', async () => {
    await render(first, false);
    advance(1500);
    expect(player.playVideo).not.toHaveBeenCalled();
    await render(first, true);

    act(() => {
      root.unmount();
    });

    advance(1500);
    expect(player.playVideo).not.toHaveBeenCalled();
    expect(player.destroy).toHaveBeenCalledOnce();
    root = createRoot(container);
  });
});
