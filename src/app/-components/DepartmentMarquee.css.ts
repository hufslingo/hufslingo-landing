import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

const reduced = '(prefers-reduced-motion: reduce)';
const slide = keyframes({ to: { transform: 'translateX(-50%)' } });

/** 화면 가장자리를 넘어가는 학과 띠만 잘라낸다. */
export const marquee = style({
  paddingBlock: 'clamp(28px,4vw,65px)',
  overflow: 'hidden',
  display: 'grid',
  gap: vars.space.compact,
  '@media': { [reduced]: { paddingInline: vars.space.md } },
});

/** 두 번째 줄을 반대로 흘리고 모션 축소 시 정지 목록으로 돌린다. */
export const row = style({
  display: 'flex',
  width: 'max-content',
  animationName: slide,
  animationTimingFunction: 'linear',
  animationIterationCount: 'infinite',
  selectors: { '&:nth-child(2)': { animationDirection: 'reverse' } },
  '@media': {
    '(hover: hover)': {
      selectors: { [`${marquee}:hover &`]: { animationPlayState: 'paused' } },
    },
    [reduced]: { width: 'auto', minWidth: 0, animationName: 'none' },
  },
});

/** 끝 간격까지 같은 두 묶음을 이어 반복 경계를 숨긴다. */
export const series = style({
  display: 'flex',
  gap: vars.space.compact,
  listStyle: 'none',
  margin: 0,
  padding: 0,
  paddingRight: vars.space.compact,
  '@media': {
    [reduced]: {
      flexWrap: 'wrap',
      paddingRight: 0,
      selectors: { '&[aria-hidden="true"]': { display: 'none' } },
    },
  },
});

/** 한 학과의 국기와 이름은 스크롤 중에도 한 묶음으로 읽힌다. */
export const item = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space.compact,
  padding: `${vars.space.sm} ${vars.space.comfortable} ${vars.space.sm} ${vars.space.compact}`,
  border: `1px solid ${vars.color.lineStrong}`,
  borderRadius: vars.radius.pill,
  fontSize: 'clamp(17px,1.7vw,26px)',
  fontWeight: 650,
  lineHeight: 1.2,
  letterSpacing: '-.045em',
  whiteSpace: 'nowrap',
});

/** 여러 국기는 원형으로 조금씩 겹쳐 학과명 옆에 둔다. */
export const flags = style({ display: 'inline-flex', alignItems: 'center' });

globalStyle(`${flags} img`, {
  width: 34,
  height: 34,
  objectFit: 'cover',
  borderRadius: vars.radius.pill,
  boxShadow: `0 0 0 2px ${vars.color.surface}`,
});

globalStyle(`${flags} img + img`, { marginLeft: -8 });
