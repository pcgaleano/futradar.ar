import type { Metadata } from 'next';
import { getStandings } from '@/lib/db/queries/standings';
import { StandingsTable } from '@/components/standings/StandingsTable';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { Sidebar } from '@/components/layout/Sidebar';
import { LEAGUE, CURRENT_SEASON, REVALIDATE } from '@/lib/constants';

export const revalidate = REVALIDATE.STANDINGS;

export const metadata: Metadata = {
  title: 'Tabla de Posiciones · Liga Profesional Argentina',
  description: `Tabla de posiciones de la Liga Profesional Argentina ${CURRENT_SEASON}. Puntos, partidos jugados, victorias, empates, derrotas y forma reciente.`,
};

export default async function LigaProfesionalTablaPage() {
  const standings = await getStandings(LEAGUE.LP, CURRENT_SEASON, 'General');

  return (
    <TwoColumnLayout sidebar={<Sidebar variant="lp" />}>
      <Breadcrumbs
        items={[
          { label: 'Liga Profesional', href: '/liga-profesional' },
          { label: 'Tabla de Posiciones' },
        ]}
      />
      <div className="mb-4">
        <h1 className="text-lg font-bold text-ink">Tabla de Posiciones</h1>
        <p className="text-xs text-muted mt-0.5">
          Liga Profesional Argentina · Temporada {CURRENT_SEASON}
        </p>
      </div>
      <StandingsTable rows={standings} />
    </TwoColumnLayout>
  );
}
