import { ExamScene } from './ExamScene';
import { LearningMediaScene } from './LearningMediaScene';
import { DocumentScene } from './DocumentScene';
import { CommunityScene } from './CommunityScene';
import { ButtonLink } from '@/components/ui/primitives/ButtonLink';
import * as s from './ProjectDirection.css';

/** 졸업시험 준비의 어려움과 학과별 자료를 모으려는 취지를 소개한다. */
export function ProjectDirection() {
  return (
    <div
      className={s.root}
      id='project-direction'>
      <section className={s.opening}>
        <div>
          <p>벌써 4학년, 언어 수준은 아직도 1학년.</p>
          <h2>3년 만에 돌아온 전공 수업이 하나도 이해되지 않습니다.</h2>
          <p>시험이 3개월 남았는데 아직도 문법이 헷갈립니다.</p>
        </div>
        <ExamScene />
      </section>
      <section className={s.problem}>
        <h2>
          걱정하지 마세요.
          <br />
          HUFS Lingo가 도와드립니다.
        </h2>
        <p>졸업 시험을 위해 필요한 모든 기능이 있습니다.</p>
      </section>
      <ol className={s.steps}>
        <li id='media-learning'>
          <div>
            <h2>유튜브, 외국어 뉴스로 학습하기</h2>
            <p>
              이미 좋은 자료가 많이 있습니다. 전문가가 선별한 자료로 학습하세요.
            </p>
            <p>모르는 게 있다면 AI에게 물어보세요.</p>
          </div>
          <LearningMediaScene />
        </li>
        <li id='pdf-explanation'>
          <div>
            <h2>모르는 것은 전부 AI에게 물어보세요.</h2>
            <p>AI를 쓸 줄 몰라도 사용할 수 있게 만들었어요.</p>
            <p>세세한 부분까지 챙겨드릴게요.</p>
          </div>
          <DocumentScene />
        </li>
        <li id='community-example'>
          <div>
            <h2>커뮤니티를 사용해 사람에게 검증해보세요.</h2>
            <p>커뮤니티에 질문하면 언어별 전문가가 검증해줍니다.</p>
            <p>다양한 자료를 공유하고, 커뮤니티에 기여해보세요!</p>
          </div>
          <CommunityScene />
        </li>
      </ol>
      <section className={s.recruit}>
        <h2>
          HUFS Lingo를 함께 만들
          <br />
          사람을 찾습니다.
        </h2>
        <ButtonLink
          className={s.jobsLink}
          variant='secondary'
          href='/careers'>
          채용공고 보기<span aria-hidden='true'>→</span>
        </ButtonLink>
      </section>
    </div>
  );
}
