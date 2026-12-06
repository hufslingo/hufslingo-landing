import {
  globalStyle,
  keyframes,
  style,
  type StyleRule,
} from '@vanilla-extract/css';
import { vars } from '@/lib/styles/theme.css';

const { color, space } = vars;

/** 뷰포트에 진입한 예시만 재생되며 작은 화면에서도 내용을 읽을 수 있다. */
export const example = style({
  margin: 0,
  minWidth: 0,
  background: color.surface,
  borderRadius: vars.radius.panel,
  boxShadow: vars.shadow.page,
  padding: 'clamp(16px,2.5vw,34px)',
  display: 'grid',
  gap: space.md,
  overflow: 'hidden',
  fontSize: 'clamp(14px,1.05vw,17px)',
  lineHeight: 1.55,
});

function part(selector: string, rule: StyleRule) {
  globalStyle(`${example} ${selector}`, rule);
}

part('small', { display: 'block', fontSize: '12px', color: color.muted });
part('h3', { letterSpacing: '-.04em', lineHeight: 1.2 });

part('[data-exam]', {
  position: 'relative',
  containerType: 'inline-size',
  width: 'min(100%,420px)',
  aspectRatio: '4 / 4.7',
  margin: '8px auto 20px',
  background: color.canvas,
});

part('[data-half]', {
  position: 'absolute',
  inset: 0,
  background: color.document,
  border: `1px solid ${color.line}`,
  padding: '6% 7%',
  fontSize: 'clamp(11px,3.35cqi,15px)',
  lineHeight: 1.4,
});

const seam =
  '50% 0, 48% 14%, 52% 24%, 49% 35%, 51% 47%, 47% 57%, 52% 69%, 49% 82%, 51% 92%, 50% 100%';

part('[data-half="left"]', { clipPath: `polygon(0 0,${seam},0 100%)` });
part('[data-half="right"]', { clipPath: `polygon(100% 0,${seam},100% 100%)` });
part('[data-half] h3', { fontSize: '6.8cqi', marginBlock: space.xs });

part('[data-meta]', {
  fontSize: '3cqi',
  borderBlock: `1px solid ${color.lineStrong}`,
  paddingBlock: '2%',
});

part('[data-item]', {
  position: 'relative',
  paddingBlock: '3.4%',
  borderBottom: `1px dotted ${color.lineStrong}`,
});

part('[data-item] span', { color: color.muted });

part('[data-slash]', {
  position: 'absolute',
  left: '3%',
  bottom: '10%',
  width: '17%',
  height: 3,
  background: color.error,
  transform: 'rotate(-52deg)',
  transformOrigin: 'left',
  borderRadius: 4,
});

part('[data-score]', {
  position: 'absolute',
  right: '5%',
  top: '2%',
  width: '21%',
  color: color.error,
  transform: 'rotate(-9deg)',
});

part('[data-player]', {
  position: 'relative',
  aspectRatio: '16/9',
  overflow: 'hidden',
  borderRadius: vars.radius.control,
  background: color.video,
  color: color.onDark,
});

part('[data-campus-art]', { width: '100%', height: '100%', display: 'block' });
part('[data-building]', { transformOrigin: '50% 84%' });

part('[data-video-title]', {
  position: 'absolute',
  inset: '0 0 auto',
  padding: space.sm,
  fontSize: '12px',
  background: 'linear-gradient(#000a,transparent)',
});

part('[data-subtitles]', {
  position: 'absolute',
  inset: 'auto 0 6%',
  display: 'grid',
  justifyItems: 'center',
  gap: 2,
});

part('[data-subtitles] > *', {
  background: '#111c',
  padding: '1px 8px',
  fontSize: 'clamp(12px,1vw,16px)',
});

part('[data-progress]', {
  position: 'absolute',
  bottom: 0,
  left: 0,
  width: '100%',
  height: 3,
  background: color.error,
  transformOrigin: 'left',
});

part('[data-file]', {
  display: 'flex',
  alignItems: 'center',
  gap: space.sm,
  padding: space.sm,
  border: `1px solid ${color.line}`,
  borderRadius: vars.radius.small,
});

part('[data-file] b', {
  background: color.canvas,
  padding: '10px 5px',
  fontSize: '11px',
  borderRadius: 4,
});

part('[data-import]', {
  justifySelf: 'end',
  background: color.canvas,
  padding: '5px 12px',
  borderRadius: vars.radius.pill,
  fontSize: '13px',
});

for (const selector of [
  '[data-media-result]',
  '[data-result]',
  '[data-reply]',
]) {
  part(selector, {
    padding: space.md,
    background: color.brandSubtle,
    borderRadius: vars.radius.control,
    display: 'grid',
    gap: space.xs,
  });
}

part('[data-viewer]', {
  display: 'grid',
  placeItems: 'center',
  height: 'clamp(255px,24vw,360px)',
  overflow: 'hidden',
  background: color.canvas,
  borderRadius: vars.radius.small,
});

part('[data-page]', {
  background: color.document,
  boxShadow: vars.shadow.lift,
  padding: '22px 20px',
  width: 'min(72%,240px)',
  aspectRatio: '210 / 297',
  font: '12px/1.5 Georgia,serif',
  transformOrigin: '50% 48%',
  alignSelf: 'center',
});

part('[data-page] h3', { fontSize: '20px', marginBlock: '12px 6px' });
part('[data-page] small', { fontSize: '8px', letterSpacing: '.08em' });

part('[data-page] p', {
  font: 'inherit',
  margin: '9px 0',
  color: color.documentInk,
});

part('[data-page] [data-focus]', { fontWeight: 700, fontSize: '15px' });

part('[data-selection]', {
  fontStyle: 'normal',
  background: `linear-gradient(transparent 78%,${color.accent} 78%) left / 100% 100% no-repeat`,
});

part('[data-forum]', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: space.xs,
  paddingBottom: space.sm,
  borderBottom: `1px solid ${color.line}`,
});

part('[data-post]', { display: 'grid', gap: space.sm });
part('[data-post] h3', { fontSize: 'clamp(22px,2vw,32px)' });

const appear = keyframes({
  from: { opacity: 0, transform: 'translateY(10px)' },
  to: { opacity: 1, transform: 'none' },
});

const mark = keyframes({
  from: { transform: 'rotate(-52deg) scaleX(0)' },
  to: { transform: 'rotate(-52deg) scaleX(1)' },
});

const draw = keyframes({
  from: { strokeDashoffset: 1 },
  to: { strokeDashoffset: 0 },
});

const splitLeft = keyframes({
  from: { transform: 'none' },
  to: { transform: 'translate(-4%,2%) rotate(-5deg)' },
});

const splitRight = keyframes({
  from: { transform: 'none' },
  to: { transform: 'translate(4%,4%) rotate(6deg)' },
});

const zoom = keyframes({
  from: { transform: 'scale(.79)' },
  to: { transform: 'scale(1.48)' },
});

const underline = keyframes({
  from: { backgroundSize: '0% 100%' },
  to: { backgroundSize: '100% 100%' },
});

const drift = keyframes({
  from: { transform: 'translateX(-22px)' },
  to: { transform: 'translateX(32px)' },
});

const approach = keyframes({
  from: { transform: 'scale(.94)' },
  to: { transform: 'scale(1.08)' },
});

const progress = keyframes({
  from: { transform: 'scaleX(0)' },
  to: { transform: 'scaleX(1)' },
});

part('[data-score] path', { strokeDasharray: 1 });

// 채점, 점수, 찢기 사이에 멈춤을 둬 각 단계가 읽힌 뒤 다음 동작이 시작된다.
for (const [selector, frames, duration, delay] of [
  ['[data-slash="0"]', mark, 350, 350],
  ['[data-slash="1"]', mark, 350, 850],
  ['[data-slash="2"]', mark, 350, 1350],
  ['[data-score] path', draw, 700, 1900],
  ['[data-score] text', appear, 180, 2450],
  ['[data-half="left"]', splitLeft, 850, 3200],
  ['[data-half="right"]', splitRight, 850, 3200],
  ['[data-clouds]', drift, 6000, 0],
  ['[data-building]', approach, 6000, 0],
  ['[data-progress]', progress, 6000, 0],
  ['[data-translation]', appear, 450, 1100],
  ['[data-import]', appear, 650, 2350],
  ['[data-media-result]', appear, 650, 3300],
  ['[data-page]', zoom, 1450, 400],
  ['[data-selection]', underline, 700, 1950],
  ['[data-result]', appear, 550, 2750],
]) {
  globalStyle(`${example}[data-playing] ${selector}`, {
    '@media': {
      '(prefers-reduced-motion: no-preference)': {
        animation: `${frames} ${duration}ms ${vars.motion.easeOut} ${delay}ms both`,
      },
    },
  });
}
