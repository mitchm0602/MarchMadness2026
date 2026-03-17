import { OddsRecord, Projection, TeamRecord } from '@/lib/types';

const rating = (team: TeamRecord) => {
  const winPct = team.wins / (team.wins + team.losses);
  return winPct * 40 + (101 - team.sor) * 0.18 + (101 - team.sos) * 0.12 + (101 - team.ncsos) * 0.04 + team.qualityWins * 1.5 + (team.offense - team.defense) * 0.45;
};

export const findTeam = (teams: TeamRecord[], name: string) => {
  const normalized = name.trim().toLowerCase();
  return teams.find((team) => team.team.toLowerCase() === normalized) ?? null;
};

export const findOddsForMatchup = (odds: OddsRecord[], teamA: string, teamB: string) => {
  const a = teamA.trim().toLowerCase();
  const b = teamB.trim().toLowerCase();
  return odds.find((game) => {
    const home = game.homeTeam.toLowerCase();
    const away = game.awayTeam.toLowerCase();
    return (home === a && away === b) || (home === b && away === a);
  }) ?? null;
};

export const projectMatchup = (teamA: TeamRecord, teamB: TeamRecord): Projection => {
  const ratingA = rating(teamA);
  const ratingB = rating(teamB);
  const spreadRaw = Number((ratingA - ratingB).toFixed(1));
  const favorite = spreadRaw >= 0 ? teamA : teamB;
  const underdog = spreadRaw >= 0 ? teamB : teamA;
  const favoriteRating = spreadRaw >= 0 ? ratingA : ratingB;
  const underdogRating = spreadRaw >= 0 ? ratingB : ratingA;
  const pace = (teamA.tempo + teamB.tempo) / 2;
  const baseTotal = teamA.offense + teamB.offense - ((teamA.defense + teamB.defense) / 2);
  const projectedTotal = Number((baseTotal + (pace - 67) * 0.9).toFixed(1));
  const projectedSpread = Number(Math.abs(spreadRaw).toFixed(1));
  const favoriteScore = Number(((projectedTotal / 2) + (projectedSpread / 2)).toFixed(1));
  const underdogScore = Number((projectedTotal - favoriteScore).toFixed(1));
  const edge = favoriteRating - underdogRating;
  let edgeSummary = 'Small model edge';
  if (edge > 8) edgeSummary = 'Strong model edge';
  else if (edge > 4) edgeSummary = 'Moderate model edge';
  return { favorite: favorite.team, underdog: underdog.team, projectedSpread, projectedTotal, projectedScoreFavorite: favoriteScore, projectedScoreUnderdog: underdogScore, edgeSummary };
};
