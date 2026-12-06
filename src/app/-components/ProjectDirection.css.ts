import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

const { color, space } = vars;
const gutter = 'clamp(24px, 6vw, 128px)';
const sectionSpace = 'clamp(68px, 8vw, 128px)';
const mobile = '(max-width: 720px)';
const paperFade = 'clamp(80px, 18svh, 200px)';

const lift = keyframes({
  from: { opacity: 0.25, transform: 'translateY(15px)' },
  to: { opacity: 1, transform: 'none' },
});

/** 시네마 밖의 독립된 본문은 일반 문서 스크롤로 읽는다. */
export const root = style({
  background: color.background,
  color: color.ink,
  wordBreak: 'keep-all',
});

globalStyle(`${root} h2`, {
  fontSize: 'clamp(34px,4.6vw,70px)',
  lineHeight: 1.13,
  fontWeight: 560,
  letterSpacing: '-.065em',
});

globalStyle(`${root} p`, {
  fontSize: 'clamp(17px,1.45vw,21px)',
  lineHeight: 1.65,
  color: color.body,
  letterSpacing: '-.025em',
});

const panel = {
  width: '100%',
  minHeight: '100svh',
  paddingInline: gutter,
  paddingBlock: sectionSpace,
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, .9fr)',
  alignContent: 'center',
  alignItems: 'center',
  gap: '8vw',
  '@media': {
    [mobile]: { gridTemplateColumns: 'minmax(0, 1fr)', gap: space.xl },
  },
} as const;

/** 시험지와 설명이 한 화면을 차지하도록 배치한다. */
export const opening = style(panel);

globalStyle(`${opening} p`, { marginTop: space.lg });

/** 자료 부족 문단은 화면 중앙에서 이어 읽는다. */
export const problem = style([
  panel,
  {
    gridTemplateColumns: '1fr',
    justifyItems: 'center',
    textAlign: 'center',
    gap: space.lg,
  },
]);

globalStyle(`${problem} p`, { maxWidth: '43ch' });

/** 각 해결 방향을 하나의 화면으로 읽도록 배경을 연결한다. */
export const steps = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  background: `linear-gradient(to top, ${color.background}, transparent ${paperFade}), linear-gradient(165deg,${color.background},${color.brandSubtle} 18%,${color.selected} 58%,${color.background})`,
});

globalStyle(`${steps} > li`, panel);

globalStyle(`${steps} h2`, { marginBottom: space.md });
globalStyle(`${steps} > li > div:first-child p`, { maxWidth: '37ch' });

/** 마지막 모집 문구와 채용 링크는 한 덩어리로 읽는다. */
export const recruit = style({
  position: 'relative',
  isolation: 'isolate',
  overflow: 'hidden',
  backgroundColor: `color-mix(in srgb, ${color.brandSubtle} 65%, ${color.line})`,
  backgroundImage: `linear-gradient(to bottom, ${color.background}, transparent ${paperFade}), url('/brand/fibers.svg')`,
  selectors: {
    '&::before, &::after': {
      content: '""',
      position: 'absolute',
      zIndex: -1,
      pointerEvents: 'none',
      aspectRatio: '1',
      background: "url('/brand/symbol-imprint.svg') center / contain no-repeat",
    },
    '&::before': {
      width: 'min(25%,34svh)',
      left: '2%',
      bottom: '3%',
      transform: 'rotate(-12deg)',
    },
    '&::after': {
      width: 'min(15%,21svh)',
      right: '4%',
      top: '6%',
      transform: 'rotate(9deg)',
      opacity: 0.74,
    },
  },
  '@media': {
    [mobile]: {
      selectors: {
        '&::before': { width: 'min(41%,21svh)' },
        '&::after': { width: 'min(28%,14svh)', top: '8%' },
      },
    },
  },
  minHeight: '100svh',
  alignContent: 'center',
  width: '100%',
  paddingInline: gutter,
  paddingBlock: sectionSpace,
  display: 'grid',
  justifyItems: 'center',
  textAlign: 'center',
  gap: space.xl,
});

/** 채용 링크의 화살표 공간은 사용자가 링크를 가리킬 때만 펼친다. */
export const jobsLink = style({ gap: 0 });

globalStyle(`${jobsLink} span[aria-hidden]`, {
  display: 'inline-block',
  width: 0,
  overflow: 'hidden',
  opacity: 0,
  transform: 'translateX(-4px)',
  '@media': {
    '(prefers-reduced-motion: no-preference)': {
      transition: `width ${vars.motion.base} ease, opacity ${vars.motion.base} ease, transform ${vars.motion.base} ease`,
    },
  },
});

globalStyle(`${jobsLink}:is(:hover,:focus-visible) span[aria-hidden]`, {
  width: '1.4em',
  opacity: 1,
  transform: 'none',
  textAlign: 'right',
});

// 문구와 시험지가 화면에 들어올 때 각각의 스크롤 위치에 맞춰 나타난다.
globalStyle(
  `${opening} > div, ${problem} > *, ${steps} > li > div:first-child`,
  {
    '@supports': {
      '(animation-timeline: view())': {
        '@media': {
          '(prefers-reduced-motion: no-preference)': {
            animation: `${lift} linear both`,
            animationTimeline: 'view()',
            animationRange: 'entry 0% cover 38%',
          },
        },
      },
    },
  }
);
