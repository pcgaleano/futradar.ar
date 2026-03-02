'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/liga-profesional', label: 'Liga Profesional Argentina' },
  { href: '/primera-nacional', label: 'Primera Nacional' },
  { href: '/copa-argentina', label: 'Copa Argentina' },
  { href: '/mundial-2026', label: 'Mundial 2026' },
  { href: '/hoy', label: 'Partidos de hoy' },
  { href: '/en-vivo', label: 'En vivo' },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: Props) {
  const pathname = usePathname();

  // Close when navigating
  useEffect(() => {
    onClose();
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  // Lock body scroll while open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 max-w-[80vw] bg-white shadow-xl flex flex-col transition-transform duration-300 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Menú de navegación"
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between h-14 px-4 border-b border-line shrink-0">
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <polygon points="9,1 16,4.5 16,13.5 9,17 2,13.5 2,4.5" fill="#1a73e8" />
            </svg>
            <span className="font-semibold text-[15px] text-ink">FutRadar</span>
          </div>
          <button
            className="p-1.5 rounded-lg hover:bg-surface-2 text-muted transition-colors"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <line x1="4" y1="4" x2="14" y2="14" />
              <line x1="14" y1="4" x2="4" y2="14" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-2" aria-label="Navegación móvil">
          {NAV_LINKS.map((link) => {
            const active = link.href === '/'
              ? pathname === '/'
              : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center h-12 px-5 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? 'text-brand bg-brand-soft'
                    : 'text-ink hover:bg-surface'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
