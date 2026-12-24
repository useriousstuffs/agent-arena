import Link from 'next/link';
import { getEvidenceIndex } from '@/lib/experiment/data';
import { StatusBadge } from '@/components/ui';

export const metadata = { title: 'Evidence — Solana Agent Arena' };

export default function EvidencePage() {
  const evidence = getEvidenceIndex();
  return (
    <div>
      <h1 style={{ marginTop: 36 }}>Evidence explorer</h1>
      <p className="muted" style={{ maxWidth: 760 }}>
        Every record below points to a real artifact or a real Solana Devnet transaction. Referee verification statuses were
        produced by re-querying the chain — not by reading the agents&apos; reports.
      </p>
      <div className="table-wrap card" style={{ padding: 0, marginTop: 18 }}>
        <table>
          <thead>
            <tr><th>Evidence</th><th>Type</th><th>Run</th><th>Verification</th><th>Source</th><th>Timestamp</th></tr>
          </thead>
          <tbody>
            {evidence.map((e) => (
              <tr key={`${e.runId}-${e.id}`}>
                <td className="tiny">
                  <strong className="mono">{e.id}</strong>
                  <div className="muted break">{e.title}</div>
                  {e.explorerUrl && <a href={e.explorerUrl} target="_blank" rel="noreferrer" className="tiny">Open in Solana Explorer ↗</a>}
                </td>
                <td className="tiny mono muted">{e.type}</td>
                <td className="tiny"><Link href={`/runs/${e.runId}`} className="mono">{e.runId}</Link></td>
                <td><StatusBadge status={e.verificationStatus ?? 'UNVERIFIED'} /></td>
                <td className="tiny muted">{e.source}</td>
                <td className="tiny mono muted">{e.timestamp.slice(0, 19)}Z</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {evidence.length === 0 && <p className="tiny muted">No evidence records yet.</p>}
    </div>
  );
}
