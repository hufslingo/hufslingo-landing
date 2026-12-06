import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

/** 첫 소개와 세 본문 열의 바깥 기준선을 맞춘다. */
export const page = style({
  width: 'min(calc(100% - clamp(40px, 8vw, 112px)), 1080px)',
  marginInline: 'auto',
  paddingBottom: 'clamp(52px, 9vw, 128px)',
  wordBreak: 'keep-all',
});

/** 서비스명과 심벌이 본문보다 먼저 읽히도록 별도의 여백을 둔다. */
export const intro = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space.lg,
  paddingBlock: 'clamp(60px, 9vw, 132px)',
});

/** 영문 이름의 글자 사이 공간을 화면 크기에 맞춰 줄인다. */
export const title = style({
  fontSize: 'clamp(46px, 8vw, 112px)',
  lineHeight: 1.02,
  letterSpacing: '-.07em',
  fontWeight: vars.fontWeight.bold,
});

/** 서비스 대상과 용도를 하나의 문장으로 읽도록 행간을 좁힌다. */
export const description = style({
  fontSize: 'clamp(21px, 2.5vw, 36px)',
  lineHeight: 1.28,
  letterSpacing: '-.04em',
  marginTop: vars.space.lg,
});

/** 제목이 차지할 폭을 확보하면서 목련의 비율을 유지한다. */
export const mark = style({ width: 'clamp(64px, 16vw, 200px)', flexShrink: 0 });

globalStyle(`${mark} img`, { display: 'block', width: '100%', height: 'auto' });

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
