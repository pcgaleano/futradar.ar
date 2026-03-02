'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useNav } from './NavProvider';

type Tab = {
  href: string | null;
  label: string;
  icon: React.ReactNode;
};

const TABS: Tab[] = [
  {
    href: '/',
    label: 'Inicio',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L11 3l8 6.5V19a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z" />
        <path d="M8 20v-7h6v7" />
      </svg>
    ),
  },
  {
    href: '/liga-profesional',
    label: 'Liga Prof.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <circle cx="11" cy="11" r="3" />
        <line x1="3" y1="11" x2="8" y2="11" />
        <line x1="14" y1="11" x2="19" y2="11" />
      </svg>
    ),
  },
  {
    href: '/hoy',
    label: 'Hoy',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <polyline points="11,6 11,11 14,14" />
      </svg>
    ),
  },
  {
    href: '/liga-profesional/tabla',
    label: 'Tabla',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <line x1="5" y1="7" x2="17" y2="7" />
        <line x1="5" y1="11" x2="17" y2="11" />
        <line x1="5" y1="15" x2="17" y2="15" />
        <line x1="5" y1="4" x2="5" y2="18" />
      </svg>
    ),
  },
  {
    href: null,
    label: 'Más',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="11" cy="6" r="1.2" fill="currentColor" />
        <circle cx="11" cy="11" r="1.2" fill="currentColor" />
        <circle cx="11" cy="16" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
];

export function MobileNav() {
  const pathname = usePathname();
  const { setDrawerOpen } = useNav();

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-16 bg-white border-t border-line flex items-stretch"
      aria-label="Navegación inferior"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {TABS.map((tab) => {
        const active = tab.href
          ? tab.href === '/'
            ? pathname === '/'
            : pathname.startsWith(tab.href)
          : false;
        const color = active ? '#1a73e8' : '#5f6368';

        if (tab.href === null) {
          return (
            <button
              key="mas"
              className="flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors"
              style={{ color }}
              onClick={() => setDrawerOpen(true)}
              aria-label="Más opciones"
            >
              {tab.icon}
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        }

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className="flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors"
            style={{ color }}
            aria-current={active ? 'page' : undefined}
          >
            {tab.icon}
            <span className="text-[10px] font-medium">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
