import { type NextRequest, NextResponse } from 'next/server';
import { searchTeams } from '@/lib/db/queries/teams';

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q') ?? '';

  if (q.trim().length < 2) {
    return NextResponse.json([]);
  }

  try {
    const teams = await searchTeams(q.trim());
    return NextResponse.json(teams);
  } catch (err) {
    console.error('[api/search] Error:', err);
    return NextResponse.json([], { status: 500 });
  }
}
