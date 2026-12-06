import Image from 'next/image';
import { LandingNav } from './LandingNav';
import type { ReactNode } from 'react';
import * as styles from './LandingShell.css';
import { Link } from '@/components/ui/primitives/Link';

/** 공개 화면은 학습 앱과 같은 브랜드를 유지하면서 간결한 진입 탐색을 제공한다. */
export function LandingShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <nav
          className={styles.nav}
          aria-label='주 메뉴'>
          <Link
            className={styles.brand}
            href='/'>
            <Image
              src='/brand/hufs-lingo.svg'
              width='30'
              height='30'
              alt=''
            />
            HUFS Lingo
          </Link>
          <LandingNav />
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
