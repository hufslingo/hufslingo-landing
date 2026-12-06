import { style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

/** 심벌의 강조색을 브랜드 원색 그대로 확인한다. */
export const swatch = style({
  display: 'block',
  height: 54,
  width: 148,
  background: vars.color.accent,
  marginBottom: vars.space.sm,
});
