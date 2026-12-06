import { DirectionExample } from './DirectionExample';

/** 질문 게시글, 첨부 자료와 전문가 답변을 게시판의 읽기 화면으로 보여준다. */
export function CommunityScene() {
  return (
    <DirectionExample>
      <div data-forum>
        <strong>영어학과 게시판</strong>
        <small>표현 질문 / 게시글</small>
      </div>
      <article data-post>
        <small>민서 · 영어학과 4학년</small>
        <h3>발표에서도 “ran out of time”을 쓰나요?</h3>
        <div>
          인터뷰 기사에서 본 표현인데, 발표를 마무리할 때도 자연스러운지
          궁금해요.
        </div>
        <div data-file>
          <b>PDF</b>
          <div>
            인터뷰 읽기 자료.pdf<small>공유 자료 · 2쪽</small>
          </div>
        </div>
      </article>
      <div data-reply>
        <small>답변 1</small>
        <strong>영어학과 조교 ✓ 전문가 답변</strong>
        <div>
          네, 자연스러워요. “We ran out of time for questions.”라고 하면
          질문받을 시간이 부족했다는 뜻이에요.
        </div>
      </div>
    </DirectionExample>
  );
}
