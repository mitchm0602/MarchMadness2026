export type TeamRecord = {
  team: string;
  conference: string;
  wins: number;
  losses: number;
  sor: number;
  sos: number;
  ncsos: number;
  qualityWins: number;
  offense: number;
  defense: number;
  tempo: number;
};

export type OddsRecord = {
  id: string;
  homeTeam: string;
  awayTeam: string;
  spread: string;
  total: number;
  moneyline: string;
  gameTime: string;
  book: string;
};

export type Projection = {
  favorite: string;
  underdog: string;
  projectedSpread: number;
  projectedTotal: number;
  projectedScoreFavorite: number;
  projectedScoreUnderdog: number;
  edgeSummary: string;
};
