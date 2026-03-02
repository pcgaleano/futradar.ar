'use client';

import { useState } from 'react';
import type { FixtureDTO } from '@/lib/dto/fixture';
import { FixtureList } from './FixtureList';

interface Props {
  fixtures: FixtureDTO[];
}

export function HoyClient({ fixtures }: Props) {
  const [activeLeagueId, setActiveLeagueId] = useState<number | null>(null);

  // Extract unique leagues preserving order of first appearance
  const leagues = Array.from(
    new Map(fixtures.map((f) => [f.leagueId, { id: f.leagueId, name: f.leagueName }])).values()
  );

  const filtered =
    activeLeagueId === null ? fixtures : fixtures.filter((f) => f.leagueId === activeLeagueId);

  return (
    <div>
      {leagues.length > 1 && (
        <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          <button
            onClick={() => setActiveLeagueId(null)}
            className={`shrink-0 px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
              activeLeagueId === null
                ? 'bg-brand text-white'
                : 'bg-surface text-muted hover:bg-surface-2'
            }`}
          >
            Todos
          </button>
          {leagues.map((l) => (
            <button
              key={l.id}
              onClick={() => setActiveLeagueId(l.id)}
              className={`shrink-0 px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                activeLeagueId === l.id
                  ? 'bg-brand text-white'
                  : 'bg-surface text-muted hover:bg-surface-2'
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="py-8 text-center text-sm text-muted">
          No hay partidos de esta competición hoy.
        </div>
      ) : (
        <FixtureList fixtures={filtered} />
      )}
    </div>
  );
}
