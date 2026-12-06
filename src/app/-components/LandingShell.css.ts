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
