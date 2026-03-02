'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useNav } from './NavProvider';
import { MobileDrawer } from './MobileDrawer';
import { SearchBox } from './SearchBox';

const NAV_LINKS = [
  { href: '/liga-profesional', label: 'Liga Prof.' },
  { href: '/primera-nacional', label: 'Primera Nac.' },
  { href: '/copa-argentina', label: 'Copa Arg.' },
  { href: '/mundial-2026', label: 'Mundial' },
];

export function Header() {
  const pathname = usePathname();
  const { drawerOpen, setDrawerOpen, searchOpen, setSearchOpen } = useNav();

  return (
    <>
      <header className="sticky top-0 z-40 h-14 bg-white border-b border-line">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-6 h-full flex items-center gap-3">

          {/* Mobile: hamburger button */}
          <button
            className="lg:hidden p-1.5 -ml-1 rounded-lg hover:bg-surface-2 text-muted transition-colors"
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir menú"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <line x1="3" y1="5" x2="17" y2="5" />
              <line x1="3" y1="10" x2="17" y2="10" />
              <line x1="3" y1="15" x2="17" y2="15" />
            </svg>
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <polygon points="9,1 16,4.5 16,13.5 9,17 2,13.5 2,4.5" fill="#1a73e8" />
            </svg>
            <span className="font-semibold text-[15px] text-ink tracking-tight">FutRadar</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 ml-3" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors duration-150 ${
                    active
                      ? 'text-brand bg-brand-soft'
                      : 'text-muted hover:text-ink hover:bg-surface-2'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Search button */}
          <button
            className="p-1.5 rounded-lg hover:bg-surface-2 text-muted transition-colors"
            onClick={() => setSearchOpen(true)}
            aria-label="Buscar equipo"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="7.5" cy="7.5" r="5" />
              <line x1="11.5" y1="11.5" x2="16" y2="16" />
            </svg>
          </button>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      {searchOpen && <SearchBox onClose={() => setSearchOpen(false)} />}
    </>
  );
}
