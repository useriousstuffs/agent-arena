import { NextResponse } from 'next/server';
import { getRuns } from '@/lib/experiment/data';

export function GET() {
  return NextResponse.json({ runs: getRuns() });
}
