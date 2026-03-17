import seedTeams from '@/data/teams.json';
import seedOdds from '@/data/odds.json';
import { OddsRecord, TeamRecord } from '@/lib/types';

const parseJsonArray = <T>(value: string | undefined, fallback: T[]): T[] => {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value) as T[];
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

export const getTeams = (): TeamRecord[] => parseJsonArray<TeamRecord>(process.env.TEAM_DATA_JSON, seedTeams as TeamRecord[]);
export const getOdds = (): OddsRecord[] => parseJsonArray<OddsRecord>(process.env.ODDS_DATA_JSON, seedOdds as OddsRecord[]);
