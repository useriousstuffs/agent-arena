import { NextResponse } from 'next/server';
import { getRun } from '@/lib/experiment/data';

export function GET(request: Request) {
  const runId = new URL(request.url).searchParams.get('run');
  if (!runId) return NextResponse.json({ error: 'missing ?run=<runId>' }, { status: 400 });
  const run = getRun(runId);
  if (!run) return NextResponse.json({ error: 'run not found' }, { status: 404 });
  return NextResponse.json({ runId, verification: run.verification ?? null, score: run.score ?? null });
}
