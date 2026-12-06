import type { ReactNode } from 'react';
import * as styles from './IntroArticle.css';

/** 서비스 소개 문서에서 제목과 본문을 같은 읽기 폭에 배치한다. */
export function IntroArticle({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className={styles.article}>
      <h1>{title}</h1>
      {children}
    </article>
  );
}
