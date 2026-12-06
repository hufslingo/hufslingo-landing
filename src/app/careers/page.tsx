import type { Metadata } from 'next';
import { jobs } from './jobs';
import { IntroArticle } from '../-components/IntroArticle';
import { Link } from '@/components/ui/primitives/Link';

/** 페이지 제목과 대표 주소를 검색 결과에 제공한다. */
export const metadata: Metadata = {
  title: '채용공고 | HUFS Lingo',
  alternates: { canonical: '/careers' },
};

/** 훕스 링고의 채용공고 정보를 독립 주소에서 제공한다. */
export default function Page() {
  return (
    <IntroArticle title='채용공고'>
      {[...new Set(jobs.map((job) => job.group))].map((group) => (
        <section key={group}>
          <h2>{group}</h2>
          <ul>
            {jobs
              .filter((job) => job.group === group)
              .map((job) => (
                <li key={job.slug}>
                  <Link href={`/careers/${job.slug}`}>{job.title}</Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </IntroArticle>
  );
}
