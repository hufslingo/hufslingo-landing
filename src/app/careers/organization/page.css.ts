import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

const compact = '(max-width:760px)';

/** 소개 문구와 팀 정보를 함께 읽을 수 있도록 화면 폭을 확보한다. */
export const page = style({
  maxWidth: 1250,
  marginInline: 'auto',
  padding: `${vars.space.xl} ${vars.space.comfortable} ${vars.space.section}`,
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere',
});

globalStyle(`${page} h1`, {
  marginBlock: `${vars.space.xl} ${vars.space.md}`,
  fontSize: vars.fontSize.heading2,
});

globalStyle(`${page} h2`, {
  fontSize: vars.fontSize.heading2,
  marginBottom: vars.space.comfortable,
});

globalStyle(`${page} p, ${page} dd`, {
  lineHeight: 1.75,
  color: vars.color.body,
});

/** 서비스 정의와 시작 배경을 서로 다른 읽기 폭으로 배치한다. */
export const opening = style({
  display: 'grid',
  gridTemplateColumns: '1.5fr 1fr',
  gap: '8%',
  alignItems: 'end',
  paddingBottom: vars.space.xl,
  borderBottom: `2px solid ${vars.color.ink}`,
  '@media': { [compact]: { gridTemplateColumns: '1fr', gap: vars.space.md } },
});

globalStyle(`${opening} p:first-child`, {
  fontSize: `clamp(${vars.fontSize.heading1}, 4vw, ${vars.fontSize.display})`,
  lineHeight: 1.2,
  letterSpacing: '-.055em',
  color: vars.color.ink,
});

/** 서비스 기능 옆에 팀과 일정을 두고 좁은 화면에서는 아래로 옮긴다. */
export const spreadbody = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,2.2fr) minmax(240px,1fr)',
  gap: '6%',
  paddingTop: vars.space.xxl,
  '@media': { [compact]: { gridTemplateColumns: '1fr', gap: vars.space.xl } },
});

globalStyle(`${spreadbody} aside`, {
  borderLeft: `1px solid ${vars.color.line}`,
  paddingLeft: vars.space.lg,
  '@media': {
    [compact]: {
      borderLeft: 0,
      borderTop: `1px solid ${vars.color.line}`,
      paddingLeft: 0,
      paddingTop: vars.space.lg,
    },
  },
});

globalStyle(`${spreadbody} aside section + section`, {
  marginTop: vars.space.xl,
});

/** 모바일에서도 기능 이름과 설명을 짝지어 읽게 한다. */
export const services = style({});

globalStyle(`${services} dl`, {
  display: 'grid',
  gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
  gap: `${vars.space.lg} ${vars.space.xl}`,
  margin: 0,
  '@media': { '(max-width:480px)': { gridTemplateColumns: '1fr', gap: 0 } },
});

globalStyle(`${services} dl div`, {
  borderTop: `1px solid ${vars.color.lineHover}`,
  paddingTop: vars.space.md,
  '@media': {
    '(max-width:480px)': {
      display: 'grid',
      gridTemplateColumns: '6.4em 1fr',
      gap: vars.space.compact,
      paddingBlock: vars.space.md,
    },
  },
});

globalStyle(`${services} dt`, {
  fontWeight: vars.fontWeight.bold,
  fontSize: vars.fontSize.lead,
});

globalStyle(`${services} dd`, {
  margin: 0,
  marginTop: vars.space.xs,
  '@media': { '(max-width:480px)': { marginTop: 0 } },
});

/** 두 일정을 하나의 시간축 위에 표시한다. */
export const schedule = style({
  listStyle: 'none',
  padding: 0,
  marginLeft: vars.space.xs,
});

globalStyle(`${schedule} li`, {
  position: 'relative',
  paddingLeft: vars.space.lg,
});

globalStyle(`${schedule} li:first-child`, { paddingBottom: vars.space.lg });

globalStyle(`${schedule} li:first-child::after`, {
  content: '""',
  position: 'absolute',
  left: 0,
  top: '.8em',
  height: '100%',
  width: 1,
  background: vars.color.inputBorder,
});

globalStyle(`${schedule} li::before`, {
  content: '""',
  position: 'absolute',
  zIndex: 1,
  top: '.8em',
  left: 0,
  transform: 'translate(-50%,-50%)',
  width: vars.space.sm,
  height: vars.space.sm,
  borderRadius: vars.radius.pill,
  background: vars.color.ink,
});

globalStyle(`${spreadbody} h3`, {
  marginBlock: `${vars.space.lg} ${vars.space.sm}`,
});

globalStyle(`${spreadbody} ul`, {
  paddingInlineStart: vars.space.lg,
  lineHeight: 1.75,
});

globalStyle(`${spreadbody} li + li`, { marginTop: vars.space.xs });
