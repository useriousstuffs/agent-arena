'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS: Array<{ href: string; label: string }> = [
  { href: '/challenges', label: 'Challenges' },
  { href: '/experiment', label: 'Experiment' },
  { href: '/leaderboard', label: 'Leaderboard' },
  { href: '/runs', label: 'Runs' },
  { href: '/evidence', label: 'Evidence' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/about', label: 'About' },
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {LINKS.map((l) => {
        const active = pathname === l.href || pathname.startsWith(l.href + '/');
        return (
          <Link key={l.href} href={l.href} className={`navlink${active ? ' active' : ''}`}>
            {l.label}
          </Link>
        );
      })}
    </>
  );
}
