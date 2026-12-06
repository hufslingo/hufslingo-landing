'use client';

import { usePathname } from 'next/navigation';
import { Link } from '@/components/ui/primitives/Link';
import * as styles from './LandingNav.css';

const destinations = [
  ['/brand', 'Brand'],
  ['/positions', 'Careers'],
];

/** 직접 접속하거나 뒤로 이동해도 현재 페이지를 메뉴에 표시한다. */
export function LandingNav() {
  const path = usePathname().replace(/\/$/, '') || '/';

  return destinations.map(([href, label]) => (
    <Link
      key={href}
      href={href}
      className={styles.navLink}
      aria-current={path === href ? 'page' : undefined}>
      {label}
    </Link>
  ));
}
