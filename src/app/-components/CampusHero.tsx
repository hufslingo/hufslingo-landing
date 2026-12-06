import { Heading } from '@/components/ui/primitives/Heading';
import * as styles from './CampusHero.css';

const titleLines = ['외대인이여,', '이제 졸업하자'] as const;

/** 같은 문구 뒤에서 캠퍼스 사진과 이름을 함께 전환한다. */
export function CampusHero() {
  return (
    <section
      className={styles.hero}
      aria-label='서울캠퍼스와 글로벌캠퍼스'>
      <div className={styles.seoul} />
      <div className={styles.globalCampus} />
      <Heading
        level={1}
        justify='center'
        aria-label={titleLines.join(' ')}
        className={styles.title}>
        {titleLines.map((line, row) => (
          <span
            key={line}
            aria-hidden='true'
            className={styles.titleLine}>
            {Array.from(line, (letter, column) => (
              <span
                key={column}
                className={styles.letter}
                style={{
                  animationDelay: `${120 + column * 95 + row * (titleLines[0].length * 95 + 220)}ms`,
                }}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </Heading>
      <div
        aria-hidden='true'
        className={styles.caption}>
        <span>서울캠퍼스</span>
        <span>글로벌캠퍼스</span>
      </div>
    </section>
  );
}
