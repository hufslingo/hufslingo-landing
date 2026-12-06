import Image from 'next/image';
import departmentRows from './departments.json';
import * as styles from './DepartmentMarquee.css';

/** 두 줄을 반복하되 보조 기술에는 각 학과를 한 번씩만 제공한다. */
export function DepartmentMarquee() {
  return (
    <section
      className={styles.marquee}
      aria-label='두 캠퍼스의 언어 관련 학과'>
      {departmentRows.map((departments) => (
        <div
          key={departments[0].name}
          className={styles.row}
          style={{ animationDuration: `${departments.length * 4}s` }}>
          {[false, true].map((copy) => (
            <ul
              key={String(copy)}
              className={styles.series}
              aria-hidden={copy || undefined}>
              {departments.map(({ name, flags }) => (
                <li
                  className={styles.item}
                  key={name}>
                  <span className={styles.flags}>
                    {flags.map((code) => (
                      <Image
                        key={code}
                        alt=''
                        src={`/flags/${code}.png`}
                        width={34}
                        height={34}
                      />
                    ))}
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </section>
  );
}
