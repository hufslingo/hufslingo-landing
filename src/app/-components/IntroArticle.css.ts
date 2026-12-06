import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

/** 각 소개 페이지의 표제와 내용을 같은 기준선에 맞춘다. */
export const article = style({
  maxWidth: 1060,
  marginInline: 'auto',
  padding: 'clamp(40px, 8vw, 110px) 20px',
  minHeight: '70svh',
  wordBreak: 'keep-all',
});

globalStyle(`${article} h1`, {
  fontSize: 'clamp(42px, 8vw, 90px)',
  letterSpacing: '-.06em',
  lineHeight: 1.1,
  marginBottom: vars.space.xl,
});

globalStyle(`${article} section`, {
  display: 'grid',
  gridTemplateColumns: 'minmax(140px,1fr) minmax(0,2fr)',
  gap: vars.space.lg,
  borderTop: `1px solid ${vars.color.line}`,
  paddingBlock: vars.space.xl,
  '@media': {
    '(max-width:650px)': { gridTemplateColumns: '1fr', gap: vars.space.sm },
  },
});

globalStyle(`${article} section p`, { maxWidth: '58ch', lineHeight: 1.85 });
globalStyle(`${article} ul`, { margin: 0, padding: 0, listStyle: 'none' });
globalStyle(`${article} li + li`, { marginTop: vars.space.sm });
