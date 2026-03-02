import type { Metadata } from 'next';
import { getFixturesWeekByLeague } from '@/lib/db/queries/fixtures';
import { FixtureList } from '@/components/fixture/FixtureList';
import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { Sidebar } from '@/components/layout/Sidebar';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { LEAGUE, CURRENT_SEASON, REVALIDATE } from '@/lib/constants';

export const revalidate = REVALIDATE.FIXTURE;

export const metadata: Metadata = {
  title: 'Fixture · Liga Profesional Argentina 2026',
  description: `Fixture completo de la Liga Profesional Argentina ${CURRENT_SEASON}. Próximos partidos, resultados recientes y fechas de la temporada.`,
};

export default async function LigaProfesionalFixturePage() {
  const fixtures = await getFixturesWeekByLeague(LEAGUE.LP, CURRENT_SEASON);

  return (
    <TwoColumnLayout sidebar={<Sidebar variant="lp" />}>
      <Breadcrumbs
        items={[
          { label: 'Liga Profesional', href: '/liga-profesional' },
          { label: 'Fixture' },
        ]}
      />
      <div className="mb-4">
        <h1 className="text-lg font-bold text-ink">Fixture · Liga Profesional</h1>
        <p className="text-xs text-muted mt-0.5">Temporada {CURRENT_SEASON}</p>
      </div>

      {fixtures.length === 0 ? (
        <div className="py-12 text-center text-sm text-muted">
          No hay partidos disponibles en este período.
        </div>
      ) : (
        <FixtureList fixtures={fixtures} groupByDate />
      )}
    </TwoColumnLayout>
  );
}
