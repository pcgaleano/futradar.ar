import Link from 'next/link';
import type { FixtureDTO } from '@/lib/dto/fixture';
import { MatchCard } from '@/components/match/MatchCard';

interface Props {
  fixtures: FixtureDTO[];
  compact?: boolean;
  groupByDate?: boolean;
}

const MONTHS_ES = [
  '', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];
const DAYS_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

function formatDateLabel(dateStr: string): string {
  // dateStr = 'YYYY-MM-DD'
  const [y, m, d] = dateStr.split('-').map(Number);
  const dow = new Date(y, m - 1, d).getDay();
  const day = DAYS_ES[dow];
  return `${day.charAt(0).toUpperCase() + day.slice(1)} ${d} de ${MONTHS_ES[m]}`;
}

export function FixtureList({ fixtures, compact = false, groupByDate = false }: Props) {
  if (fixtures.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-muted">
        No hay partidos disponibles
      </div>
    );
  }

  if (groupByDate) {
    // Group by date (YYYY-MM-DD), preserving order
    const groups = new Map<string, FixtureDTO[]>();
    for (const f of fixtures) {
      const key = f.date;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(f);
    }

    return (
      <div className="space-y-6">
        {Array.from(groups.entries()).map(([date, group]) => (
          <section key={date}>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">
                {formatDateLabel(date)}
              </span>
              <div className="flex-1 h-px bg-line" />
            </div>
            <div className="space-y-2">
              {group.map((f) => (
                <MatchCard key={f.id} fixture={f} compact={compact} />
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  // Default: group by leagueId, preserving order of first appearance
  const groups = new Map<number, { name: string; slug: string; fixtures: FixtureDTO[] }>();
  for (const f of fixtures) {
    if (!groups.has(f.leagueId)) {
      groups.set(f.leagueId, { name: f.leagueName, slug: f.leagueSlug, fixtures: [] });
    }
    groups.get(f.leagueId)!.fixtures.push(f);
  }

  return (
    <div className="space-y-6">
      {Array.from(groups.entries()).map(([leagueId, group]) => (
        <section key={leagueId} aria-label={group.name}>
          {/* League group header */}
          <div className="flex items-center gap-3 mb-2">
            <Link
              href={`/${group.slug}`}
              className="text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap hover:text-brand transition-colors"
            >
              {group.name}
            </Link>
            <div className="flex-1 h-px bg-line" />
          </div>

          {/* Match cards */}
          <div className="space-y-2">
            {group.fixtures.map((f) => (
              <MatchCard key={f.id} fixture={f} compact={compact} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
