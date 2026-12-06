import { LandingNav } from './LandingNav';
import { Text } from '@/components/ui/primitives/Text';
import type { ReactNode } from 'react';
import * as styles from './LandingShell.css';
import { ButtonLink } from '@/components/ui/primitives/ButtonLink';
import { Link } from '@/components/ui/primitives/Link';
import { appLoginUrl } from '@/lib/config/appUrl';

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
            HUFS Lingo
          </Link>
          <LandingNav />
          <ButtonLink
            className={styles.cta}
            variant='secondary'
            href={appLoginUrl}>
            서비스 사용하기
          </ButtonLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <Text weight='bold'>HUFS Lingo</Text>
      </footer>
    </div>
  );
}
