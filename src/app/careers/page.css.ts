import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

/** 소개 문단과 공고 목록의 왼쪽 기준선을 맞춘다. */
export const page = style({
  maxWidth: 1100,
  marginInline: 'auto',
  padding: `${vars.space.xxl} ${vars.space.comfortable} ${vars.space.section}`,
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere',
});

globalStyle(`${page} h1`, {
  fontSize: `clamp(${vars.fontSize.heading1}, 5vw, ${vars.fontSize.display})`,
  lineHeight: 1.1,
  letterSpacing: '-.055em',
});

globalStyle(`${page} header p`, {
  maxWidth: '60ch',
  marginBlock: vars.space.md,
  color: vars.color.body,
});

globalStyle(`${page} h2`, {
  marginTop: vars.space.section,
  fontSize: vars.fontSize.heading2,
});

globalStyle(`${page} small`, { fontSize: '.72em' });

/** 직무는 여백으로 묶고 파트 사이에만 선을 둔다. */
export const group = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) minmax(0,2.8fr)',
  gap: vars.space.md,
  paddingBlock: vars.space.comfortable,
  '@media': {
    '(max-width:650px)': { gridTemplateColumns: '1fr', gap: vars.space.xs },
  },
});

globalStyle(`${group} + ${group}`, {
  borderTop: `1px solid ${vars.color.lineHover}`,
});

globalStyle(`${group} h3`, { paddingTop: vars.space.sm });
globalStyle(`${group} ul`, { listStyle: 'none', margin: 0, padding: 0 });

globalStyle(`${group} a`, {
  display: 'block',
  paddingBlock: vars.space.sm,
  fontSize: vars.fontSize.lead,
});
