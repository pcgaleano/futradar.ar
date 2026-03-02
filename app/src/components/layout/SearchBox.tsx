'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { TeamMiniDTO } from '@/lib/dto/team';

interface Props {
  onClose: () => void;
}

export function SearchBox({ onClose }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState('');
  const [results, setResults] = useState<TeamMiniDTO[]>([]);
  const [loading, setLoading] = useState(false);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Debounced search
  useEffect(() => {
    if (q.trim().length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q.trim())}`);
        const data: TeamMiniDTO[] = await res.json();
        setResults(data);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [q]);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16"
        role="dialog"
        aria-label="Buscar equipo"
        aria-modal="true"
      >
        <div className="w-full max-w-lg bg-white rounded-xl shadow-xl overflow-hidden">
          {/* Input row */}
          <div className="flex items-center gap-3 px-4 h-14 border-b border-line">
            <svg
              width="18" height="18" viewBox="0 0 18 18"
              fill="none" stroke="#5f6368" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"
              className="shrink-0" aria-hidden="true"
            >
              <circle cx="7.5" cy="7.5" r="5" />
              <line x1="11.5" y1="11.5" x2="16" y2="16" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              placeholder="Buscar equipo..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="flex-1 text-sm text-ink placeholder:text-muted outline-none bg-transparent"
              autoComplete="off"
            />
            <button
              className="p-1 rounded text-muted hover:text-ink transition-colors"
              onClick={onClose}
              aria-label="Cerrar búsqueda"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <line x1="3" y1="3" x2="13" y2="13" />
                <line x1="13" y1="3" x2="3" y2="13" />
              </svg>
            </button>
          </div>

          {/* Results */}
          {results.length > 0 && (
            <ul className="py-1.5 max-h-80 overflow-y-auto">
              {results.map((team) => (
                <li key={team.id}>
                  <Link
                    href={`/equipos/${team.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 h-12 hover:bg-surface transition-colors"
                  >
                    {team.logoUrl ? (
                      <Image
                        src={team.logoUrl}
                        alt={team.nameEs}
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain shrink-0"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-surface-2 flex items-center justify-center text-xs font-semibold text-muted shrink-0">
                        {team.nameEs.charAt(0)}
                      </div>
                    )}
                    <span className="text-sm text-ink">{team.nameEs}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {loading && (
            <div className="px-4 py-6 text-center text-sm text-muted">Buscando...</div>
          )}

          {!loading && q.trim().length >= 2 && results.length === 0 && (
            <div className="px-4 py-6 text-center text-sm text-muted">
              Sin resultados para &ldquo;{q}&rdquo;
            </div>
          )}
        </div>
      </div>
    </>
  );
}
