import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-line mt-8">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6 py-8">
        <div className="flex flex-col gap-5">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
                <polygon points="9,1 16,4.5 16,13.5 9,17 2,13.5 2,4.5" fill="#1a73e8" />
              </svg>
              <span className="font-semibold text-sm text-ink">FutRadar</span>
            </div>
            <p className="text-xs text-muted">Portal de fútbol argentino basado en datos</p>
          </div>

          {/* Competition links */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
            <Link href="/liga-profesional" className="hover:text-ink transition-colors">Liga Profesional</Link>
            <Link href="/primera-nacional" className="hover:text-ink transition-colors">Primera Nacional</Link>
            <Link href="/copa-argentina" className="hover:text-ink transition-colors">Copa Argentina</Link>
            <Link href="/mundial-2026" className="hover:text-ink transition-colors">Mundial 2026</Link>
          </div>

          {/* Info links */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
            <Link href="/fuentes" className="hover:text-ink transition-colors">Fuentes</Link>
            <Link href="/metodologia" className="hover:text-ink transition-colors">Metodología</Link>
            <Link href="/sobre-nosotros" className="hover:text-ink transition-colors">Sobre nosotros</Link>
          </div>

          {/* Attribution */}
          <div className="pt-3 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
            <p className="text-xs text-subtle">Datos: API-Football · Actualizado continuamente</p>
            <p className="text-xs text-subtle">© 2026 FutRadar.com.ar</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
