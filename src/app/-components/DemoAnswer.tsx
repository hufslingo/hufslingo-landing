'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/primitives/Button';
import { Select } from '@/components/ui/primitives/Select';
import { Text } from '@/components/ui/primitives/Text';
import {
  blankIndices,
  gradeAnswer,
  learningUnits,
} from '@/domains/demo/lib/grading';
import type { Grade } from '@/domains/demo/model/contracts';
import * as styles from './DemoAnswer.css';

type Segment = {
  text: string;
  choices: string[];
  translation?: string | null;
  blankCandidates?: number[] | null;
};

/** 구절마다 답안과 도움 사용 여부를 독립적으로 보관한다. */
export function DemoAnswer({ segment }: { segment: Segment }) {
  const [blanks, setBlanks] = useState<string[]>([]);
  const [result, setResult] = useState<Grade | null>(null);
  const [hinted, setHinted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const words = learningUnits(segment.text);
  const indices = blankIndices(segment.text, 20, segment.blankCandidates);
  const assisted = hinted || revealed;

  return (
    <form
      className={styles.root}
      onSubmit={(event) => {
        event.preventDefault();

        setResult(
          gradeAnswer(
            segment.text,
            'blank',
            blanks,
            20,
            segment.blankCandidates
          )
        );
      }}>
      <div className={styles.sentence}>
        {words.map((word, index) => {
          const position = indices.indexOf(index);

          return position < 0 ? (
            <span key={index}>{word}</span>
          ) : (
            <Select
              key={index}
              label={`빈칸 ${position + 1}`}
              value={blanks[position] ?? ''}
              className={styles.blank}
              onChange={(event) => {
                setBlanks((values) =>
                  indices.map((_, item) =>
                    item === position
                      ? event.target.value
                      : (values[item] ?? '')
                  )
                );

                setResult(null);
              }}>
              <option value=''>보기 선택</option>
              {segment.choices.map((choice) => (
                <option
                  key={choice}
                  value={choice}>
                  {choice}
                </option>
              ))}
            </Select>
          );
        })}
      </div>
      <div className={styles.actions}>
        <Button disabled={!indices.every((_, i) => blanks[i])}>채점하기</Button>
        <Button
          type='button'
          variant='secondary'
          onClick={() => setHinted(true)}>
          힌트
        </Button>
        <Button
          type='button'
          variant='ghost'
          onClick={() => setRevealed(true)}>
          정답 보기
        </Button>
      </div>
      {hinted && (
        <Text as='p'>
          첫 글자 힌트: {indices.map((index) => words[index][0]).join(' · ')}
        </Text>
      )}
      {revealed && <Text as='p'>원문: {segment.text}</Text>}
      {result && (
        <div
          aria-live='polite'
          role='status'
          className={styles.feedback}>
          <Text
            as='p'
            weight='bold'>
            {result.correct
              ? assisted
                ? '도움을 받아 완성했어요.'
                : '직접 맞혔어요!'
              : '원문과 다른 부분을 확인해 보세요.'}
          </Text>
          <div className={styles.differences}>
            {result.differences.map((difference, index) => (
              <span
                key={index}
                className={
                  difference.kind === 'match' ? styles.match : styles.mismatch
                }>
                {difference.kind === 'match'
                  ? difference.actual
                  : `${difference.actual || '빈 답안'} → ${difference.expected || '삭제'}`}
              </span>
            ))}
          </div>
          {segment.translation && <Text as='p'>{segment.translation}</Text>}
        </div>
      )}
    </form>
  );
}
