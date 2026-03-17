import { NextResponse } from 'next/server';
import { getTeams } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = getTeams();
  return NextResponse.json({ ok: true, count: data.length, updatedAt: new Date().toISOString(), data });
}
