import type { FixtureEventDTO } from '@/lib/dto/event';
import type { TeamMiniDTO } from '@/lib/dto/team';

interface Props {
  events: FixtureEventDTO[];
  homeTeam: TeamMiniDTO;
  awayTeam: TeamMiniDTO;
}

function GoalIcon() {
  return (
    <span
      className="inline-block w-3.5 h-3.5 rounded-full bg-green-600 shrink-0"
      aria-hidden="true"
    />
  );
}

function CardIcon({ detail }: { detail: string }) {
  if (detail === 'Red Card' || detail === 'Yellow Red Card') {
    return <span className="inline-block w-2.5 h-3.5 rounded-[2px] bg-red-500 shrink-0" aria-hidden="true" />;
  }
  return <span className="inline-block w-2.5 h-3.5 rounded-[2px] bg-yellow-400 shrink-0" aria-hidden="true" />;
}

function SubIcon() {
  return <span className="text-[11px] text-green-600 font-bold shrink-0">↑</span>;
}

function EventDetail({ event, side }: { event: FixtureEventDTO; side: 'home' | 'away' }) {
  const isGoal = event.type === 'Goal';
  const isCard = event.type === 'Card';
  const isSub = event.type === 'subst';
  const isOwn = isGoal && event.detail === 'Own Goal';
  const isPen = isGoal && event.detail === 'Penalty';

  const name = event.playerName ?? '—';
  const assist = event.assistName;

  if (side === 'home') {
    return (
      <div className="flex items-start gap-1.5 justify-end text-right">
        <div className="min-w-0">
          <p className="text-xs text-ink leading-snug">
            {name}
            {isOwn && <span className="text-muted ml-1">(PP)</span>}
            {isPen && <span className="text-muted ml-1">(P)</span>}
          </p>
          {isSub && assist && (
            <p className="text-[10px] text-muted leading-snug">↓ {assist}</p>
          )}
          {isGoal && assist && !isOwn && (
            <p className="text-[10px] text-muted leading-snug">Asistencia: {assist}</p>
          )}
        </div>
        {isGoal && <GoalIcon />}
        {isCard && <CardIcon detail={event.detail} />}
        {isSub && <SubIcon />}
      </div>
    );
  }

  return (
    <div className="flex items-start gap-1.5 justify-start text-left">
      {isGoal && <GoalIcon />}
      {isCard && <CardIcon detail={event.detail} />}
      {isSub && <SubIcon />}
      <div className="min-w-0">
        <p className="text-xs text-ink leading-snug">
          {name}
          {isOwn && <span className="text-muted ml-1">(PP)</span>}
          {isPen && <span className="text-muted ml-1">(P)</span>}
        </p>
        {isSub && assist && (
          <p className="text-[10px] text-muted leading-snug">↓ {assist}</p>
        )}
        {isGoal && assist && !isOwn && (
          <p className="text-[10px] text-muted leading-snug">Asistencia: {assist}</p>
        )}
      </div>
    </div>
  );
}

export function FixtureEvents({ events, homeTeam, awayTeam }: Props) {
  if (events.length === 0) {
    return (
      <div className="py-6 text-center text-sm text-muted">
        Sin eventos registrados.
      </div>
    );
  }

  // Filter out VAR events for display
  const visible = events.filter((e) => e.type !== 'Var');

  return (
    <div className="space-y-0.5">
      {/* Header */}
      <div className="grid grid-cols-[1fr_auto_1fr] gap-2 px-3 py-1.5 border-b border-line mb-1">
        <p className="text-[11px] font-semibold text-muted uppercase tracking-wide truncate">{homeTeam.nameEs}</p>
        <p className="text-[11px] font-semibold text-muted uppercase tracking-wide text-center w-8">Min</p>
        <p className="text-[11px] font-semibold text-muted uppercase tracking-wide truncate text-right">{awayTeam.nameEs}</p>
      </div>

      {visible.map((event) => {
        const isHome = event.teamId === homeTeam.id;
        return (
          <div
            key={event.id}
            className="grid grid-cols-[1fr_auto_1fr] gap-2 items-start px-3 py-1.5 hover:bg-surface rounded-lg"
          >
            {/* Home side */}
            <div>
              {isHome && <EventDetail event={event} side="home" />}
            </div>

            {/* Minute */}
            <div className="w-8 text-center shrink-0">
              <span className="text-[11px] font-medium text-muted tabular-nums">
                {event.elapsed}
                {event.elapsedExtra ? `+${event.elapsedExtra}` : ''}'
              </span>
            </div>

            {/* Away side */}
            <div>
              {!isHome && <EventDetail event={event} side="away" />}
            </div>
          </div>
        );
      })}
    </div>
  );
}
