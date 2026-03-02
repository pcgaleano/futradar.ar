import Image from 'next/image';
import Link from 'next/link';
import type { StandingRowDTO } from '@/lib/dto/standing';

interface Props {
  rows: StandingRowDTO[];
  highlightTeamId?: number;
}

function FormChips({ form }: { form: string | null }) {
  if (!form) return <span className="text-xs text-muted">—</span>;

  const chars = form.slice(-5).split('');
  const colorMap: Record<string, string> = {
    W: 'bg-win',
    D: 'bg-line-strong',
    L: 'bg-live',
  };

  return (
    <div className="flex items-center gap-0.5" aria-label={`Forma: ${form.slice(-5)}`}>
      {chars.map((c, i) => (
        <span
          key={i}
          className={`w-2.5 h-2.5 rounded-sm ${colorMap[c] ?? 'bg-surface-2'}`}
          title={c === 'W' ? 'Victoria' : c === 'D' ? 'Empate' : 'Derrota'}
        />
      ))}
    </div>
  );
}

export function StandingsTable({ rows, highlightTeamId }: Props) {
  if (rows.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-line p-8 text-center text-sm text-muted">
        Sin datos disponibles. Los datos se cargan automáticamente.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-line overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[320px]">
          <thead>
            <tr className="bg-surface border-b border-line text-[11px] font-semibold text-muted uppercase tracking-wide">
              <th className="w-9 py-2.5 pl-4 pr-1 text-center">#</th>
              <th className="py-2.5 px-2 text-left">Equipo</th>
              <th className="py-2.5 px-2 text-center">Pts</th>
              <th className="py-2.5 px-2 text-center">PJ</th>
              <th className="hidden sm:table-cell py-2.5 px-2 text-center">G</th>
              <th className="hidden sm:table-cell py-2.5 px-2 text-center">E</th>
              <th className="hidden sm:table-cell py-2.5 px-2 text-center">P</th>
              <th className="hidden md:table-cell py-2.5 px-2 text-center">GF</th>
              <th className="hidden md:table-cell py-2.5 px-2 text-center">GC</th>
              <th className="hidden md:table-cell py-2.5 px-2 text-center">DG</th>
              <th className="py-2.5 px-2 pr-4 text-center">Forma</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const zoneBorderColor =
                row.zone === 'promotion'
                  ? 'border-l-win'
                  : row.zone === 'relegation'
                  ? 'border-l-live'
                  : row.zone === 'playoff'
                  ? 'border-l-warn'
                  : 'border-l-transparent';

              const zoneBg =
                row.zone === 'promotion'
                  ? 'bg-win-bg'
                  : row.zone === 'relegation'
                  ? 'bg-live-bg'
                  : row.zone === 'playoff'
                  ? 'bg-warn-bg'
                  : '';

              return (
                <tr
                  key={row.teamId}
                  className={`border-b border-line last:border-0 hover:bg-surface-2 transition-colors border-l-[3px] ${zoneBorderColor} ${
                    highlightTeamId === row.teamId ? 'bg-brand-soft font-semibold' : zoneBg
                  }`}
                >
                  <td className="py-2 pl-4 pr-1 text-center">
                    <span className="text-xs text-muted tabular-nums">{row.rank}</span>
                  </td>
                  <td className="py-2 px-2">
                    <Link
                      href={`/equipos/${row.teamSlug}`}
                      className="flex items-center gap-2 hover:text-brand transition-colors group"
                    >
                      {row.teamLogo ? (
                        <Image
                          src={row.teamLogo}
                          alt={row.teamNameEs}
                          width={20}
                          height={20}
                          className="w-5 h-5 object-contain shrink-0"
                        />
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-surface-2 shrink-0" />
                      )}
                      <span className="font-medium text-ink group-hover:text-brand text-sm truncate">
                        {row.teamNameEs}
                      </span>
                    </Link>
                  </td>
                  <td className="py-2 px-2 text-center">
                    <span className="font-bold text-ink tabular-nums">{row.points}</span>
                  </td>
                  <td className="py-2 px-2 text-center">
                    <span className="text-sm text-muted tabular-nums">{row.played}</span>
                  </td>
                  <td className="hidden sm:table-cell py-2 px-2 text-center">
                    <span className="text-sm text-muted tabular-nums">{row.win}</span>
                  </td>
                  <td className="hidden sm:table-cell py-2 px-2 text-center">
                    <span className="text-sm text-muted tabular-nums">{row.draw}</span>
                  </td>
                  <td className="hidden sm:table-cell py-2 px-2 text-center">
                    <span className="text-sm text-muted tabular-nums">{row.lose}</span>
                  </td>
                  <td className="hidden md:table-cell py-2 px-2 text-center">
                    <span className="text-sm text-muted tabular-nums">{row.goalsFor}</span>
                  </td>
                  <td className="hidden md:table-cell py-2 px-2 text-center">
                    <span className="text-sm text-muted tabular-nums">{row.goalsAgainst}</span>
                  </td>
                  <td className="hidden md:table-cell py-2 px-2 text-center">
                    <span
                      className={`text-sm tabular-nums font-medium ${
                        row.goalsDiff > 0
                          ? 'text-win'
                          : row.goalsDiff < 0
                          ? 'text-loss'
                          : 'text-muted'
                      }`}
                    >
                      {row.goalsDiff > 0 ? `+${row.goalsDiff}` : row.goalsDiff}
                    </span>
                  </td>
                  <td className="py-2 px-2 pr-4">
                    <div className="flex justify-center">
                      <FormChips form={row.form} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
