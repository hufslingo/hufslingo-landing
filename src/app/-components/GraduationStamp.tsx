import { vars } from '@/lib/styles/theme.css';
import { useId } from 'react';
import * as styles from './GraduationStamp.css';

/** 완료와 오류 화면에 서비스 도장을 표시하고 필요한 경우 상태 문구를 넣는다. */
export function GraduationStamp({
  size = 96,
  label,
  faded = false,
}: {
  size?: number;
  label?: string;
  faded?: boolean;
}) {
  // 한 화면에 도장이 여럿이어도 원형 문구 경로가 서로 겹치지 않게 고유 id를 쓴다.
  const pathId = 'stamp-' + useId().replace(/[^a-zA-Z0-9-]/g, '');
  const ink = faded ? vars.color.disabled : vars.color.onAccent;

  return (
    <svg
      aria-hidden='true'
      className={faded ? styles.faded : styles.stamp}
      width={size}
      height={size}
      viewBox='0 0 120 120'>
      <defs>
        <path
          id={pathId}
          d='M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0'
        />
      </defs>
      <circle
        cx='60'
        cy='60'
        r='56'
        fill='#FFFFFF'
        stroke={ink}
        strokeWidth='4'
        strokeDasharray={faded ? '14 9' : undefined}
      />
      <circle
        cx='60'
        cy='60'
        r='33'
        fill={label ? ink : '#FFFFFF'}
      />
      {faded && (
        <path
          d='M36 52c8-4 14 6 24 2s14-8 24-2v14c-10-4-16 2-24 4s-16-6-24-2z'
          fill={vars.color.inputBorder}
        />
      )}
      <text
        fontFamily={vars.font.numeric}
        fontWeight='700'
        fontSize='11.5'
        letterSpacing='2.4'
        fill={ink}
        opacity={faded ? 0.75 : undefined}>
        <textPath href={'#' + pathId}>
          HUFS LINGO · HUFS LINGO · HUFS LINGO ·
        </textPath>
      </text>
      {label ? (
        <text
          x='60'
          y='68'
          textAnchor='middle'
          fontFamily={vars.font.numeric}
          fontWeight='700'
          fontSize='22'
          letterSpacing='-0.5'
          fill='#FFFFFF'
          opacity={faded ? 0.9 : undefined}>
          {label}
        </text>
      ) : (
        <image
          href='/brand/hufs-lingo.svg'
          x='34'
          y='34'
          width='52'
          height='52'
          opacity={faded ? 0.65 : undefined}
        />
      )}
    </svg>
  );
}
