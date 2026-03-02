import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTeamBySlug, getTeamLeagueId } from '@/lib/db/queries/teams';
import { getFixturesByTeam } from '@/lib/db/queries/fixtures';
import { getStandings } from '@/lib/db/queries/standings';
import { getTopScorersByTeam } from '@/lib/db/queries/players';
import { StandingsTable } from '@/components/standings/StandingsTable';
import { MatchCard } from '@/components/match/MatchCard';
import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { Sidebar } from '@/components/layout/Sidebar';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { LEAGUE, CURRENT_SEASON, REVALIDATE } from '@/lib/constants';
import type { FixtureDTO, FixtureStatus } from '@/lib/dto/fixture';

export const revalidate = REVALIDATE.TEAM;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const team = await getTeamBySlug(slug);
  if (!team) return { title: 'Equipo no encontrado' };

  return {
    title: `${team.nameEs} · FutRadar`,
    description: `Fixtures, resultados y posición en tabla de ${team.nameEs}. Seguí al equipo en la Liga Profesional y Primera Nacional.`,
  };
}

const STATUS_FINISHED = ['FT', 'AET', 'PEN'];
const LEAGUE_LP = LEAGUE.LP;
const LEAGUE_PN = LEAGUE.PN;

function getResult(f: FixtureDTO, teamId: number): 'W' | 'D' | 'L' | null {
  if (!STATUS_FINISHED.includes(f.status)) return null;
  const isHome = f.homeTeam.id === teamId;
  const own = isHome ? (f.homeScore ?? 0) : (f.awayScore ?? 0);
  const opp = isHome ? (f.awayScore ?? 0) : (f.homeScore ?? 0);
  if (own > opp) return 'W';
  if (own < opp) return 'L';
  return 'D';
}

export default async function EquipoPage({ params }: Props) {
  const { slug } = await params;
  const team = await getTeamBySlug(slug);
  if (!team || !team.hasPage) notFound();

  const leagueId = await getTeamLeagueId(team.id, CURRENT_SEASON);
  const isLP = leagueId === LEAGUE_LP;
  const isPN = leagueId === LEAGUE_PN;

  const [fixtures, standings, scorers] = await Promise.all([
    getFixturesByTeam(team.id, CURRENT_SEASON, 10),
    leagueId ? getStandings(leagueId, CURRENT_SEASON, 'General') : Promise.resolve([]),
    isLP
      ? getTopScorersByTeam(team.id, LEAGUE_LP, CURRENT_SEASON, 5)
      : Promise.resolve([]),
  ]);

  const leagueName = isLP
    ? 'Liga Profesional'
    : isPN
    ? 'Primera Nacional'
    : null;

  const leagueHref = isLP
    ? '/liga-profesional/tabla'
    : isPN
    ? '/primera-nacional/tabla'
    : null;

  const teamRow = standings.find((s) => s.teamId === team.id);

  // Split fixtures into recent (finished) and upcoming
  const finished = fixtures
    .filter((f) => STATUS_FINISHED.includes(f.status))
    .sort((a, b) => b.timestampUtc - a.timestampUtc)
    .slice(0, 5);

  const upcoming = fixtures
    .filter((f) => !STATUS_FINISHED.includes(f.status))
    .sort((a, b) => a.timestampUtc - b.timestampUtc)
    .slice(0, 5);

  return (
    <TwoColumnLayout sidebar={<Sidebar variant="team" teamId={team.id} teamLeagueId={leagueId ?? undefined} />}>
      <Breadcrumbs
        items={[
          { label: 'Equipos' },
          { label: team.nameEs },
        ]}
      />

      {/* Team header */}
      <div className="bg-white rounded-xl border border-line p-5 mb-4">
        <div className="flex items-center gap-4">
          {team.logoUrl ? (
            <Image
              src={team.logoUrl}
              alt={team.nameEs}
              width={64}
              height={64}
              className="w-16 h-16 object-contain shrink-0"
            />
          ) : (
            <div className="w-16 h-16 rounded-xl bg-surface-2 flex items-center justify-center text-2xl font-bold text-muted shrink-0">
              {team.nameEs.charAt(0)}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-ink">{team.nameEs}</h1>
            {leagueName && leagueHref && (
              <Link href={leagueHref} className="text-sm text-brand hover:underline">
                {leagueName}
              </Link>
            )}
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1">
              {team.venueName && (
                <span className="text-xs text-muted">{team.venueName}</span>
              )}
              {team.city && (
                <span className="text-xs text-muted">{team.city}</span>
              )}
              {team.founded && (
                <span className="text-xs text-muted">Fundado {team.founded}</span>
              )}
            </div>
          </div>
        </div>

        {/* Stats mini row */}
        {teamRow && (
          <div className="mt-4 pt-4 border-t border-line grid grid-cols-4 gap-2 text-center">
            <div>
              <p className="text-xs text-muted">Pos.</p>
              <p className="text-lg font-bold text-ink tabular-nums">#{teamRow.rank}</p>
            </div>
            <div>
              <p className="text-xs text-muted">Pts</p>
              <p className="text-lg font-bold text-ink tabular-nums">{teamRow.points}</p>
            </div>
            <div>
              <p className="text-xs text-muted">PJ</p>
              <p className="text-lg font-bold text-ink tabular-nums">{teamRow.played}</p>
            </div>
            <div>
              <p className="text-xs text-muted">DG</p>
              <p className={`text-lg font-bold tabular-nums ${
                teamRow.goalsDiff > 0 ? 'text-win' : teamRow.goalsDiff < 0 ? 'text-live' : 'text-ink'
              }`}>
                {teamRow.goalsDiff > 0 ? '+' : ''}{teamRow.goalsDiff}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Upcoming fixtures */}
      {upcoming.length > 0 && (
        <section className="mb-4">
          <h2 className="text-sm font-semibold text-ink mb-2">Próximos partidos</h2>
          <div className="space-y-2">
            {upcoming.map((f) => (
              <MatchCard key={f.id} fixture={f} showLeague />
            ))}
          </div>
        </section>
      )}

      {/* Recent results */}
      {finished.length > 0 && (
        <section className="mb-4">
          <h2 className="text-sm font-semibold text-ink mb-2">Últimos resultados</h2>
          <div className="space-y-2">
            {finished.map((f) => {
              const result = getResult(f, team.id);
              return (
                <div key={f.id} className="flex items-center gap-2">
                  {result && (
                    <span className={`shrink-0 w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center ${
                      result === 'W' ? 'bg-win-bg text-win' :
                      result === 'L' ? 'bg-live-bg text-live' :
                      'bg-surface-2 text-muted'
                    }`}>
                      {result === 'W' ? 'G' : result === 'L' ? 'P' : 'E'}
                    </span>
                  )}
                  <div className="flex-1 min-w-0">
                    <MatchCard fixture={f} compact />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Top scorers (LP only) */}
      {isLP && scorers.length > 0 && (
        <section className="mb-4">
          <h2 className="text-sm font-semibold text-ink mb-2">Goleadores del equipo</h2>
          <div className="bg-white rounded-xl border border-line overflow-hidden">
            {scorers.map((s, i) => (
              <div
                key={s.playerId}
                className={`flex items-center gap-3 px-4 py-2.5 ${
                  i < scorers.length - 1 ? 'border-b border-line' : ''
                }`}
              >
                <span className="w-4 text-xs text-muted tabular-nums shrink-0">{i + 1}</span>
                {s.playerPhoto ? (
                  <Image
                    src={s.playerPhoto}
                    alt={s.playerName}
                    width={28}
                    height={28}
                    className="w-7 h-7 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-surface-2 shrink-0" />
                )}
                <span className="flex-1 text-sm text-ink truncate">{s.playerName}</span>
                <span className="text-sm font-bold text-ink tabular-nums shrink-0">
                  {s.goals} gol{s.goals !== 1 ? 'es' : ''}
                </span>
                {s.assists > 0 && (
                  <span className="text-xs text-muted tabular-nums shrink-0 ml-2">
                    {s.assists} asist.
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Full standings (PN only shows compact, LP shows full) */}
      {standings.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-ink">Tabla de posiciones</h2>
            {leagueHref && (
              <Link href={leagueHref} className="text-xs text-brand hover:underline">
                Ver completa
              </Link>
            )}
          </div>
          <StandingsTable rows={standings} highlightTeamId={team.id} />
        </section>
      )}
    </TwoColumnLayout>
  );
}
