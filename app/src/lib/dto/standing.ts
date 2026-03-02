export interface StandingRowDTO {
  rank: number;
  teamId: number;
  teamName: string;
  teamNameEs: string;
  teamSlug: string;
  teamLogo: string | null;
  groupName: string | null;
  played: number;
  win: number;
  draw: number;
  lose: number;
  goalsFor: number;
  goalsAgainst: number;
  goalsDiff: number;
  points: number;
  form: string | null;  // e.g. "WDLWW"
  description: string | null;
  zone: 'promotion' | 'relegation' | 'playoff' | null;
}

export interface PromediosRowDTO {
  rank: number;
  teamId: number;
  teamName: string;
  teamNameEs: string;
  teamSlug: string;
  teamLogo: string | null;
  points: number;
  matchesPlayed: number;
  average: number;       // points / matchesPlayed, 4 decimals
  season2023: number | null;
  season2024: number | null;
  season2025: number | null;
  inDanger: boolean;
}
