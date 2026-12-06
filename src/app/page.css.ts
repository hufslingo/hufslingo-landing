import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

/** 목련과 소개 문장을 나란히 두고 좁은 화면에서는 한 열로 읽는다. */
export const hero = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 2fr) minmax(160px, 1fr)',
  alignItems: 'center',
  padding: 'clamp(28px, 6vw, 90px)',
  gap: vars.space.xl,
  background: vars.color.selected,
  borderRadius: vars.radius.card,
  wordBreak: 'keep-all',
  '@media': {
    '(max-width: 680px)': { gridTemplateColumns: '1fr', gap: vars.space.lg },
  },
});

/** 첫 문장과 탐색 링크의 읽기 순서를 묶는다. */
export const heroCopy = style({ display: 'grid', gap: vars.space.lg });

/** 첫 화면의 두 줄 제목은 기기 너비에 맞춰 크기를 조절한다. */
export const title = style({
  fontSize: 'clamp(30px, 4.5vw, 68px)',
  fontWeight: vars.fontWeight.black,
  lineHeight: 1.18,
  letterSpacing: '-0.055em',
});

/** 같은 페이지의 두 소개 영역으로 이동한다. */
export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space.sm,
});

/** 작은 화면에서도 목련이 제목을 밀어내지 않게 한다. */
export const symbol = style({
  justifySelf: 'center',
  '@media': { '(max-width: 680px)': { gridRow: 1, justifySelf: 'start' } },
});

globalStyle(`${symbol} img`, {
  display: 'block',
  width: 'clamp(150px, 18vw, 230px)',
  height: 'auto',
  '@media': { '(max-width: 680px)': { width: 70 } },
});

/** 구역 이름과 본문을 서로 다른 열에 놓아 긴 페이지를 훑기 쉽게 한다. */
export const section = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(130px, 1fr) minmax(0, 3fr)',
  gap: vars.space.xl,
  maxWidth: 1060,
  marginInline: 'auto',
  paddingBlock: 'clamp(40px, 6vw, 84px)',
  borderBottom: `1px solid ${vars.color.line}`,
  scrollMarginTop: vars.layout.topbar,
  wordBreak: 'keep-all',
  '@media': {
    '(max-width: 680px)': { gridTemplateColumns: '1fr', gap: vars.space.md },
  },
});

/** 긴 설명이 과도하게 넓어지지 않도록 행 길이를 제한한다. */
export const story = style({
  display: 'grid',
  gap: vars.space.md,
  maxWidth: '66ch',
});

globalStyle(`${story} h3`, {
  margin: 0,
  fontSize: 'clamp(24px, 3vw, 38px)',
  lineHeight: vars.lineHeight.heading,
  letterSpacing: '-0.04em',
});

globalStyle(`${story} p, ${heroCopy} p`, {
  margin: 0,
  color: vars.color.body,
  lineHeight: 1.8,
});

/** 학과 시범 운영의 역할을 정의 목록으로 연결한다. */
export const roles = style({ margin: 0 });

/** 역할명과 설명을 구분선으로 묶는다. */
export const role = style({
  paddingBlock: vars.space.md,
  borderTop: `1px solid ${vars.color.line}`,
});

globalStyle(`${role} dt`, {
  fontWeight: vars.fontWeight.bold,
  color: vars.color.onAccent,
});

globalStyle(`${role} dd`, {
  margin: '4px 0 0',
  lineHeight: 1.7,
  color: vars.color.body,
});
