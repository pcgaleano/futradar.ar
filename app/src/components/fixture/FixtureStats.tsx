import type { FixtureStatDTO } from '@/lib/dto/event';
import type { TeamMiniDTO } from '@/lib/dto/team';

interface Props {
  stats: FixtureStatDTO[];
  homeTeam: TeamMiniDTO;
  awayTeam: TeamMiniDTO;
}

const STAT_LABELS: Record<string, string> = {
  'Ball Possession': 'Posesión',
  'Shots on Goal': 'Remates al arco',
  'Total Shots': 'Remates totales',
  'Blocked Shots': 'Remates bloqueados',
  'Fouls': 'Faltas',
  'Corner Kicks': 'Córners',
  'Offsides': 'Fuera de lugar',
  'Yellow Cards': 'Tarjetas amarillas',
  'Red Cards': 'Tarjetas rojas',
  'Goalkeeper Saves': 'Atajadas',
  'Total passes': 'Pases totales',
  'Passes accurate': 'Pases precisos',
  'expected_goals': 'Goles esperados (xG)',
};

const STAT_ORDER = [
  'Ball Possession',
  'Shots on Goal',
  'Total Shots',
  'Fouls',
  'Corner Kicks',
  'Offsides',
  'Yellow Cards',
  'Goalkeeper Saves',
  'Total passes',
  'expected_goals',
];

function parseValue(v: string | null): number {
  if (!v) return 0;
  const cleaned = v.replace('%', '').replace(',', '.');
  return parseFloat(cleaned) || 0;
}

function StatRow({
  label,
  homeVal,
  awayVal,
  isPercent,
}: {
  label: string;
  homeVal: string;
  awayVal: string;
  isPercent: boolean;
}) {
  const hNum = parseValue(homeVal);
  const aNum = parseValue(awayVal);
  const total = hNum + aNum;

  const homePct = total > 0 ? Math.round((hNum / total) * 100) : 50;
  const awayPct = 100 - homePct;

  return (
    <div className="px-3 py-2">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-semibold text-ink tabular-nums">
          {isPercent ? homeVal : Math.round(hNum)}
        </span>
        <span className="text-[11px] text-muted">{label}</span>
        <span className="text-sm font-semibold text-ink tabular-nums">
          {isPercent ? awayVal : Math.round(aNum)}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden flex">
        <div
          className="h-full bg-brand rounded-l-full transition-all duration-300"
          style={{ width: `${homePct}%` }}
        />
        <div
          className="h-full bg-line-strong rounded-r-full transition-all duration-300"
          style={{ width: `${awayPct}%` }}
        />
      </div>
    </div>
  );
}

export function FixtureStats({ stats, homeTeam, awayTeam }: Props) {
  if (stats.length === 0) {
    return (
      <div className="py-6 text-center text-sm text-muted">
        Sin estadísticas disponibles.
      </div>
    );
  }

  // Index stats by teamId + type
  const byTeam: Record<number, Record<string, string>> = {};
  for (const s of stats) {
    if (!byTeam[s.teamId]) byTeam[s.teamId] = {};
    byTeam[s.teamId][s.type] = s.value ?? '0';
  }

  const homeStats = byTeam[homeTeam.id] ?? {};
  const awayStats = byTeam[awayTeam.id] ?? {};

  // Only show stats that both teams have
  const available = STAT_ORDER.filter(
    (key) => homeStats[key] !== undefined || awayStats[key] !== undefined
  );

  if (available.length === 0) {
    return (
      <div className="py-6 text-center text-sm text-muted">
        Sin estadísticas disponibles.
      </div>
    );
  }

  return (
    <div className="divide-y divide-line">
      {available.map((key) => (
        <StatRow
          key={key}
          label={STAT_LABELS[key] ?? key}
          homeVal={homeStats[key] ?? '0'}
          awayVal={awayStats[key] ?? '0'}
          isPercent={key === 'Ball Possession'}
        />
      ))}
    </div>
  );
}
