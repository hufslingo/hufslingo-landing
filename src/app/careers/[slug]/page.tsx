import { Link } from '@/components/ui/primitives/Link';
import { Badge } from '@/components/ui/primitives/Badge';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '@/components/ui/primitives/ButtonLink';
import { jobs } from '../jobs';
import * as styles from './page.css';

type Props = { params: Promise<{ slug: string }> };

function getJob(slug: string) {
  return jobs.find((job) => job.slug === slug) ?? notFound();
}

/** 모든 직무를 빌드 시 독립적인 정적 주소로 내보낸다. */
export function generateStaticParams() {
  return jobs.map(({ slug }) => ({ slug }));
}

/** 공고마다 검색 결과에 해당 직무명과 대표 주소를 제공한다. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = getJob((await params).slug);

  return {
    title: `${job.title} | HUFS Lingo`,
    alternates: { canonical: `/careers/${job.slug}` },
  };
}

/** 본문을 읽는 동안 화면 폭에 맞는 위치에 지원 동작을 둔다. */
export default async function JobPage({ params }: Props) {
  const job = getJob((await params).slug);

  return (
    <article className={styles.page}>
      <header>
        <p>
          {job.group}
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
        </p>
        <h1 className={styles.title}>{job.title}</h1>
      </header>
      <div className={styles.columns}>
        <div className={styles.body}>{job.body}</div>
        <aside className={styles.apply}>
          {job.closed ? (
            <>
              <p>이 포지션은 모집이 마감됐어요.</p>
              <Link href='/careers'>모집 중인 포지션 보기 →</Link>
            </>
          ) : (
            <ButtonLink
              href='https://docs.google.com/forms/d/e/1FAIpQLSfO-ZFim3qu9qoi9lCbdSpMoNqvPBMkenVQ8vFaaNkpVijOQw/viewform?usp=publish-editor'
              variant='ink'
              shape='rounded'
              size='large'
              className={styles.action}>
              지원하기
            </ButtonLink>
          )}
        </aside>
      </div>
    </article>
  );
}
