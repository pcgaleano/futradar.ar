/** Raw types from API-Football v3 responses */

export interface ApiResponse<T> {
  get: string;
  parameters: Record<string, string>;
  errors: string[] | Record<string, string>;
  results: number;
  paging: { current: number; total: number };
  response: T[];
}

export interface ApiTeam {
  id: number;
  name: string;
  code: string | null;
  country: string;
  founded: number | null;
  national: boolean;
  logo: string;
}

export interface ApiVenue {
  id: number | null;
  name: string | null;
  address: string | null;
  city: string | null;
  capacity: number | null;
  surface: string | null;
  image: string | null;
}

export interface ApiTeamResponse {
  team: ApiTeam;
  venue: ApiVenue;
}

export interface ApiLeague {
  id: number;
  name: string;
  type: string;
  logo: string;
  country?: string;
  season?: number;
  round?: string;
}

export interface ApiFixture {
  id: number;
  referee: string | null;
  timezone: string;
  date: string;    // ISO 8601
  timestamp: number;
  periods: { first: number | null; second: number | null };
  venue: { id: number | null; name: string | null; city: string | null };
  status: {
    long: string;
    short: string;
    elapsed: number | null;
    extra: number | null;
  };
}

export interface ApiScore {
  home: number | null;
  away: number | null;
}

export interface ApiFixtureResponse {
  fixture: ApiFixture;
  league: ApiLeague;
  teams: {
    home: ApiTeam & { winner: boolean | null };
    away: ApiTeam & { winner: boolean | null };
  };
  goals: ApiScore;
  score: {
    halftime: ApiScore;
    fulltime: ApiScore;
    extratime: ApiScore;
    penalty: ApiScore;
  };
}

export interface ApiStanding {
  rank: number;
  team: ApiTeam;
  points: number;
  goalsDiff: number;
  group: string;
  form: string | null;
  status: string;
  description: string | null;
  all: { played: number; win: number; draw: number; lose: number; goals: { for: number; against: number } };
  home: { played: number; win: number; draw: number; lose: number; goals: { for: number; against: number } };
  away: { played: number; win: number; draw: number; lose: number; goals: { for: number; against: number } };
  update: string;
}

export interface ApiStandingResponse {
  league: {
    id: number;
    name: string;
    country: string;
    logo: string;
    flag: string;
    season: number;
    standings: ApiStanding[][];
  };
}

export interface ApiPlayer {
  id: number;
  name: string;
  firstname: string;
  lastname: string;
  age: number;
  birth: { date: string | null; place: string | null; country: string | null };
  nationality: string | null;
  height: string | null;
  weight: string | null;
  injured: boolean;
  photo: string;
}

export interface ApiPlayerStats {
  team: ApiTeam;
  league: ApiLeague;
  games: { appearences: number; lineups: number; minutes: number; number: number | null; position: string; rating: string | null; captain: boolean };
  substitutes: { in: number; out: number; bench: number };
  shots: { total: number | null; on: number | null };
  goals: { total: number | null; conceded: number | null; assists: number | null; saves: number | null };
  passes: { total: number | null; key: number | null; accuracy: string | null };
  tackles: { total: number | null; blocks: number | null; interceptions: number | null };
  duels: { total: number | null; won: number | null };
  dribbles: { attempts: number | null; success: number | null; past: number | null };
  fouls: { drawn: number | null; committed: number | null };
  cards: { yellow: number; yellowred: number; red: number };
  penalty: { won: number | null; committed: number | null; scored: number; missed: number; saved: number | null };
}

export interface ApiTopScorerResponse {
  player: ApiPlayer;
  statistics: ApiPlayerStats[];
}

export interface ApiEventResponse {
  time: { elapsed: number; extra: number | null };
  team: ApiTeam;
  player: { id: number | null; name: string | null };
  assist: { id: number | null; name: string | null };
  type: string;
  detail: string;
  comments: string | null;
}

export interface ApiLineupPlayer {
  id: number;
  name: string;
  number: number;
  pos: string;
  grid: string | null;
}

export interface ApiLineupResponse {
  team: ApiTeam & { colors: unknown };
  formation: string;
  startXI: Array<{ player: ApiLineupPlayer }>;
  substitutes: Array<{ player: ApiLineupPlayer }>;
  coach: { id: number; name: string; photo: string };
}

export interface ApiStatResponse {
  team: ApiTeam;
  statistics: Array<{ type: string; value: string | number | null }>;
}
