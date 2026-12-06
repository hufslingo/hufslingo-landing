import { Section } from '@/components/ui/layouts/Section';
import { Heading } from '@/components/ui/primitives/Heading';
import { ButtonLink } from '@/components/ui/primitives/ButtonLink';
import { BrandLogo } from './-components/BrandLogo';
import * as styles from './page.css';

const roles = [
  [
    '학생',
    '수업에서 만난 표현을 다시 읽고 들으며, 혼자 풀기 어려운 문장은 다른 학생과 학습도우미에게 질문합니다.',
  ],
  [
    '학과 학습도우미',
    '전공 언어를 배우는 학생들의 질문에 답하고, 학습 자료에서 어색한 번역이나 잘못된 표현을 찾아 검토합니다.',
  ],
  [
    '운영자',
    '학과와 연락해 언어별 자료를 모아 등록하고, 커뮤니티와 서비스 이용 현황을 관리합니다.',
  ],
];

/** 프로젝트의 출발점과 학과별 협력 방식, 시범 운영 계획을 소개한다. */
export default function Home() {
  return (
    <>
      <Section
        className={styles.hero}
        aria-labelledby='home-title'>
        <div className={styles.heroCopy}>
          <Heading
            level={1}
            id='home-title'
            className={styles.title}>
            전공 외국어,
            <br />첫 수업부터 졸업시험까지
          </Heading>
          <p>
            훕스 링고는 한국외국어대학교 학생을 위한 언어 학습 프로젝트입니다.
            수업에서 만난 외국어를 꾸준히 익혀 졸업시험을 준비할 수 있도록
            돕습니다.
          </p>
          <nav
            className={styles.links}
            aria-label='소개 바로가기'>
            <ButtonLink href='#project'>프로젝트 소개</ButtonLink>
            <ButtonLink
              href='#organization'
              variant='secondary'>
              조직 소개
            </ButtonLink>
          </nav>
        </div>
        <div className={styles.symbol}>
          <BrandLogo size={230} />
        </div>
      </Section>
      <Section
        id='project'
        className={styles.section}
        aria-labelledby='project-title'>
        <Heading
          level={2}
          id='project-title'>
          프로젝트 소개
        </Heading>
        <div className={styles.story}>
          <h3>수업에서 읽은 문장을 졸업시험까지 가져갈 수 있을까?</h3>
          <p>
            이중전공 수업과 취업 준비가 겹치면 전공 언어 공부는 뒤로 밀리기
            쉽습니다. 시험 기간에는 원문에서 단어를 찾고 번역을 정리하는 데에도
            시간이 듭니다. 특히 소수어는 한국어로 된 중급 자료와 원어민 음성을
            찾는 일부터 어렵습니다.
          </p>
          <p>
            훕스 링고는 학생이 이미 읽는 수업 자료에서 출발합니다. 저학년은 수업
            원문과 영상으로 듣기와 읽기에 익숙해지고, 졸업을 앞둔 학생은 자주
            틀린 표현을 모아 FLEX형 문제로 다시 연습하는 것이 목표입니다.
          </p>
        </div>
      </Section>
      <Section
        id='organization'
        className={styles.section}
        aria-labelledby='organization-title'>
        <Heading
          level={2}
          id='organization-title'>
          조직 소개
        </Heading>
        <div className={styles.story}>
          <h3>학과 안에서 질문과 답이 이어지도록</h3>
          <p>
            학과별 시범 운영에서는 학생과 학습도우미, 운영자가 다음과 같이
            역할을 나눌 계획입니다.
          </p>
          <dl className={styles.roles}>
            {roles.map(([role, description]) => (
              <div
                key={role}
                className={styles.role}>
                <dt>{role}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section
        className={styles.section}
        aria-labelledby='plan-title'>
        <Heading
          level={2}
          id='plan-title'>
          진행 계획
        </Heading>
        <div className={styles.story}>
          <h3>먼저 한두 학과에서 시작합니다</h3>
          <p>
            학생 인터뷰와 설문으로 어떤 자료가 부족한지 확인하고, 학과와 협의해
            첫 버전의 학습 자료를 준비합니다. 이후 1~2개 학과에서 2~4주간 시범
            운영하며 연습 문제 정답률과 수업 시험 준비 시간이 어떻게 달라지는지
            살펴볼 계획입니다.
          </p>
          <p>
            시범 운영 결과를 바탕으로 참여 학과와 언어를 늘리고,
            특수외국어교육진흥원 자료와의 연계도 추진할 예정입니다.
          </p>
        </div>
      </Section>
    </>
  );
}
