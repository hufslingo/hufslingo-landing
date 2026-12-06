import { style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

/** 현재 소개 페이지에만 밑줄을 남겨 메뉴에서 위치를 확인할 수 있다. */
export const navLink = style({
  padding: '8px 12px',
  color: vars.color.body,
  textDecoration: 'none',
  fontWeight: 600,
  selectors: {
    '&[aria-current="page"]': {
      textDecoration: 'underline',
      textUnderlineOffset: 7,
      textDecorationColor: vars.color.accentHover,
    },
  },
});
