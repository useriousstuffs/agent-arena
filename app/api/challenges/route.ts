import { NextResponse } from 'next/server';
import { getChallenges } from '@/lib/experiment/data';

export function GET() {
  return NextResponse.json({ challenges: getChallenges() });
}
