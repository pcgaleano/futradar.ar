import type { FixtureLineupDTO, LineupPlayerDTO } from '@/lib/dto/event';

interface Props {
  lineups: FixtureLineupDTO[];
}

function PlayerRow({ player }: { player: LineupPlayerDTO }) {
  const posColor: Record<string, string> = {
    G: 'text-yellow-600 bg-yellow-50',
    D: 'text-blue-600 bg-blue-50',
    M: 'text-green-600 bg-green-50',
    F: 'text-red-600 bg-red-50',
  };
  const colorClass = player.pos ? (posColor[player.pos] ?? 'text-muted bg-surface-2') : 'text-muted bg-surface-2';

  return (
    <div className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-surface-2 transition-colors">
      <span className="w-5 text-center text-[11px] text-muted tabular-nums shrink-0">
        {player.number || ''}
      </span>
      {player.pos && (
        <span className={`text-[9px] font-bold px-1 py-0.5 rounded uppercase ${colorClass} shrink-0`}>
          {player.pos}
        </span>
      )}
      <span className="text-xs text-ink truncate flex-1">{player.playerName}</span>
    </div>
  );
}

function LineupSide({ lineup }: { lineup: FixtureLineupDTO }) {
  const starters = lineup.players.filter((p) => !p.isSubstitute);
  const subs = lineup.players.filter((p) => p.isSubstitute);

  return (
    <div className="min-w-0">
      <div className="px-2 py-1.5 border-b border-line mb-1">
        <p className="text-xs font-semibold text-ink truncate">{lineup.teamName}</p>
        {lineup.formation && (
          <p className="text-[11px] text-muted">{lineup.formation}</p>
        )}
      </div>

      <div className="space-y-0.5">
        {starters.map((p) => (
          <PlayerRow key={p.playerId || p.playerName} player={p} />
        ))}
      </div>

      {subs.length > 0 && (
        <>
          <div className="px-2 py-1.5 mt-2 border-t border-line">
            <p className="text-[10px] font-semibold text-muted uppercase tracking-wide">Suplentes</p>
          </div>
          <div className="space-y-0.5">
            {subs.map((p) => (
              <PlayerRow key={p.playerId || p.playerName} player={p} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function FixtureLineups({ lineups }: Props) {
  if (lineups.length === 0) {
    return (
      <div className="py-6 text-center text-sm text-muted">
        Sin alineaciones disponibles.
      </div>
    );
  }

  const [home, away] = lineups;

  return (
    <div className="grid grid-cols-2 gap-0 divide-x divide-line">
      {home && <LineupSide lineup={home} />}
      {away && <LineupSide lineup={away} />}
    </div>
  );
}
