import type { Metadata } from 'next';
import { getLiveFixtures, getFixturesByDate } from '@/lib/db/queries/fixtures';
import { FixtureList } from '@/components/fixture/FixtureList';
import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { Sidebar } from '@/components/layout/Sidebar';
import { REVALIDATE, STATUS_SCHEDULED } from '@/lib/constants';

export const revalidate = REVALIDATE.LIVE;

function arToday(): string {
  const now = new Date();
  const ar = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  return ar.toISOString().slice(0, 10);
}

export const metadata: Metadata = {
  title: 'En Vivo',
  description:
    'Partidos de fútbol argentino en vivo ahora mismo. Resultados en tiempo real de Liga Profesional, Copa Argentina y más.',
};

export default async function EnVivoPage() {
  const liveFixtures = await getLiveFixtures();
  const hasLive = liveFixtures.length > 0;

  // When no live matches, show today's upcoming scheduled fixtures
  const upcomingFixtures = hasLive
    ? []
    : (await getFixturesByDate(arToday())).filter((f) => STATUS_SCHEDULED.includes(f.status));

  return (
    <TwoColumnLayout sidebar={<Sidebar variant="default" />}>
      <div className="mb-4 flex items-center gap-2">
        <span
          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
            hasLive ? 'bg-live animate-pulse' : 'bg-line-strong'
          }`}
        />
        <h1 className="text-lg font-bold text-ink">En Vivo</h1>
        {hasLive && (
          <span className="text-xs font-medium text-live">
            {liveFixtures.length} {liveFixtures.length === 1 ? 'partido' : 'partidos'}
          </span>
        )}
      </div>

      {hasLive ? (
        <FixtureList fixtures={liveFixtures} />
      ) : (
        <div className="space-y-6">
          <div className="bg-surface rounded-xl border border-line p-6 text-center">
            <p className="text-sm font-medium text-ink">Sin partidos en vivo ahora</p>
            <p className="text-xs text-muted mt-1">
              La página se actualiza automáticamente cada minuto
            </p>
          </div>
          {upcomingFixtures.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">
                Próximos partidos de hoy
              </h2>
              <FixtureList fixtures={upcomingFixtures} />
            </div>
          )}
        </div>
      )}
    </TwoColumnLayout>
  );
}
