export interface Team {
  id: number;
  name: string;
  image?: string;
}

export interface Standing {
  position: number;
  teamId: number;
  teamName: string;
  points: number;
  matchesPlayed: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalsDifference: number;
}

export interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeScore: number | null;
  awayScore: number | null;
  round: number;
}

export interface Championship {
  id: number;
  name: string;
  description?: string;
  teams: Team[];
  standings: Standing[];
  matches: Match[];
}

export type TabType = "about" | "standings" | "rounds";