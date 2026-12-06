import { style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

/** 현재 페이지와 포인터 또는 키보드로 가리킨 메뉴를 같은 밑줄로 표시한다. */
export const navLink = style({
  fontSize: 'clamp(12px, 1.5vw, 14px)',
  color: vars.color.body,
  textDecoration: 'none',
  fontWeight: 600,
  selectors: {
    '&:is(:hover, :focus-visible, [aria-current="page"])': {
      textDecoration: 'underline',
      textUnderlineOffset: 7,
      textDecorationColor: vars.color.accentHover,
    },
  },
});
