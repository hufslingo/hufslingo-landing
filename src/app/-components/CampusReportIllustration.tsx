/** 본관과 구름을 독립된 레이어로 그려 캠퍼스 리포트의 움직임을 표현한다. */
export function CampusReportIllustration() {
  return (
    <svg
      data-campus-art
      viewBox='0 0 640 360'
      role='img'
      aria-label='구름 아래 한국외대 본관을 그린 캠퍼스 일러스트'>
      <defs>
        <linearGradient
          id='report-sky'
          x2='0'
          y2='1'
          gradientUnits='objectBoundingBox'>
          <stop stopColor='#92cdd3' />
          <stop
            offset='1'
            stopColor='#eff5e8'
          />
        </linearGradient>
        <pattern
          id='report-windows'
          width='19'
          height='23'
          patternUnits='userSpaceOnUse'>
          <rect
            x='5'
            y='3'
            width='9'
            height='16'
            fill='#496670'
          />
          <path
            d='M5 9h9'
            stroke='#bccbc4'
          />
        </pattern>
      </defs>
      <rect
        width='640'
        height='360'
        fill='url(#report-sky)'
      />
      <circle
        cx='110'
        cy='92'
        r='32'
        fill='#fff1c4'
      />
      <g
        data-clouds
        fill='#fff'
        opacity='.8'>
        <path d='M64 99q4-16 22-13 12-29 36-8 18-4 26 21zM427 63q7-17 25-13 10-23 30-13 7 4 12 13 23-4 33 13z' />
      </g>
      <path
        d='M0 225q96-85 196-27 127-96 270-19 95-61 174-20v201H0z'
        fill='#aec9bf'
      />
      <g data-building>
        <path
          d='M104 322V206h92v-56h43V97h24V76h114v21h24v53h43v56h92v116z'
          fill='#ece3cf'
        />
        <path
          d='M377 76l18 10v16l22 10v44l42 13v44l90 13v96h-13V206h-92v-56h-43V97h-24z'
          fill='#b8b5a3'
        />
        <path
          d='M247 110h146v121H247zM112 215h120v69H112zM407 215h120v69H407zM202 165h34v66h-34zM405 165h32v66h-32z'
          fill='url(#report-windows)'
        />
        <path
          d='M257 96h125M239 105h162M104 207h93m246 0h93'
          stroke='#a99f8c'
          strokeWidth='4'
        />
        <text
          x='320'
          y='91'
          fill='#32545a'
          textAnchor='middle'
          fontFamily='Georgia,serif'
          fontWeight='bold'
          fontSize='13'
          letterSpacing='3'>
          HUFS
        </text>
        <path
          d='M209 246l111-43 111 43z'
          fill='#f3ebda'
          stroke='#aaa490'
          strokeWidth='3'
        />
        <path
          d='M237 237l83-26 83 26z'
          fill='#d2cbb7'
        />
        <rect
          x='228'
          y='248'
          width='184'
          height='57'
          fill='#69777a'
        />
        {[232, 265, 298, 331, 364, 397].map((x) => (
          <g
            key={x}
            fill='#e9dfc9'>
            <rect
              x={x}
              y='247'
              width='10'
              height='60'
            />
            <rect
              x={x - 2}
              y='245'
              width='14'
              height='5'
            />
          </g>
        ))}
        <path
          d='M216 307h208v6H216zm-7 7h222v6H209z'
          fill='#b4ae9a'
        />
      </g>
      <path
        d='M0 299q78-24 163 7t187 12q192-13 290-5v47H0z'
        fill='#899f87'
      />
    </svg>
  );
}
