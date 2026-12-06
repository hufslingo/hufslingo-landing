import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

const mobile = '(max-width: 759px)';

/** 공고 제목과 본문을 랜딩의 콘텐츠 기준선에 정렬한다. */
export const page = style({
  width: 'min(calc(100% - 40px), 1080px)',
  marginInline: 'auto',
  paddingBlock: vars.space.section,
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere',
  '@media': {
    [mobile]: { paddingBottom: 'calc(96px + env(safe-area-inset-bottom))' },
  },
});

/** 영문 직무명도 본문과 같은 글꼴로 보여 준다. */
export const title = style({
  maxWidth: '19ch',
  fontSize: `clamp(${vars.fontSize.heading1}, 5vw, ${vars.fontSize.display})`,
  lineHeight: 1.08,
  letterSpacing: '-.045em',
  marginTop: vars.space.sm,
});

/** 읽기 폭과 버튼 열을 분리해 긴 글에서도 버튼을 찾을 수 있게 한다. */
export const columns = style({
  marginTop: vars.space.section,
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 690px) minmax(180px,250px)',
  gap: '6%',
  justifyContent: 'space-between',
  '@media': { [mobile]: { display: 'block' } },
});

/** 본문 안에서 문단, 목록과 소제목의 읽기 순서를 드러낸다. */
export const body = style({
  lineHeight: 1.8,
  display: 'grid',
  gap: vars.space.xl,
});

globalStyle(`${body} section`, { display: 'grid', gap: vars.space.md });

globalStyle(`${body} section + section`, {
  borderTop: `1px solid ${vars.color.lineStrong}`,
  paddingTop: vars.space.xl,
});

globalStyle(`${body} h2`, {
  fontSize: vars.fontSize.heading2,
  lineHeight: vars.lineHeight.heading,
});

globalStyle(`${body} ul`, { margin: 0, paddingInlineStart: vars.space.lg });
globalStyle(`${body} li + li`, { marginTop: vars.space.xs });
globalStyle(`${body} dl`, { margin: 0 });

globalStyle(`${body} dl div`, {
  display: 'grid',
  gridTemplateColumns: '5em 1fr',
  gap: vars.space.md,
});

globalStyle(`${body} dd`, { margin: 0 });

/** 넓은 화면에서는 헤더 밑에 걸리고 모바일에서는 하단에 머문다. */
export const apply = style({
  position: 'sticky',
  alignSelf: 'start',
  top: `calc(${vars.layout.topbar} + ${vars.space.comfortable})`,
  '@media': {
    [mobile]: {
      position: 'fixed',
      top: 'auto',
      bottom: 0,
      insetInline: 0,
      zIndex: 10,
      background: vars.color.surface,
      padding: `${vars.space.sm} ${vars.space.comfortable} max(${vars.space.sm}, env(safe-area-inset-bottom))`,
    },
  },
});

/** 한 줄 전체를 지원 버튼의 조작 영역으로 사용한다. */
export const action = style({ width: '100%' });
