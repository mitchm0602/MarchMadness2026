import { NextRequest, NextResponse } from 'next/server';
import { getOdds, getTeams } from '@/lib/data';
import { findOddsForMatchup, findTeam, projectMatchup } from '@/lib/model';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const team1 = request.nextUrl.searchParams.get('team1');
  const team2 = request.nextUrl.searchParams.get('team2');

  if (!team1 || !team2) {
    return NextResponse.json({ ok: false, projection: null, odds: null, message: 'team1 and team2 are required' }, { status: 400 });
  }

  const teams = getTeams();
  const odds = getOdds();
  const first = findTeam(teams, team1);
  const second = findTeam(teams, team2);

  if (!first || !second) {
    return NextResponse.json({ ok: false, projection: null, odds: null, message: 'One or both teams were not found' }, { status: 404 });
  }

  const projection = projectMatchup(first, second);
  const line = findOddsForMatchup(odds, team1, team2);

  return NextResponse.json({ ok: true, projection, odds: line, message: line ? 'Matchup loaded' : 'No line found' });
}
