export type EventType = 'Goal' | 'Card' | 'subst' | 'Var';
export type CardDetail = 'Yellow Card' | 'Red Card' | 'Yellow Red Card';

export interface FixtureEventDTO {
  id: number;
  fixtureId: number;
  teamId: number;
  teamName: string;
  teamSlug: string;
  playerId: number | null;
  playerName: string | null;
  assistId: number | null;
  assistName: string | null;
  elapsed: number;
  elapsedExtra: number | null;
  type: EventType;
  detail: string;
  comments: string | null;
}

export interface FixtureStatDTO {
  teamId: number;
  type: string;      // "Shots on Goal", "Ball Possession", "Total passes", etc.
  value: string | null;  // "5", "55%", "1.23"
}

export interface LineupPlayerDTO {
  playerId: number;
  playerName: string;
  number: number;
  pos: string | null;    // G, D, M, F
  grid: string | null;   // "1:1" (row:col)
  isSubstitute: boolean;
}

export interface FixtureLineupDTO {
  teamId: number;
  teamName: string;
  formation: string | null;  // "4-3-3"
  players: LineupPlayerDTO[];
}
