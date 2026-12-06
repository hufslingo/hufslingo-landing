import type { Metadata } from 'next';
import { IntroArticle } from '../-components/IntroArticle';
import * as styles from './page.css';
import { BrandLogo } from '../-components/BrandLogo';

/** 페이지 제목과 대표 주소를 검색 결과에 제공한다. */
export const metadata: Metadata = {
  title: '브랜드 | HUFS Lingo',
  alternates: { canonical: '/brand' },
};

/** 훕스 링고의 브랜드 정보를 독립 주소에서 제공한다. */
export default function Page() {
  return (
    <IntroArticle title='브랜드'>
      <section>
        <h2>배웅하는 목련</h2>
        <div>
          <BrandLogo size={156} />
          <p>
            흰 꽃잎 세 장이 작은 꽃술을 감싸고 있습니다. 함께 공부하던 학생이
            시험을 마치고 자기 길로 나아가는 순간을 오른쪽 위로 떠나는 꽃잎 한
            장에 담았습니다.
          </p>
        </div>
      </section>
      <section>
        <h2>Aqua Splash</h2>
        <div>
          <span className={styles.swatch} />
          <p>
            목련에서 떨어져 나오는 꽃잎 한 장의 색입니다. 화면에서 쓰는 값은
            #85CED1입니다.
          </p>
        </div>
      </section>
      <section>
        <h2>행운을 빌며, 졸업까지 함께</h2>
        <p>
          혼자 시험을 준비하는 학우에게 “우리 같이 준비하자”고 말하는 선배와
          동기의 목소리를 담습니다.
        </p>
      </section>
    </IntroArticle>
  );
}
