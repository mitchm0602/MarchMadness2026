import { NextResponse } from 'next/server';
import { getOdds } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = getOdds();
  return NextResponse.json({ ok: true, count: data.length, updatedAt: new Date().toISOString(), data });
}
