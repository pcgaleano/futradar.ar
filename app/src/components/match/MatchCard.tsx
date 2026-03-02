import Image from 'next/image';
import Link from 'next/link';
import type { FixtureDTO } from '@/lib/dto/fixture';
import { STATUS_LIVE, STATUS_FINISHED } from '@/lib/constants';
import { fixtureSlug } from '@/lib/slugs';

interface Props {
  fixture: FixtureDTO;
  compact?: boolean;
  showLeague?: boolean;
}

function TeamLogo({ url, name, size }: { url: string | null; name: string; size: number }) {
  if (!url) {
    return (
      <div
        style={{ width: size, height: size }}
        className="rounded-full bg-surface-2 flex items-center justify-center text-[10px] font-bold text-muted shrink-0"
        aria-label={name}
      >
        {name.charAt(0)}
      </div>
    );
  }
  return (
    <Image
      src={url}
      alt={name}
      width={size}
      height={size}
      className="object-contain shrink-0"
      style={{ width: size, height: size }}
    />
  );
}

// Badge shown BELOW the score/time in the center block
function StatusBadge({ fixture: f }: { fixture: FixtureDTO }) {
  const { status, elapsed } = f;

  if (status === 'HT') {
    return (
      <span className="text-xs font-semibold text-warn bg-warn-bg px-1.5 py-0.5 rounded-full">
        MT
      </span>
    );
  }

  if (status === 'BT') {
    return (
      <span className="text-xs font-semibold text-warn bg-warn-bg px-1.5 py-0.5 rounded-full">
        Desc.
      </span>
    );
  }

  if (STATUS_LIVE.includes(status)) {
    return (
      <span className="flex items-center gap-1 text-xs font-semibold text-live">
        <span className="animate-pulse w-1.5 h-1.5 rounded-full bg-live shrink-0" aria-hidden="true" />
        {elapsed ? `${elapsed}'` : 'En curso'}
      </span>
    );
  }

  if (STATUS_FINISHED.includes(status)) {
    const labels: Record<string, string> = { FT: 'FT', AET: 'AET', PEN: 'PEN' };
    return (
      <span className="text-xs font-medium text-muted">{labels[status] ?? status}</span>
    );
  }

  const postponedLabels: Record<string, string> = {
    PST: 'Postergado',
    CANC: 'Cancelado',
    SUSP: 'Suspendido',
    ABD: 'Abandonado',
    INT: 'Interrumpido',
  };
  if (postponedLabels[status]) {
    return (
      <span className="text-xs font-medium text-warn">{postponedLabels[status]}</span>
    );
  }

  // NS / TBD — time is displayed separately in the center block
  return null;
}

const POSTPONED = new Set(['PST', 'CANC', 'SUSP', 'ABD', 'INT']);

export function MatchCard({ fixture: f, compact = false, showLeague = false }: Props) {
  const href = `/partido/${fixtureSlug(f.id, f.homeTeam.slug, f.awayTeam.slug)}`;
  const isLive = STATUS_LIVE.includes(f.status);
  const isFinished = STATUS_FINISHED.includes(f.status);
  const showScore = isLive || isFinished;
  const isScheduled = !showScore && !POSTPONED.has(f.status);

  // ── Compact variant ───────────────────────────────────────────────────────
  if (compact) {
    return (
      <Link
        href={href}
        className="flex items-center gap-2 px-3 py-2.5 bg-white rounded-lg border border-line hover:shadow-sm hover:border-line-strong transition-all duration-150"
      >
        <TeamLogo url={f.homeTeam.logoUrl} name={f.homeTeam.nameEs} size={22} />
        <span className="text-xs text-ink font-medium truncate flex-1">{f.homeTeam.nameEs}</span>

        <div className="flex flex-col items-center shrink-0 mx-1 min-w-[40px]">
          {showScore ? (
            <span className="text-sm font-bold text-ink tabular-nums">
              {f.homeScore ?? 0} – {f.awayScore ?? 0}
            </span>
          ) : (
            <span className="text-xs font-semibold text-brand tabular-nums">
              {isScheduled && f.time ? f.time : 'vs'}
            </span>
          )}
          {isLive && (
            <span className="text-[10px] text-live font-semibold tabular-nums">
              {f.elapsed ? `${f.elapsed}′` : ''}
            </span>
          )}
          {f.status === 'HT' && (
            <span className="text-[10px] text-warn font-semibold">MT</span>
          )}
        </div>

        <span className="text-xs text-ink font-medium truncate flex-1 text-right">{f.awayTeam.nameEs}</span>
        <TeamLogo url={f.awayTeam.logoUrl} name={f.awayTeam.nameEs} size={22} />
      </Link>
    );
  }

  // ── Default variant ───────────────────────────────────────────────────────
  return (
    <Link
      href={href}
      className={`block rounded-xl border p-4 transition-all duration-150 hover:shadow-md ${
        isLive
          ? 'bg-[#fff8f8] border-red-100 hover:border-red-200'
          : 'bg-white border-line hover:border-line-strong'
      }`}
    >
      {showLeague && (
        <p className="text-xs text-muted mb-3">{f.leagueName} · {f.round}</p>
      )}

      <div className="flex items-center gap-2">
        {/* Home team */}
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <TeamLogo url={f.homeTeam.logoUrl} name={f.homeTeam.nameEs} size={32} />
          <span className="text-sm font-semibold text-ink truncate">{f.homeTeam.nameEs}</span>
        </div>

        {/* Center: score or time */}
        <div className="flex flex-col items-center gap-0.5 shrink-0 min-w-[72px]">
          {showScore ? (
            <>
              <div className="flex items-center">
                <span className={`text-xl font-bold tabular-nums w-8 text-center ${isFinished ? 'text-muted' : 'text-ink'}`}>
                  {f.homeScore ?? 0}
                </span>
                <span className="text-sm text-subtle mx-0.5">–</span>
                <span className={`text-xl font-bold tabular-nums w-8 text-center ${isFinished ? 'text-muted' : 'text-ink'}`}>
                  {f.awayScore ?? 0}
                </span>
              </div>
              <StatusBadge fixture={f} />
            </>
          ) : isScheduled ? (
            <span className="text-sm font-bold text-brand tabular-nums">
              {f.time ?? '—'}
            </span>
          ) : (
            <StatusBadge fixture={f} />
          )}
        </div>

        {/* Away team */}
        <div className="flex items-center gap-2.5 flex-1 min-w-0 flex-row-reverse">
          <TeamLogo url={f.awayTeam.logoUrl} name={f.awayTeam.nameEs} size={32} />
          <span className="text-sm font-semibold text-ink truncate text-right">{f.awayTeam.nameEs}</span>
        </div>
      </div>

      {/* Venue */}
      {f.venue && !isLive && (
        <p className="mt-2 text-[11px] text-subtle text-center truncate">{f.venue}</p>
      )}
    </Link>
  );
}
