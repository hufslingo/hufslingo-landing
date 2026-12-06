import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { DemoStudy } from './DemoStudy';
import { demoLesson } from '@/domains/demo/lib/lesson';
import { learningUnits, blankIndices } from '@/domains/demo/lib/grading';

let container: HTMLDivElement;
let root: Root;
let network: ReturnType<typeof vi.fn>;

function click(label: string) {
  const button = [
    ...container.querySelectorAll<HTMLButtonElement>('button'),
  ].find((item) => item.textContent === label && !item.closest('[hidden]'));

  expect(button).toBeDefined();
  act(() => button!.click());
}

function activeBlank() {
  return Array.from(
    container.querySelectorAll<HTMLSelectElement>('form select')
  ).find((item) => !item.closest('[hidden]'))!;
}

function choose(value: string) {
  act(() => {
    const select = activeBlank();

    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

function correctAnswer() {
  const segment = demoLesson.segments[0];
  const [index] = blankIndices(segment.text, 20, segment.blankCandidates);

  return learningUnits(segment.text)[index];
}

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

  network = vi.fn(() => {
    throw new Error('체험에서 서버 요청이 발생했습니다.');
  });

  vi.stubGlobal('fetch', network);
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  act(() => root.render(<DemoStudy />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

describe('정적 체험 화면', () => {
  it('네 보기에서 고른 답안을 채점하고 구절을 이동해도 선택을 보존한다', () => {
    expect(container.querySelector('iframe')).toBeNull();
    expect(container.querySelector('textarea')).toBeNull();

    const answers = Array.from(
      activeBlank().options,
      (option) => option.value
    ).filter(Boolean);

    expect(answers).toHaveLength(4);
    choose(answers.find((word) => word !== correctAnswer())!);
    click('채점하기');
    expect(container.textContent).toContain('원문과 다른 부분');
    choose(correctAnswer());
    click('채점하기');
    expect(container.textContent).toContain('직접 맞혔어요!');
    click('다음 구절');
    expect(activeBlank().value).toBe('');
    click('이전 구절');
    expect(activeBlank().value).toBe(correctAnswer());
    expect(network).not.toHaveBeenCalled();
    expect(document.querySelector('script[src*="youtube.com"]')).toBeNull();
  });

  it('힌트와 정답을 본 시도는 직접 맞힌 기록과 구분한다', () => {
    click('힌트');
    click('정답 보기');
    choose(correctAnswer());
    click('채점하기');
    expect(container.textContent).toContain('도움을 받아 완성했어요.');
    expect(container.textContent).not.toContain('직접 맞혔어요!');
    expect(network).not.toHaveBeenCalled();
  });
});
