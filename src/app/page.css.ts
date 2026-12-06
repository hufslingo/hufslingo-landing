import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

/** 첫 소개와 세 본문 열의 바깥 기준선을 맞춘다. */
export const page = style({
  width: 'min(calc(100% - clamp(40px, 8vw, 112px)), 1080px)',
  marginInline: 'auto',
  paddingBottom: 'clamp(52px, 9vw, 128px)',
  wordBreak: 'keep-all',
});

/** 데스크톱에서는 세 주제를 함께 훑고 휴대폰에서는 위에서부터 읽는다. */
export const columns = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 'clamp(28px, 4vw, 64px)',
  borderTop: `1px solid ${vars.color.ink}`,
  paddingTop: vars.space.xl,
  '@media': {
    '(max-width: 760px)': { gridTemplateColumns: '1fr', gap: vars.space.xl },
  },
});

globalStyle(`${columns} h2`, {
  fontSize: vars.fontSize.heading2,
  letterSpacing: '-.045em',
  marginBottom: vars.space.md,
});

globalStyle(`${columns} p`, {
  maxWidth: '58ch',
  fontSize: vars.fontSize.body,
  lineHeight: 1.75,
});

globalStyle(`${columns} p + p`, { marginTop: vars.space.compact });

/** 공고로 이동하는 본문 링크는 밑줄로 구분한다. */
export const jobs = style({
  display: 'inline-block',
  marginTop: vars.space.md,
  textDecoration: 'underline',
  textDecorationColor: vars.color.accent,
  textDecorationThickness: 2,
  textUnderlineOffset: 4,
});
