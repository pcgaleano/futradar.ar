import Image from 'next/image';
import Link from 'next/link';
import type { StandingRowDTO } from '@/lib/dto/standing';
import type { FixtureMiniDTO } from '@/lib/dto/fixture';
import { getStandings } from '@/lib/db/queries/standings';
import { getFixturesByDate, getNextFixtureByTeam } from '@/lib/db/queries/fixtures';
import { LEAGUE, CURRENT_SEASON } from '@/lib/constants';

export type SidebarVariant = 'default' | 'lp' | 'pn' | 'team' | 'match';

interface SidebarProps {
  variant?: SidebarVariant;
  teamId?: number;
  teamLeagueId?: number;
}

function arToday(): string {
  // Current date in America/Argentina/Buenos_Aires (UTC-3, no DST)
  const now = new Date();
  const ar = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  return ar.toISOString().slice(0, 10);
}

function arTomorrow(): string {
  const now = new Date();
  const ar = new Date(now.getTime() - 3 * 60 * 60 * 1000 + 24 * 60 * 60 * 1000);
  return ar.toISOString().slice(0, 10);
}

function fmtDate(dateStr: string | null): string {
  if (!dateStr) return '';
  const [, m, d] = dateStr.split('-').map(Number);
  const months = ['', 'ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  return `${d} ${months[m]}`;
}

// ── Sub-components ──────────────────────────────────────────────────────────

function SidebarWidget({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-line overflow-hidden">
      <div className="px-3 py-2.5 border-b border-line bg-surface">
        <h3 className="text-[11px] font-semibold text-muted uppercase tracking-wide">{title}</h3>
      </div>
      <div className="py-1.5">
        {children}
      </div>
    </div>
  );
}

function MiniTable({
  rows,
  href,
  highlightTeamId,
}: {
  rows: StandingRowDTO[];
  href: string;
  highlightTeamId?: number;
}) {
  return (
    <>
      <div className="space-y-0.5 px-1">
        {rows.map((row) => (
          <Link
            key={row.teamId}
            href={`/equipos/${row.teamSlug}`}
            className={`flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-surface-2 transition-colors ${
              highlightTeamId === row.teamId ? 'bg-brand-soft' : ''
            }`}
          >
            <span className="w-4 text-xs text-muted tabular-nums text-right shrink-0">{row.rank}</span>
            {row.teamLogo ? (
              <Image
                src={row.teamLogo}
                alt={row.teamNameEs}
                width={16}
                height={16}
                className="w-4 h-4 object-contain shrink-0"
              />
            ) : (
              <div className="w-4 h-4 rounded-full bg-surface-2 shrink-0" />
            )}
            <span className="flex-1 text-xs text-ink truncate">{row.teamNameEs}</span>
            <span className="text-xs font-semibold text-ink tabular-nums shrink-0">{row.points}</span>
          </Link>
        ))}
      </div>
      <Link
        href={href}
        className="block px-3 pt-2 pb-1.5 text-xs text-brand hover:underline"
      >
        → Tabla completa
      </Link>
    </>
  );
}

function NextMatchWidget({ next }: { next: FixtureMiniDTO }) {
  const href = `/partido/${next.id}-${next.homeTeam.slug}-vs-${next.awayTeam.slug}`;
  return (
    <Link
      href={href}
      className="flex flex-col gap-1.5 px-3 py-2 hover:bg-surface-2 rounded-lg transition-colors mx-1"
    >
      <div className="flex items-center gap-1.5 flex-wrap">
        {next.homeTeam.logoUrl && (
          <Image
            src={next.homeTeam.logoUrl}
            alt={next.homeTeam.nameEs}
            width={18}
            height={18}
            className="w-4.5 h-4.5 object-contain"
          />
        )}
        <span className="text-xs text-ink font-medium">{next.homeTeam.nameEs}</span>
        <span className="text-xs text-muted">vs</span>
        {next.awayTeam.logoUrl && (
          <Image
            src={next.awayTeam.logoUrl}
            alt={next.awayTeam.nameEs}
            width={18}
            height={18}
            className="w-4.5 h-4.5 object-contain"
          />
        )}
        <span className="text-xs text-ink font-medium">{next.awayTeam.nameEs}</span>
      </div>
      {(next.date || next.time) && (
        <p className="text-xs text-muted">
          {fmtDate(next.date)}
          {next.time && ` · ${next.time}`}
        </p>
      )}
    </Link>
  );
}

function FixtureMiniList({ fixtures }: { fixtures: import('@/lib/dto/fixture').FixtureDTO[] }) {
  return (
    <div className="space-y-0.5 px-1">
      {fixtures.map((f) => (
        <Link
          key={f.id}
          href={`/partido/${f.id}-${f.homeTeam.slug}-vs-${f.awayTeam.slug}`}
          className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-surface-2 transition-colors"
        >
          {f.homeTeam.logoUrl && (
            <Image
              src={f.homeTeam.logoUrl}
              alt={f.homeTeam.nameEs}
              width={14}
              height={14}
              className="w-3.5 h-3.5 object-contain shrink-0"
            />
          )}
          <span className="flex-1 text-xs text-ink truncate min-w-0">
            {f.homeTeam.nameEs}
            <span className="text-muted"> – </span>
            {f.awayTeam.nameEs}
          </span>
          <span className="text-xs font-medium text-brand tabular-nums shrink-0">{f.time ?? '—'}</span>
        </Link>
      ))}
    </div>
  );
}

// ── Main Sidebar ─────────────────────────────────────────────────────────────

export async function Sidebar({
  variant = 'default',
  teamId,
  teamLeagueId,
}: SidebarProps) {
  if (variant === 'default') {
    const today = arToday();
    const tomorrow = arTomorrow();
    const [standings, todayFixtures, tomorrowFixtures] = await Promise.all([
      getStandings(LEAGUE.LP, CURRENT_SEASON, 'General'),
      getFixturesByDate(today),
      getFixturesByDate(tomorrow),
    ]);

    const top5 = standings.slice(0, 5);
    const todayLP = todayFixtures
      .filter((f) => f.leagueId === LEAGUE.LP)
      .slice(0, 4);
    const tomorrowLP = tomorrowFixtures
      .filter((f) => f.leagueId === LEAGUE.LP)
      .slice(0, 4);

    return (
      <div className="space-y-4">
        {top5.length > 0 && (
          <SidebarWidget title="Liga Prof. · Tabla">
            <MiniTable rows={top5} href="/liga-profesional/tabla" />
          </SidebarWidget>
        )}

        {todayLP.length > 0 && (
          <SidebarWidget title="Hoy juegan">
            <FixtureMiniList fixtures={todayLP} />
          </SidebarWidget>
        )}

        {tomorrowLP.length > 0 && (
          <SidebarWidget title="Mañana juegan">
            <FixtureMiniList fixtures={tomorrowLP} />
          </SidebarWidget>
        )}
      </div>
    );
  }

  if (variant === 'lp') {
    const standings = await getStandings(LEAGUE.LP, CURRENT_SEASON, 'General');
    return (
      <SidebarWidget title="Tabla · Liga Prof.">
        <MiniTable rows={standings.slice(0, 8)} href="/liga-profesional/tabla" />
      </SidebarWidget>
    );
  }

  if (variant === 'pn') {
    const standings = await getStandings(LEAGUE.PN, CURRENT_SEASON, 'General');
    return (
      <SidebarWidget title="Tabla · Primera Nacional">
        <MiniTable rows={standings.slice(0, 8)} href="/primera-nacional/tabla" />
      </SidebarWidget>
    );
  }

  if (variant === 'team' && teamId) {
    const [next, standings] = await Promise.all([
      getNextFixtureByTeam(teamId),
      teamLeagueId
        ? getStandings(teamLeagueId, CURRENT_SEASON, 'General')
        : Promise.resolve([]),
    ]);

    const teamRow = standings.find((s) => s.teamId === teamId);
    const contextRows = teamRow
      ? standings.slice(Math.max(0, teamRow.rank - 2), teamRow.rank + 1)
      : [];

    const leagueHref =
      teamLeagueId === LEAGUE.LP
        ? '/liga-profesional/tabla'
        : '/primera-nacional/tabla';

    return (
      <div className="space-y-4">
        {next && (
          <SidebarWidget title="Próximo partido">
            <NextMatchWidget next={next} />
          </SidebarWidget>
        )}

        {contextRows.length > 0 && (
          <SidebarWidget title="Posición en tabla">
            <MiniTable
              rows={contextRows}
              href={leagueHref}
              highlightTeamId={teamId}
            />
          </SidebarWidget>
        )}
      </div>
    );
  }

  return null;
}
