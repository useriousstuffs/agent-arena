import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getChallenge, getChallenges, getRuns } from '@/lib/experiment/data';
import { RunsTable } from '@/components/ui';

// Pre-render every challenge page at build time (Vercel: static, no runtime fs needed).
export const dynamicParams = false;
export function generateStaticParams() {
  return getChallenges().map((c) => ({ id: c.id }));
}

export default async function ChallengeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const challenge = getChallenge(id);
  if (!challenge) notFound();
  const runs = getRuns().filter((r) => r.challengeId === challenge.id);

  return (
    <div>
      <p className="tiny" style={{ marginTop: 24 }}><Link href="/challenges">← All challenges</Link></p>
      <div className="kv" style={{ margin: '10px 0' }}>
        <span className="badge info">{challenge.difficulty}</span>
        <span className="badge neutral mono">{challenge.id}</span>
        <span className="badge neutral mono">v{challenge.version}</span>
        <span className="badge neutral mono">limit {Math.round(challenge.timeLimitSeconds / 60)} min</span>
      </div>
      <h1>{challenge.name}</h1>
      <p className="muted" style={{ maxWidth: 800 }}>{challenge.description}</p>

      <div className="grid cols-2" style={{ marginTop: 20 }}>
        <div className="card">
          <div className="panel-title">Requirements</div>
          <ol className="tiny" style={{ paddingLeft: 18, lineHeight: 1.9 }}>
            {challenge.requirements.map((r, i) => <li key={i}>{r}</li>)}
          </ol>
        </div>
        <div className="card">
          <div className="panel-title">Acceptance criteria (referee-verified)</div>
          <ul className="tiny" style={{ paddingLeft: 18, lineHeight: 1.9 }}>
            {challenge.acceptanceCriteria.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </div>
        <div className="card">
          <div className="panel-title">Expected artifacts</div>
          <ul className="tiny mono" style={{ paddingLeft: 18, lineHeight: 1.9 }}>
            {challenge.expectedArtifacts.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
        <div className="card">
          <div className="panel-title">Constraints & safety rules</div>
          <ul className="tiny" style={{ paddingLeft: 18, lineHeight: 1.9 }}>
            {[...challenge.constraints, ...challenge.safetyRules].map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="panel-title">Scoring weights</div>
        <div className="kv">
          {Object.entries(challenge.scoringWeights).map(([k, v]) => (
            <span key={k} className="badge neutral mono">{k}: {v}</span>
          ))}
        </div>
      </div>

      <hr className="sep" />
      <div className="panel-title">Runs on this challenge ({runs.length})</div>
      <RunsTable runs={runs} />
    </div>
  );
}
