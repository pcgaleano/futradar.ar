import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getFixtureById, getH2HFixtures } from '@/lib/db/queries/fixtures';
import { getFixtureEvents, getFixtureStats, getFixtureLineups } from '@/lib/db/queries/events';
import { FixtureEvents } from '@/components/fixture/FixtureEvents';
import { FixtureStats } from '@/components/fixture/FixtureStats';
import { FixtureLineups } from '@/components/fixture/FixtureLineups';
import { MatchCard } from '@/components/match/MatchCard';
import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { Sidebar } from '@/components/layout/Sidebar';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { fixtureIdFromSlug } from '@/lib/slugs';
import { STATUS_LIVE, STATUS_FINISHED, REVALIDATE } from '@/lib/constants';

export const revalidate = REVALIDATE.MATCH;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let fixtureId: number;
  try {
    fixtureId = fixtureIdFromSlug(slug);
  } catch {
    return { title: 'Partido no encontrado' };
  }
  const fixture = await getFixtureById(fixtureId);
  if (!fixture) return { title: 'Partido no encontrado' };

  const score = STATUS_FINISHED.includes(fixture.status) || STATUS_LIVE.includes(fixture.status)
    ? `${fixture.homeScore ?? 0}-${fixture.awayScore ?? 0} · `
    : '';

  return {
    title: `${fixture.homeTeam.nameEs} vs ${fixture.awayTeam.nameEs} · ${score}${fixture.leagueName}`,
    description: `Partido ${fixture.homeTeam.nameEs} vs ${fixture.awayTeam.nameEs}. ${fixture.leagueName} ${fixture.season} · ${fixture.round}.`,
  };
}

function ScoreDisplay({
  homeScore,
  awayScore,
  htHome,
  htAway,
  status,
  elapsed,
}: {
  homeScore: number | null;
  awayScore: number | null;
  htHome: number | null;
  htAway: number | null;
  status: string;
  elapsed: number | null;
}) {
  const isLive = STATUS_LIVE.includes(status);
  const isFinished = STATUS_FINISHED.includes(status);
  const showScore = isLive || isFinished;

  if (!showScore) {
    return <span className="text-3xl font-bold text-muted">vs</span>;
  }

  return (
    <div className="text-center">
      <div className="flex items-center gap-2">
        <span className="text-4xl font-bold text-ink tabular-nums">{homeScore ?? 0}</span>
        <span className="text-2xl font-light text-muted">:</span>
        <span className="text-4xl font-bold text-ink tabular-nums">{awayScore ?? 0}</span>
      </div>
      {isFinished && htHome !== null && htAway !== null && (
        <p className="text-xs text-muted mt-1">(MT: {htHome}-{htAway})</p>
      )}
      {isLive && elapsed && (
        <div className="flex items-center justify-center gap-1 mt-1">
          <span className="animate-pulse w-1.5 h-1.5 rounded-full bg-live" />
          <span className="text-xs font-medium text-live">{elapsed}'</span>
        </div>
      )}
      {status === 'HT' && (
        <p className="text-xs font-semibold text-warn mt-1">Medio tiempo</p>
      )}
      {status === 'AET' && (
        <p className="text-xs text-muted mt-1">Prórroga</p>
      )}
      {status === 'PEN' && (
        <p className="text-xs text-muted mt-1">Penales</p>
      )}
    </div>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-line overflow-hidden">
      <div className="px-4 py-3 border-b border-line bg-surface">
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
      </div>
      {children}
    </div>
  );
}

const STATUS_LABELS: Record<string, string> = {
  NS: 'No iniciado', TBD: 'A confirmar',
  FT: 'Finalizado', AET: 'Finalizado (PE)', PEN: 'Finalizado (PEN)',
  PST: 'Postergado', CANC: 'Cancelado', ABD: 'Abandonado', SUSP: 'Suspendido',
};

export default async function PartidoPage({ params }: Props) {
  const { slug } = await params;

  let fixtureId: number;
  try {
    fixtureId = fixtureIdFromSlug(slug);
  } catch {
    notFound();
  }

  const fixture = await getFixtureById(fixtureId);
  if (!fixture) notFound();

  const isLive = STATUS_LIVE.includes(fixture.status);
  const isFinished = STATUS_FINISHED.includes(fixture.status);
  const hasScore = isLive || isFinished;

  const [events, stats, lineups, h2hFixtures] = await Promise.all([
    hasScore ? getFixtureEvents(fixtureId) : Promise.resolve([]),
    hasScore ? getFixtureStats(fixtureId) : Promise.resolve([]),
    hasScore ? getFixtureLineups(fixtureId) : Promise.resolve([]),
    getH2HFixtures(fixture.homeTeam.id, fixture.awayTeam.id, 5),
  ]);

  const h2hFinished = h2hFixtures.filter((f) =>
    STATUS_FINISHED.includes(f.status) && f.id !== fixtureId
  );

  const statusLabel = STATUS_LABELS[fixture.status] ?? fixture.status;

  return (
    <TwoColumnLayout sidebar={<Sidebar variant="default" />}>
      <Breadcrumbs
        items={[
          { label: fixture.leagueName, href: `/${fixture.leagueSlug}` },
          { label: `${fixture.homeTeam.nameEs} vs ${fixture.awayTeam.nameEs}` },
        ]}
      />

      {/* Match header */}
      <div className="bg-white rounded-xl border border-line p-5 mb-4">
        <div className="text-center mb-4">
          <p className="text-xs text-muted">{fixture.leagueName} · {fixture.round}</p>
          <p className="text-xs text-muted mt-0.5">
            {fixture.date && new Date(fixture.date + 'T00:00:00').toLocaleDateString('es-AR', {
              weekday: 'long', day: 'numeric', month: 'long',
            })}
            {fixture.time && ` · ${fixture.time}hs`}
          </p>
          <p className="text-xs font-medium mt-1">
            {isLive ? (
              <span className="text-live">{statusLabel}</span>
            ) : isFinished ? (
              <span className="text-muted">{statusLabel}</span>
            ) : (
              <span className="text-muted">{statusLabel}</span>
            )}
          </p>
        </div>

        {/* Teams + score */}
        <div className="flex items-center justify-between gap-3">
          {/* Home team */}
          <Link
            href={`/equipos/${fixture.homeTeam.slug}`}
            className="flex flex-col items-center gap-1.5 flex-1 min-w-0 group"
          >
            {fixture.homeTeam.logoUrl ? (
              <Image
                src={fixture.homeTeam.logoUrl}
                alt={fixture.homeTeam.nameEs}
                width={56}
                height={56}
                className="w-14 h-14 object-contain"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-surface-2 flex items-center justify-center text-xl font-bold text-muted">
                {fixture.homeTeam.nameEs.charAt(0)}
              </div>
            )}
            <span className="text-sm font-semibold text-ink text-center truncate w-full text-center group-hover:text-brand transition-colors">
              {fixture.homeTeam.nameEs}
            </span>
            <span className="text-[10px] text-muted">Local</span>
          </Link>

          {/* Score */}
          <ScoreDisplay
            homeScore={fixture.homeScore}
            awayScore={fixture.awayScore}
            htHome={fixture.homeHT}
            htAway={fixture.awayHT}
            status={fixture.status}
            elapsed={fixture.elapsed}
          />

          {/* Away team */}
          <Link
            href={`/equipos/${fixture.awayTeam.slug}`}
            className="flex flex-col items-center gap-1.5 flex-1 min-w-0 group"
          >
            {fixture.awayTeam.logoUrl ? (
              <Image
                src={fixture.awayTeam.logoUrl}
                alt={fixture.awayTeam.nameEs}
                width={56}
                height={56}
                className="w-14 h-14 object-contain"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-surface-2 flex items-center justify-center text-xl font-bold text-muted">
                {fixture.awayTeam.nameEs.charAt(0)}
              </div>
            )}
            <span className="text-sm font-semibold text-ink text-center truncate w-full text-center group-hover:text-brand transition-colors">
              {fixture.awayTeam.nameEs}
            </span>
            <span className="text-[10px] text-muted">Visitante</span>
          </Link>
        </div>

        {/* Venue */}
        {fixture.venue && (
          <p className="text-center text-xs text-muted mt-3">{fixture.venue}</p>
        )}
      </div>

      {/* Events */}
      {hasScore && (
        <div className="mb-4">
          <SectionCard title="Eventos">
            <FixtureEvents
              events={events}
              homeTeam={fixture.homeTeam}
              awayTeam={fixture.awayTeam}
            />
          </SectionCard>
        </div>
      )}

      {/* Stats */}
      {hasScore && stats.length > 0 && (
        <div className="mb-4">
          <SectionCard title="Estadísticas">
            <FixtureStats
              stats={stats}
              homeTeam={fixture.homeTeam}
              awayTeam={fixture.awayTeam}
            />
          </SectionCard>
        </div>
      )}

      {/* Lineups */}
      {hasScore && lineups.length > 0 && (
        <div className="mb-4">
          <SectionCard title="Alineaciones">
            <FixtureLineups lineups={lineups} />
          </SectionCard>
        </div>
      )}

      {/* H2H */}
      {h2hFinished.length > 0 && (
        <div className="mb-4">
          <SectionCard title="Historial de enfrentamientos">
            <div className="p-3 space-y-2">
              {h2hFinished.slice(0, 5).map((f) => (
                <MatchCard key={f.id} fixture={f} compact showLeague />
              ))}
            </div>
          </SectionCard>
        </div>
      )}
    </TwoColumnLayout>
  );
}
