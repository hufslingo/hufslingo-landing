import { Heading } from '@/components/ui/primitives/Heading';
import { Link } from '@/components/ui/primitives/Link';
import { BrandLogo } from './-components/BrandLogo';
import * as styles from './page.css';

/** 서비스의 대상과 쓰임을 먼저 밝히고 프로젝트 배경과 팀을 이어 소개한다. */
export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <div>
          <Heading
            level={1}
            className={styles.title}>
            HUFS Lingo
          </Heading>
          <p className={styles.description}>
            한국외대 학생을 위한
            <br />
            전공 외국어 학습 서비스
          </p>
        </div>
        <div className={styles.mark}>
          <BrandLogo size={200} />
        </div>
      </header>
      <div className={styles.columns}>
        <section>
          <h2>서비스</h2>
          <p>
            수업 PDF와 외국어 기사로 읽기를, 영상 속 대화로 듣기를 연습합니다.
            어려운 구절은 원문과 함께 학과 학습도우미에게 질문할 수 있습니다.
          </p>
          <p>
            수업에서 익힌 표현으로 FLEX형 문제를 연습하는 것이 목표입니다. 한두
            학과에서 2~4주간 시범 운영을 계획하고 있습니다.
          </p>
        </section>
        <section>
          <h2>시작 배경</h2>
          <p>
            태국학과 23학번 임재준은 졸업시험을 준비하며 한국어로 된 태국어
            교재와 원어민 음성을 찾는 데 어려움을 겪었습니다. 후배들은 첫
            학기부터 수업 자료로 꾸준히 공부할 수 있도록 훕스 링고를
            시작했습니다.
          </p>
        </section>
        <section>
          <h2>팀</h2>
          <p>
            Product, Engineering, Design &amp; Growth 세 파트가 함께 만듭니다.
            매주 PM이나 프로젝트 리드와 진행 상황을 공유하고, 함께 논의할 일이
            있으면 대면 회의에서 만납니다.
          </p>
          <Link
            className={styles.jobs}
            href='/positions'>
            채용공고 보기
          </Link>
        </section>
      </div>
    </div>
  );
}
