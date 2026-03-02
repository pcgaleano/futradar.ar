import type { Metadata } from 'next';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { getFixturesByDate } from '@/lib/db/queries/fixtures';
import { FixtureList } from '@/components/fixture/FixtureList';
import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { Sidebar } from '@/components/layout/Sidebar';
import { REVALIDATE, STATUS_LIVE } from '@/lib/constants';

export const revalidate = REVALIDATE.LIVE;

function arNow(): Date {
  const now = new Date();
  return new Date(now.getTime() - 3 * 60 * 60 * 1000);
}

function arToday(): string {
  return arNow().toISOString().slice(0, 10);
}

export const metadata: Metadata = {
  title: 'FutRadar - Fútbol Argentino en Vivo',
  description:
    'Resultados, tablas de posiciones, fixtures y estadísticas del fútbol argentino. Liga Profesional, Primera Nacional, Copa Argentina y más.',
};

export default async function HomePage() {
  const today = arToday();
  const fixtures = await getFixturesByDate(today);
  const liveCount = fixtures.filter((f) => STATUS_LIVE.includes(f.status)).length;

  const arDate = arNow();
  const raw = format(arDate, "EEEE, d 'de' MMMM", { locale: es });
  const dateLabel = raw.charAt(0).toUpperCase() + raw.slice(1);

  return (
    <TwoColumnLayout sidebar={<Sidebar variant="default" />}>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-base font-semibold text-ink">{dateLabel}</h1>
        {liveCount > 0 && (
          <span className="flex items-center gap-1.5 text-xs font-medium text-live">
            <span className="w-2 h-2 rounded-full bg-live animate-pulse" />
            {liveCount} en vivo
          </span>
        )}
      </div>

      {fixtures.length === 0 ? (
        <div className="py-12 text-center text-sm text-muted">
          No hay partidos programados para hoy.
        </div>
      ) : (
        <FixtureList fixtures={fixtures} />
      )}
    </TwoColumnLayout>
  );
}
