import { describe, expect, it } from 'vitest';
import { demoLesson } from './lesson';
import { blankIndices, gradeAnswer, learningUnits } from './grading';

describe('배포에 포함하는 체험 자료', () => {
  it('10개 구절의 식별자와 재생 순서가 유효하다', () => {
    expect(demoLesson.segments).toHaveLength(10);

    expect(new Set(demoLesson.segments.map((segment) => segment.id)).size).toBe(
      10
    );

    for (const [index, segment] of demoLesson.segments.entries()) {
      expect(segment.end).toBeGreaterThan(segment.start);
      if (index > 0)
        expect(segment.start).toBeGreaterThanOrEqual(
          demoLesson.segments[index - 1].end
        );
    }
  });

  it('모든 구절에 서로 다른 네 보기가 있고 원문과 일치하는 보기를 채점한다', () => {
    for (const segment of demoLesson.segments) {
      const indices = blankIndices(segment.text, 20, segment.blankCandidates);
      const words = learningUnits(segment.text);

      expect(indices.length).toBeGreaterThan(0);

      expect(
        gradeAnswer(
          segment.text,
          'blank',
          indices.map((index) => words[index]),
          20,
          segment.blankCandidates
        ).correct
      ).toBe(true);

      expect(indices).toHaveLength(1);
      expect(new Set(segment.choices).size).toBe(4);
      expect(segment.choices).toContain(words[indices[0]]);
    }
  });
});
