import type { TeamMiniDTO } from './team';

export type FixtureStatus =
  | 'NS'    // Not Started
  | 'LIVE'  // In play (generic)
  | '1H'    // First Half
  | 'HT'    // Half Time
  | '2H'    // Second Half
  | 'ET'    // Extra Time
  | 'BT'    // Break Time (ET)
  | 'P'     // Penalties
  | 'FT'    // Full Time
  | 'AET'   // After Extra Time
  | 'PEN'   // After Penalties
  | 'PST'   // Postponed
  | 'CANC'  // Cancelled
  | 'ABD'   // Abandoned
  | 'SUSP'  // Suspended
  | 'TBD';  // Time To Be Defined

export interface FixtureDTO {
  id: number;
  leagueId: number;
  leagueName: string;
  leagueSlug: string;
  season: number;
  round: string;
  date: string;           // 'YYYY-MM-DD' (AR local)
  time: string | null;    // 'HH:mm' (AR local)
  timestampUtc: number;
  status: FixtureStatus;
  statusShort: string;
  elapsed: number | null; // minutes played
  homeTeam: TeamMiniDTO;
  awayTeam: TeamMiniDTO;
  homeScore: number | null;
  awayScore: number | null;
  homeHT: number | null;
  awayHT: number | null;
  venue: string | null;
}

export interface FixtureMiniDTO {
  id: number;
  date: string;
  time: string | null;
  status: FixtureStatus;
  elapsed: number | null;
  homeTeam: TeamMiniDTO;
  awayTeam: TeamMiniDTO;
  homeScore: number | null;
  awayScore: number | null;
}
