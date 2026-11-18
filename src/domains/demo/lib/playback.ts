/** 구절 밖으로 재생이 넘어가지 않도록 종료 경계를 판정한다. */
export function reachedEnd(current: number, end: number) {
  return current >= end;
}
