import type { Metadata } from 'next';
import './globals.css';
import { LandingShell } from './-components/LandingShell';

/** 검색 결과와 브라우저에서 서비스 설명을 일관되게 제공한다. */
export const metadata: Metadata = {
  metadataBase: new URL('https://pleasegraduate.me'),
  alternates: { canonical: '/' },
  icons: { icon: '/icon.svg' },
  title: 'HUFS Lingo',
  openGraph: {
    images: [
      {
        url: '/brand/hufs-lingo-petals.png',
        width: 960,
        height: 440,
        alt: '훕스 링고의 브랜드 심벌 ‘꽃잎 사이’와 서비스명 HUFS Lingo',
      },
    ],
  },
  description:
    '한국외대 학생의 전공 외국어 학습과 졸업시험 준비를 돕는 훕스 링고의 서비스, 팀과 브랜드를 소개합니다.',
};

/** 페이지 전환에도 공통 화면 틀과 기본 스타일을 유지한다. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang='ko'
      data-theme='light'>
      <body>
        <LandingShell>{children}</LandingShell>
      </body>
    </html>
  );
}
