import { DirectionExample } from './DirectionExample';

/** 수업 자료 전체에서 한 문장으로 확대해 구절과 풀이의 관계를 보여준다. */
export function DocumentScene() {
  return (
    <DirectionExample>
      <div data-viewer>
        <article
          data-page
          lang='en'>
          <small>ENGLISH READING / UNIT 04</small>
          <h3>The last interview</h3>
          <div>Field notes from the campus newsroom</div>
          <hr />
          <p>
            We met the editor after class. She had agreed to answer our
            questions about the student newspaper.
          </p>
          <p data-focus>
            We <em data-selection>ran out of</em> time.
          </p>
          <p>
            So we sent the remaining questions by email and finished the
            interview the next morning.
          </p>
          <small>Reading workshop · 04</small>
        </article>
      </div>
      <div data-result>
        <small>HUFS Lingo AI · 표현 풀이</small>
        <strong>run out of + 명사</strong>
        <div>
          무언가를 다 써 버렸다는 뜻이에요. 여기서는 “시간이 다 됐다”로 읽으면
          돼요.
        </div>
      </div>
    </DirectionExample>
  );
}
