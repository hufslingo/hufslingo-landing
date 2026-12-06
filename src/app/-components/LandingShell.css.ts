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

/** 하단 안내는 콘텐츠 폭과 같은 기준선에 둔다. */
export const footer = style({
  width: 'min(calc(100% - clamp(40px, 8vw, 112px)), 1080px)',
  marginInline: 'auto',
  paddingBlock: vars.space.lg,
  borderTop: '1px solid ' + vars.color.line,
});

/** 페이지를 스크롤해도 서비스 진입 링크가 보인다. */
export const header = style({
  position: 'sticky',
  top: 0,
  zIndex: 10,
  background: vars.color.surface,
});

/** 좁은 화면에서도 네 링크를 같은 순서로 읽도록 간격을 줄인다. */
export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: 'clamp(8px, 2vw, 28px)',
  paddingInline: 'clamp(8px, 4vw, 76px)',
  height: 'clamp(59px, 6vw, 70px)',
});

/** 문자형 홈 링크에 서비스 이름의 위계를 준다. */
export const brand = style({
  fontSize: 'clamp(18px, 2.5vw, 26px)',
  fontWeight: vars.fontWeight.heavy,
  letterSpacing: '-.06em',
  whiteSpace: 'nowrap',
  color: vars.color.ink,
  textDecoration: 'none',
});

/** 서비스 진입 링크를 메뉴의 오른쪽 끝에 둔다. */
export const cta = style({
  marginLeft: 'auto',
  vars: { [vars.color.lineStrong]: vars.color.inputBorder },
  '@media': {
    '(max-width:600px)': {
      fontSize: vars.fontSize.caption,
      paddingInline: vars.space.compact,
    },
  },
});
