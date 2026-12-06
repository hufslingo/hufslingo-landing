import { DirectionExample } from './DirectionExample';

const questions = [
  [
    '빈칸에 알맞은 동사를 고르시오.',
    'She ___ here since March.',
    '① lives  ❷ lived  ③ has lived',
  ],
  [
    '밑줄 친 표현의 의미를 고르시오.',
    'We ran out of time.',
    '❶ 달려갔다  ② 시간이 다 되었다',
  ],
  [
    '다음 문장에서 어법상 틀린 부분을 고르시오.',
    'If I were you, I will wait.',
    '❶ were  ② will  ③ wait',
  ],
];

/** 같은 시험지를 맞물리는 두 조각으로 배치해 채점 후 찢어진 단면을 드러낸다. */
export function ExamScene() {
  return (
    <DirectionExample>
      <div
        data-exam
        aria-label='세 문제를 모두 틀려 0점을 받은 시험지가 반으로 찢어집니다.'
        role='img'>
        {['left', 'right'].map((side) => (
          <div
            data-half={side}
            key={side}
            aria-hidden='true'>
            <small>외국어 영역 / A형</small>
            <h3>전공어 졸업시험</h3>
            <div data-meta>과목 영어 독해·문법 ｜ 성명 김외대</div>
            {questions.map(([title, sentence, answers], i) => (
              <div
                data-item
                key={title}>
                <b>
                  {i + 1}. {title}
                </b>
                <div lang='en'>{sentence}</div>
                <span>{answers}</span>
                <i data-slash={i} />
              </div>
            ))}
            <svg
              data-score
              viewBox='0 0 84 64'>
              <path
                pathLength='1'
                d='M38 8 C14 -1 4 47 20 53 C39 63 57 11 38 8'
                fill='none'
                stroke='currentColor'
                strokeWidth='5'
                strokeLinecap='round'
              />
              <text
                x='49'
                y='50'
                fill='currentColor'
                fontSize='21'>
                점
              </text>
            </svg>
          </div>
        ))}
      </div>
    </DirectionExample>
  );
}
