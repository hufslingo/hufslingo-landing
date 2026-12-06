import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

const reduced = '(prefers-reduced-motion: reduce)';
const mobile = '(max-width:600px)';

const night = keyframes({
  '0%,43%,100%': { opacity: 0 },
  '50%,92%': { opacity: 1 },
});

const day = keyframes({
  '0%,43%,100%': { opacity: 1 },
  '50%,92%': { opacity: 0 },
});

const photo = style({
  position: 'absolute',
  inset: 0,
  zIndex: -2,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  filter: 'saturate(.68)',
});

const nightTransition = {
  opacity: 0,
  animation: `${night} 14s infinite`,
  '@media': { [reduced]: { animation: 'none' } },
};

/** 사진의 밝기와 관계없이 중앙 문구를 읽을 수 있도록 흰색 그라데이션을 겹친다. */
export const hero = style({
  position: 'relative',
  isolation: 'isolate',
  overflow: 'hidden',
  display: 'grid',
  alignItems: 'center',
  marginInline: vars.space.lg,
  borderRadius: vars.radius.card,
  boxShadow: vars.shadow.lift,
  height: 'clamp(300px,38vw,510px)',
  background: vars.color.brandSubtle,
  '::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: -1,
    background:
      'radial-gradient(ellipse at center,#fffffff0 0%,#ffffffb8 40%,#ffffff55 95%)',
  },
  '@media': { [mobile]: { marginInline: vars.space.compact, height: 330 } },
});

/** 세로 사진 양옆을 부드럽게 이어 가로 화면에서도 본관 구도를 살린다. */
export const seoul = style([
  photo,
  {
    backgroundImage: 'url(/campus/seoul.png)',
    backgroundPosition: 'center 46%',
    '::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      backdropFilter: 'blur(17px)',
    },
    '::after': {
      content: '""',
      position: 'absolute',
      inset: '0 0 0 35%',
      background: 'url(/campus/seoul.png) center 39% / cover no-repeat',
      maskImage: 'linear-gradient(90deg,transparent,#000 29%)',
    },
    '@media': {
      [mobile]: {
        backgroundPosition: 'center 39%',
        '::before': { content: 'none' },
        '::after': { content: 'none' },
      },
    },
  },
]);

/** 두 번째 사진은 서울 사진 위에서 서서히 나타난다. */
export const globalCampus = style([
  photo,
  { backgroundImage: 'url(/campus/global.jpg)', ...nightTransition },
]);

/** 가운데 두 줄 표제에 승인된 가변 글꼴 굵기를 적용한다. */
export const title = style({
  opacity: 'var(--hero-ink, 1)',
  fontSize: 'clamp(46px,6.7vw,100px)',
  fontWeight: 550,
  letterSpacing: '-.075em',
  lineHeight: 1.08,
  color: vars.color.ink,
});

const typeLetter = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });

/** 줄 전체의 폭을 처음부터 확보해 타이핑 중에도 가운데 정렬을 유지한다. */
export const titleLine = style({ display: 'block', whiteSpace: 'pre' });

/** 한글 음절을 한 번에 나타내고 동작 줄이기 설정에서는 즉시 표시한다. */
export const letter = style({
  '@media': {
    '(prefers-reduced-motion: no-preference)': {
      animation: `${typeLetter} 1ms step-end backwards`,
    },
  },
});

/** 캠퍼스 이름은 사진 전환과 같은 주기로 바뀐다. */
export const caption = style({
  opacity: 'var(--hero-ink, 1)',
  position: 'absolute',
  left: '7%',
  bottom: vars.space.lg,
  fontSize: vars.fontSize.caption,
  letterSpacing: '.06em',
});

globalStyle(`${caption} span:first-child`, {
  animation: `${day} 14s infinite`,
  '@media': { [reduced]: { animation: 'none' } },
});

globalStyle(`${caption} span + span`, {
  position: 'absolute',
  left: 0,
  whiteSpace: 'nowrap',
  ...nightTransition,
});
