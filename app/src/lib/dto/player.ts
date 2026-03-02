export interface PlayerDTO {
  id: number;
  name: string;
  firstname: string | null;
  lastname: string | null;
  nationality: string | null;
  position: string | null;
  age: number | null;
  photoUrl: string | null;
  teamId: number | null;
  teamName: string | null;
  teamSlug: string | null;
}

export interface TopScorerDTO {
  rank: number;
  playerId: number;
  playerName: string;
  playerPhoto: string | null;
  teamId: number;
  teamName: string;
  teamSlug: string;
  teamLogo: string | null;
  goals: number;
  assists: number;
  yellowCards: number;
  redCards: number;
  appearances: number;
}
