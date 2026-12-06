import { style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

/** 공개 화면도 학습 공간과 같은 공통 배경과 본문 폭을 따른다. */
export const root = style({
  vars: {
    [vars.color.ink]: '#000000',
    [vars.color.body]: '#000000',
    [vars.color.muted]: '#000000',
    [vars.color.line]: '#000000',
    [vars.color.onAccent]: '#000000',
    [vars.color.focus]: '#000000',
    [vars.color.accentHover]: vars.color.accent,
  },
  color: vars.color.ink,
  minHeight: '100dvh',
  background: vars.color.background,
});

/** 일반 페이지에서는 스크롤 중에도 주 메뉴를 표시한다. */
export const header = style({
  position: 'sticky',
  selectors: {
    [`${root}:has([data-campus-sequence][data-motion]) &`]: {
      position: 'relative',
    },
  },
  top: 0,
  zIndex: 10,
  background: vars.color.surface,
});

/** 좁은 화면에서는 주 메뉴의 링크 간격을 줄인다. */
export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: 'clamp(8px, 2vw, 28px)',
  paddingInline: 'clamp(8px, 4vw, 76px)',
  height: 'clamp(59px, 6vw, 70px)',
});

/** 문자형 홈 링크에 서비스 이름의 위계를 준다. */
export const brand = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space.xs,
  fontSize: 'clamp(18px, 2.5vw, 26px)',
  fontWeight: vars.fontWeight.heavy,
  letterSpacing: '-.06em',
  whiteSpace: 'nowrap',
  color: vars.color.ink,
  textDecoration: 'none',
});
