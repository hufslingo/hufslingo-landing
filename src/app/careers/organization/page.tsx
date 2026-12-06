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
                <p>
                  첫 릴리스까지 최대한 많은 학과와 연락해 다양한 언어를
                  지원해요.
                </p>
              </li>
              <li>
                <b>4~5월</b>
                <p>
                  공식 FLEX 시험을 앞둔 학우들이 실제로 쓸 수 있는 서비스를
                  만들어요.
                </p>
              </li>
            </ol>
          </section>
        </aside>
      </div>
      <div className={styles.spreadbody}>
        <section>
          <h2>Lead 소개</h2>
          <p>
            안녕하세요, 훕스링고 Project Lead 임재준입니다. 태국학과 23학번으로
            현재 4학년 2학기에 재학 중이며, GDG 8기 코어 멤버로 활동하고
            있습니다.
          </p>
          <h3>우리가 풀려는 문제</h3>
          <p>
            제 졸업시험 통과 기준은 FLEX 1,000점 만점에 600점입니다. 저는 지난
            11월 시험에서 280점을 받았습니다. 사실상 전부 찍은 점수입니다.
          </p>
          <p>
            저 혼자만의 이야기가 아닙니다. 졸업시험을 넘지 못해 학과 사무실과
            씨름하고, 어렵게 붙은 취업이 취소되는 학우들도 있습니다.
          </p>
          <h3>훕스링고가 하려는 일</h3>
          <p>
            학우들이 실력을 길러 졸업시험을 통과하도록 돕고 싶습니다. 새내기들이
            입학 때부터 꾸준히 공부할 수 있다면, 졸업 직전에 제가 겪은 어려움을
            물려주지 않아도 됩니다. 궁극적인 목표는 외대생 전체의 언어 실력을
            높이는 것입니다.
          </p>
        </section>
        <aside>
          <section>
            <h2>프로젝트 진행 방식</h2>
            <h3>우리의 목표</h3>
            <p>
              모든 학우가 졸업시험을 통과할 수 있는 서비스를 만들고, 팀원 각자의
              포트폴리오를 채워요. 팀에 해가 되지 않는 선에서 자신이 쌓고 싶은
              경험을 직접 제안하고 진행할 수 있어요.
            </p>
            <h3>이렇게 일해요</h3>
            <ul>
              <li>
                모두가 기획과 개발에 참여하고, 필요한 일을 스스로 찾아 진행해요.
              </li>
              <li>
                매주 한 번 대면 회의를 열어요. 이야기할 안건이 있을 때 참여하면
                돼요.
              </li>
              <li>
                대면 회의 참석 여부와 관계없이 주 1회 PM이나 리드에게 온라인이나
                개인 연락으로 진행 상황을 공유해요.
              </li>
              <li>
                PM과 리드는 각 팀과 개별적으로 만나 진행 상황을 나눠요. 빠르게
                만들고 피드백을 반영해 고쳐 나가요.
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </article>
  );
}
