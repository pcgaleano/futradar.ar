import type { Metadata } from 'next';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { getFixturesByDate } from '@/lib/db/queries/fixtures';
import { HoyClient } from '@/components/fixture/HoyClient';
import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { Sidebar } from '@/components/layout/Sidebar';
import { REVALIDATE } from '@/lib/constants';

export const revalidate = REVALIDATE.LIVE;

function arNow(): Date {
  const now = new Date();
  return new Date(now.getTime() - 3 * 60 * 60 * 1000);
}

function arToday(): string {
  return arNow().toISOString().slice(0, 10);
}

export const metadata: Metadata = {
  title: 'Partidos de Hoy',
  description:
    'Todos los partidos de fútbol argentino de hoy. Resultados en vivo, fixtures y marcadores del día.',
};

export default async function HoyPage() {
  const today = arToday();
  const fixtures = await getFixturesByDate(today);

  const arDate = arNow();
  const raw = format(arDate, "EEEE d 'de' MMMM", { locale: es });
  const dateLabel = raw.charAt(0).toUpperCase() + raw.slice(1);

  return (
    <TwoColumnLayout sidebar={<Sidebar variant="default" />}>
      <div className="mb-4">
        <h1 className="text-lg font-bold text-ink">Partidos de hoy</h1>
        <p className="text-xs text-muted mt-0.5">{dateLabel}</p>
      </div>

      {fixtures.length === 0 ? (
        <div className="py-12 text-center text-sm text-muted">
          No hay partidos programados para hoy.
        </div>
      ) : (
        <HoyClient fixtures={fixtures} />
      )}
    </TwoColumnLayout>
  );
}
