import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

const mobile = '(max-width:700px)';
const navHeight = 'clamp(59px, 6vw, 70px)';

/** 자바스크립트와 모션 설정에 관계없이 기본 문서는 정지 장면으로 읽힌다. */
export const chapter = style({
  scrollMarginTop: navHeight,
  background: vars.color.surface,
  selectors: { '&[data-motion]': { height: '550svh' } },
});

const animated = `${chapter}[data-motion]`;

/** 스크롤 연출에서는 상단 메뉴 아래에 그림을 고정한다. */
export const stage = style({
  display: 'grid',
  gap: vars.space.section,
  padding: '5vw',
  selectors: {
    [`${animated} &`]: {
      display: 'block',
      position: 'sticky',
      top: navHeight,
      height: `calc(100svh - ${navHeight})`,
      padding: 0,
      isolation: 'isolate',
      overflow: 'hidden',
      background: vars.color.video,
    },
  },
});

/** 정지 모드에서 같은 그림과 문구를 순서대로 펼친다. */
export const panel = style({
  margin: 0,
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  alignItems: 'center',
  gap: '6vw',
  selectors: { [`${animated} &`]: { display: 'contents' } },
  '@media': { [mobile]: { gridTemplateColumns: '1fr', gap: vars.space.sm } },
});

/** 종이 판화의 다음 장면을 왼쪽에서 오른쪽으로 드러낸다. */
export const art = style({
  overflow: 'hidden',
  selectors: {
    [`${animated} &`]: {
      position: 'absolute',
      inset: 0,
      clipPath: 'inset(0 var(--cut, 0%) 0 0)',
    },
  },
});

globalStyle(`${art} img`, { width: '100%', height: 'auto', display: 'block' });

globalStyle(`${animated} ${art} img`, {
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center 42%',
  transform: 'translateX(var(--shift)) scale(var(--zoom))',
  '@media': { [mobile]: { objectPosition: 'var(--focus) top' } },
});

// 마지막 컷에서는 카메라가 멈춰 학생의 망설임을 남긴다.
globalStyle(`${animated} figure:last-of-type img`, {
  transform: 'scale(1.03)',
});

globalStyle(`${animated} ${art}::after`, {
  content: '""',
  position: 'absolute',
  inset: 0,
  background:
    'linear-gradient(90deg,#0c1e28e0,#0c1e28a1 26%,transparent 64%),linear-gradient(0deg,#10253588,transparent 25%)',
  '@media': {
    [mobile]: {
      background:
        'linear-gradient(0deg,#0b202cf2,#112c38c7 28%,transparent 64%)',
    },
  },
});

/** 인쇄물처럼 고정된 자막 위계로 학년과 문구를 구분한다. */
export const caption = style({
  selectors: {
    [`${animated} &`]: {
      position: 'absolute',
      zIndex: 1,
      left: '6%',
      top: '50%',
      transform: 'translateY(-50%)',
      maxWidth: '48%',
      color: vars.color.onDark,
      opacity: 0,
      pointerEvents: 'none',
    },
    [`${animated} figure[data-current] &`]: { opacity: 1 },
  },
  '@media': {
    [mobile]: {
      selectors: {
        [`${animated} &`]: {
          left: '7%',
          right: '7%',
          top: 'auto',
          bottom: '16%',
          transform: 'none',
          maxWidth: 'none',
        },
      },
    },
  },
});

/** 각 장면의 시점을 짧게 제시한다. */
export const label = style({
  fontWeight: 650,
  fontSize: vars.fontSize.label,
  letterSpacing: '.08em',
});

/** 영문 슬로건은 한국어 제목 위에 작은 글씨로 둔다. */
export const motto = style({
  display: 'block',
  fontSize: 'clamp(14px,1.4vw,20px)',
  marginTop: vars.space.xs,
  lineHeight: 1.4,
});

/** 폭이 좁아져도 어절을 보존하면서 승인된 줄바꿈을 따른다. */
export const title = style({
  marginTop: vars.space.compact,
  fontSize: 'clamp(38px,4.6vw,80px)',
  fontWeight: 650,
  lineHeight: 1.11,
  letterSpacing: '-.075em',
  whiteSpace: 'pre-line',
  wordBreak: 'keep-all',
  textWrap: 'balance',
  color: 'inherit',
  '@media': { [mobile]: { fontSize: 'clamp(33px,9vw,49px)' } },
});

/** 지나온 장면은 하단의 진행선에 남긴다. */
export const markers = style({
  display: 'none',
  selectors: {
    [`${animated} &`]: {
      display: 'flex',
      position: 'absolute',
      zIndex: 1,
      bottom: '5.5%',
      left: '6%',
      right: '6%',
      gap: vars.space.sm,
      color: vars.color.onDark,
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
  },
});

globalStyle(`${markers} li`, {
  flex: 1,
  fontSize: vars.fontSize.caption,
  paddingTop: vars.space.xs,
  borderTop: '2px solid #ffffff59',
});

globalStyle(`${markers} li[data-reached]`, { borderColor: '#ffc390' });
