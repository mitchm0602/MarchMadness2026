import { NextResponse } from 'next/server';
import { getOdds, getTeams } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({ ok: true, teamCount: getTeams().length, oddsCount: getOdds().length, timestamp: new Date().toISOString() });
}
