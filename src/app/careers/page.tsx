import { Badge } from '@/components/ui/primitives/Badge';
import type { Metadata } from 'next';
import { jobs } from './jobs';
import * as styles from './page.css';
import { Link } from '@/components/ui/primitives/Link';

/** 페이지 제목과 대표 주소를 검색 결과에 제공한다. */
export const metadata: Metadata = {
  title: '채용공고 | HUFS Lingo',
  alternates: { canonical: '/careers' },
};

/** 훕스 링고의 채용공고 정보를 독립 주소에서 제공한다. */
export default function Page() {
  const groups = [...new Set(jobs.map((job) => job.group))];

  return (
    <article className={styles.page}>
      <header>
        <h1>채용공고</h1>
        <p>
          훕스링고는 외대생이 만드는, 외대생을 위한 전공 언어 학습 서비스예요.
          Product, Engineering, Design &amp; Growth 세 파트에서 팀원을 모집해요.
        </p>
        <Link href='/careers/organization'>조직 소개 →</Link>
      </header>
      <h2>
        채용 포지션{' '}
        <small>모집 중 {jobs.filter((job) => !job.closed).length}</small>
      </h2>
      {groups.map((group) => {
        const roles = jobs.filter((job) => job.group === group);

        return (
          <section
            key={group}
            className={styles.group}>
            <h3>
              {group} <small>{roles.length}</small>
            </h3>
            <ul>
              {roles.map((job) => (
                <li key={job.slug}>
                  <Link href={`/careers/${job.slug}`}>
                    {job.title}
                    {job.closed && (
                      <>
                        {' '}
                        <Badge
                          size='small'
                          shape='square'>
                          모집 마감
                        </Badge>
                      </>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </article>
  );
}
