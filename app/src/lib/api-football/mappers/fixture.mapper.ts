import { formatInTimeZone } from 'date-fns-tz';
import type { ApiFixtureResponse } from '../types';
import type { FixtureDTO, FixtureStatus } from '@/lib/dto/fixture';
import { LEAGUE_META } from '@/lib/constants';
import { toSlug } from '@/lib/slugs';

const AR_TZ = 'America/Argentina/Buenos_Aires';

export function mapFixture(raw: ApiFixtureResponse): FixtureDTO {
  const leagueMeta = LEAGUE_META[raw.league.id];
  const ts = raw.fixture.timestamp;
  const dateStr = ts ? formatInTimeZone(new Date(ts * 1000), AR_TZ, 'yyyy-MM-dd') : '';
  const timeStr = ts ? formatInTimeZone(new Date(ts * 1000), AR_TZ, 'HH:mm') : null;

  return {
    id: raw.fixture.id,
    leagueId: raw.league.id,
    leagueName: leagueMeta?.name ?? raw.league.name,
    leagueSlug: leagueMeta?.slug ?? toSlug(raw.league.name),
    season: raw.league.season ?? 0,
    round: raw.league.round ?? '',
    date: dateStr,
    time: timeStr,
    timestampUtc: ts,
    status: raw.fixture.status.short as FixtureStatus,
    statusShort: raw.fixture.status.short,
    elapsed: raw.fixture.status.elapsed,
    homeTeam: {
      id: raw.teams.home.id,
      name: raw.teams.home.name,
      nameEs: raw.teams.home.name,
      slug: toSlug(raw.teams.home.name),
      logoUrl: raw.teams.home.logo || null,
    },
    awayTeam: {
      id: raw.teams.away.id,
      name: raw.teams.away.name,
      nameEs: raw.teams.away.name,
      slug: toSlug(raw.teams.away.name),
      logoUrl: raw.teams.away.logo || null,
    },
    homeScore: raw.goals.home,
    awayScore: raw.goals.away,
    homeHT: raw.score.halftime.home,
    awayHT: raw.score.halftime.away,
    venue: raw.fixture.venue.name,
  };
}
