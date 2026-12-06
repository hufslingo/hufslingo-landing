import type { Metadata } from 'next';
import { Link } from '@/components/ui/primitives/Link';
import * as styles from './page.css';

/** 채용 목록에서 연결되는 조직 소개의 대표 주소를 지정한다. */
export const metadata: Metadata = {
  title: '조직 소개 | HUFS Lingo',
  alternates: { canonical: '/careers/organization' },
};

/** 서비스와 팀을 함께 살펴보고 릴리스 일정을 확인하도록 배치한다. */
export default function OrganizationPage() {
  return (
    <article className={styles.page}>
      <Link href='/careers'>← 채용공고</Link>
      <h1>조직 소개</h1>
      <div className={styles.opening}>
        <p>
          훕스링고(HUFS Lingo)는{' '}
          <strong>외대생이 만드는, 외대생을 위한 전공 언어 학습 서비스</strong>
          예요.
        </p>
        <p>
          많은 외대생이 이중전공과 취업 준비에 밀려 전공 언어를 놓고 있다가,
          졸업을 앞두고서야 졸업시험을 마주해요. 연습할 기출문제는 공개되지
          않고, 소수어는 공부할 자료조차 부족하죠. 훕스링고는 이 빈자리를
          채우려고 해요.
        </p>
      </div>
      <div className={styles.spreadbody}>
        <section className={styles.services}>
          <h2>이런 서비스를 만들어요</h2>
          <dl>
            <div>
              <dt>영상으로 듣기</dt>
              <dd>
                유튜브 영상을 구절 단위로 듣고, 빈칸 문제로 듣기 실력을
                확인해요.
              </dd>
            </div>
            <div>
              <dt>기사·블로그로 읽기</dt>
              <dd>단어와 문장을 누르면 뜻, 번역, 구조 설명이 바로 나와요.</dd>
            </div>
            <div>
              <dt>수업 자료로 공부하기</dt>
              <dd>
                수업 PDF를 올려 원본 그대로 보면서 AI로 번역을 도움받고,
                하이라이트와 메모를 남겨요.
              </dd>
            </div>
            <div>
              <dt>시험 연습</dt>
              <dd>공부한 자료와 틀린 부분으로 FLEX형 문제를 풀어요.</dd>
            </div>
            <div>
              <dt>커뮤니티</dt>
              <dd>
                막힌 문장에 바로 질문하고, 학과 학습도우미와 다른 학생이 답해요.
              </dd>
            </div>
            <div>
              <dt>랭킹</dt>
              <dd>학습량과 연습 결과로 꾸준히 공부할 동기를 만들어요.</dd>
            </div>
          </dl>
        </section>
        <aside>
          <section>
            <h2>이런 팀이에요</h2>
            <p>
              Product, Engineering, Design &amp; Growth 세 파트, 9개 포지션으로
              움직여요. Project Lead와 PM을 중심으로, 각자의 전문 분야를 가진
              팀원들이 함께 서비스를 만들어요.
            </p>
          </section>
          <section>
            <h2>릴리스 일정</h2>
            <ol className={styles.schedule}>
              <li>
                <b>1월 말</b>
                <p>첫 릴리스</p>
              </li>
              <li>
                <b>4~5월</b>
                <p>공식 FLEX 시험</p>
              </li>
            </ol>
          </section>
        </aside>
      </div>
    </article>
  );
}
