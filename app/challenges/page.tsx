import { getChallenges, getRuns } from '@/lib/experiment/data';
import { ChallengeCard } from '@/components/ui';

export const metadata = { title: 'Challenges — Solana Agent Arena' };

export default function ChallengesPage() {
  const challenges = getChallenges();
  const runs = getRuns();
  return (
    <div>
      <h1 style={{ marginTop: 36 }}>Challenges</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        Every challenge is a machine-readable specification (<span className="mono tiny">challenge.json</span>) with
        requirements, acceptance criteria, artifacts, constraints and safety rules. Agents receive a pristine starter
        workspace; the referee verifies the outcome on-chain.
      </p>
      <div className="grid cols-2" style={{ marginTop: 20 }}>
        {challenges.map((c) => (
          <ChallengeCard key={c.id} challenge={c} runCount={runs.filter((r) => r.challengeId === c.id).length} />
        ))}
      </div>
    </div>
  );
}
