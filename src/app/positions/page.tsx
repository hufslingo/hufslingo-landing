import type { Metadata } from 'next';
import { IntroArticle } from '../-components/IntroArticle';
import { Link } from '@/components/ui/primitives/Link';

/** 페이지 제목과 대표 주소를 검색 결과에 제공한다. */
export const metadata: Metadata = {
  title: '채용공고 | HUFS Lingo',
  alternates: { canonical: '/positions' },
};

/** 훕스 링고의 채용공고 정보를 독립 주소에서 제공한다. */
export default function Page() {
  return (
    <IntroArticle title='채용공고'>
      <section>
        <h2>Product</h2>
        <ul>
          <li>
            <Link href='https://app.notion.com/p/42d3b4cce7408131adbdd967addcbc86'>
              Product Manager (PM)
            </Link>
          </li>
          <li>
            <Link href='https://app.notion.com/p/42d3b4cce740812ebe73ff6841f22a91'>
              LX Designer / Domain Specialist
            </Link>
          </li>
        </ul>
      </section>
      <section>
        <h2>Engineering</h2>
        <ul>
          <li>
            <Link href='https://app.notion.com/p/42d3b4cce74081a08569f797a685e4ac'>
              AI Harness Engineer
            </Link>
          </li>
          <li>
            <Link href='https://app.notion.com/p/42d3b4cce74081b0b890ece6213fd8ca'>
              Product Engineer (Fullstack)
            </Link>
          </li>
          <li>
            <Link href='https://app.notion.com/p/42e3b4cce74081d2a808c3202fcadfe1'>
              AI Engineer (LLM Application)
            </Link>
          </li>
          <li>
            <Link href='https://app.notion.com/p/42d3b4cce740813f8abac7c33a262084'>
              DevOps / Infra Engineer
            </Link>
          </li>
          <li>
            <Link href='https://app.notion.com/p/42d3b4cce7408135a587e3c5823eb3ef'>
              Security Engineer
            </Link>
          </li>
        </ul>
      </section>
      <section>
        <h2>Design & Growth</h2>
        <ul>
          <li>
            <Link href='https://app.notion.com/p/42d3b4cce7408108bd81d34f04613a08'>
              Product Designer (UX/UI/BX)
            </Link>
          </li>
          <li>
            <Link href='https://app.notion.com/p/42d3b4cce7408164aaf2fe91e27a9b66'>
              Growth & Partnership Marketer
            </Link>
          </li>
        </ul>
      </section>
    </IntroArticle>
  );
}
