/** 종료 이벤트가 중복되어도 구절 반복은 한 번만 예약한다. */
export function createReplayScheduler(onWaiting: (waiting: boolean) => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return {
    get waiting() {
      return timer !== undefined;
    },
    schedule(replay: () => void) {
      if (timer !== undefined) return;
      onWaiting(true);

      timer = setTimeout(() => {
        timer = undefined;
        onWaiting(false);
        replay();
      }, 1000);
    },
    cancel() {
      if (timer === undefined) return;
      clearTimeout(timer);
      timer = undefined;
      onWaiting(false);
    },
  };
}
