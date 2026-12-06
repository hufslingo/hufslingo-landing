import * as styles from './ReadingVision.css';

/** 일상의 자료와 학과 구성원의 도움으로 공부하는 방향을 한 문장에 담는다. */
export function ReadingVision() {
  return (
    <section
      className={styles.vision}
      id='reading-vision'
      aria-labelledby='reading-example'>
      <figure className={styles.track}>
        <div className={styles.stage}>
          <p
            id='reading-example'
            className={styles.caption}>
            기사 예문
          </p>
          <div className={styles.spread}>
            <blockquote lang='en'>
              Little by little,
              <br />
              the campus market
              <br />
              <em>came to life.</em>
            </blockquote>
            <div>
              <aside>
                <strong>학과 커뮤니티 · 동기의 메모</strong>
                <p>여기서 came to life는 무슨 뜻이야?</p>
              </aside>
              <aside>
                <strong>조교의 메모</strong>
                <p>‘시장이 조금씩 활기를 띠었다’는 뜻이에요.</p>
              </aside>
            </div>
          </div>
        </div>
      </figure>
    </section>
  );
}
