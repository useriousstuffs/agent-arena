import { getRuns } from '@/lib/experiment/data';
import { RunsTable } from '@/components/ui';

export const metadata = { title: 'Runs — Solana Agent Arena' };

export default function RunsPage() {
  const runs = getRuns();
  return (
    <div>
      <h1 style={{ marginTop: 36 }}>Agent runs</h1>
      <p className="muted" style={{ maxWidth: 760 }}>
        Every run is a fresh agent invocation in a fresh workspace with a freshly funded devnet wallet. Open a run to see
        its execution replay, referee verification checks, claims and on-chain evidence.
      </p>
      <div style={{ marginTop: 18 }}>
        <RunsTable runs={runs} />
      </div>
    </div>
  );
}
