import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

const { color, space } = vars;
const mobile = '(max-width: 720px)';

const motion =
  '(prefers-reduced-motion: no-preference) and (min-height: 651px)';

const timeline =
  '(animation-timeline: view()) and (animation-range: contain 10% contain 50%)';

const width = 'min(calc(100% - clamp(48px, 12vw, 180px)), 1220px)';

const reveal = keyframes({
  from: { opacity: 0, transform: 'translateY(16px)' },
  to: { opacity: 1, transform: 'none' },
});

const underline = keyframes({
  from: { transform: 'scaleX(0)' },
  to: { transform: 'scaleX(1)' },
});

const glow = keyframes({ from: { opacity: 0.2 }, to: { opacity: 1 } });

/** 시네마 다음에 이어지는 서비스 방향 소개 영역이다. */
export const vision = style({ wordBreak: 'keep-all' });

/** 스크롤 타임라인을 지원하는 환경에서만 추가 스크롤 거리를 확보한다. */
export const track = style({
  position: 'relative',
  isolation: 'isolate',
  background: `linear-gradient(${color.background}, ${color.brandSubtle} 28%, ${color.selected} 64%, ${color.background})`,
  '@supports': {
    [timeline]: {
      '@media': {
        [motion]: { minHeight: '165svh', viewTimelineName: '--reading-vision' },
      },
    },
  },
});

/** 예시 문장과 두 메모가 차례로 드러나는 동안 읽기 위치를 고정한다. */
export const stage = style({
  position: 'relative',
  width,
  marginInline: 'auto',
  paddingBlock: 'clamp(48px,7vw,100px)',
  display: 'grid',
  alignContent: 'center',
  '@supports': {
    [timeline]: {
      '@media': {
        [motion]: {
          position: 'sticky',
          top: 0,
          minHeight: '100svh',
          paddingBlock: space.xl,
        },
      },
    },
  },
});

/** 예문임을 명시해 학습 방향과 실제 기사 인용을 구분한다. */
export const caption = style({
  paddingBottom: space.md,
  borderBottom: `1px solid ${color.accent}`,
  fontSize: vars.fontSize.small,
  color: color.body,
});

/** 모바일에서는 예문 바로 아래에 주석을 둔다. */
export const spread = style({
  display: 'grid',
  gridTemplateColumns: '1.35fr .85fr',
  alignItems: 'center',
  gap: '7%',
  paddingBlock: 'clamp(24px,4vw,52px)',
  '@media': { [mobile]: { gridTemplateColumns: '1fr', gap: space.xl } },
});

globalStyle(`${spread} blockquote`, {
  fontFamily: 'Georgia, serif',
  fontSize: 'clamp(38px,5.3vw,79px)',
  lineHeight: 1.05,
  letterSpacing: '-.055em',
});

globalStyle(`${spread} em`, { position: 'relative', display: 'inline-block' });

globalStyle(`${spread} em::after`, {
  content: '""',
  position: 'absolute',
  insetInline: 0,
  bottom: '-.08em',
  height: '.075em',
  borderRadius: '50%',
  transformOrigin: 'left',
  background: `linear-gradient(95deg,${color.accentLine},${color.accent} 72%,transparent)`,
});

globalStyle(`${track}::before`, {
  content: '""',
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  background: `radial-gradient(ellipse at 77% 50%, color-mix(in srgb,${color.accent} 48%, transparent),transparent 58%)`,
});

globalStyle(`${spread} aside`, {
  borderRadius: vars.radius.control,
  boxShadow: vars.shadow.lift,
  padding: 'clamp(14px,2vw,24px)',
  border: `1px solid ${color.background}`,
  background: `linear-gradient(125deg,${color.background} 55%,${color.brandSubtle})`,
});

globalStyle(`${spread} aside + aside`, {
  marginTop: space.md,
  marginLeft: space.lg,
  borderColor: color.selected,
  background: `linear-gradient(125deg,${color.brandSubtle},${color.background})`,
});

globalStyle(`${spread} aside strong`, { fontSize: vars.fontSize.label });

globalStyle(`${spread} aside p`, {
  marginTop: space.xs,
  fontSize: 'clamp(17px,1.45vw,22px)',
  lineHeight: 1.5,
  letterSpacing: '-.03em',
});

// 같은 스크롤 구간을 나눠 밑줄이 완성된 뒤 동기와 조교의 메모를 순서대로 보여준다.
for (const [selector, animation, range] of [
  [`${track}::before`, glow, 'contain 0% contain 90%'],
  [`${spread} em::after`, underline, 'contain 0% contain 30%'],
  [`${spread} aside:first-child`, reveal, 'contain 32% contain 55%'],
  [`${spread} aside:last-child`, reveal, 'contain 57% contain 82%'],
]) {
  globalStyle(selector, {
    '@supports': {
      [timeline]: {
        '@media': {
          [motion]: {
            animation: `${animation} linear both`,
            animationTimeline: '--reading-vision',
            animationRange: range,
          },
        },
      },
    },
  });
}
