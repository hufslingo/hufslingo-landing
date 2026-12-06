import { LandingNav } from './LandingNav';
import { TopNav } from '@/components/ui/layouts/TopNav';
import { TopNavHeading } from '@/components/ui/layouts/TopNavHeading';
import { Text } from '@/components/ui/primitives/Text';
import type { ReactNode } from 'react';
import * as styles from './LandingShell.css';
import { BrandLogo } from './BrandLogo';

/** 공개 화면은 학습 앱과 같은 브랜드를 유지하면서 간결한 진입 탐색을 제공한다. */
export function LandingShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.root}>
      <TopNav
        label='주 메뉴'
        heading={
          <TopNavHeading
            heading='HUFS Lingo'
            headingHref='/'
            logo={<BrandLogo />}
          />
        }
        startContent={<LandingNav />}
      />
      <main>{children}</main>
      <footer className={styles.footer}>
        <Text weight='bold'>HUFS Lingo</Text>
      </footer>
    </div>
  );
}
