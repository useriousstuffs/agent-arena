'use client';

import { useEffect, useMemo, useState } from 'react';
import type { ExecutionEvent } from '@/lib/schemas';

const STATUS_ICON: Record<string, string> = { ok: '●', failed: '▲', warning: '◆', info: '○' };

export default function ExecutionReplay({ events }: { events: ExecutionEvent[] }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1200);

  const max = events.length;
  useEffect(() => {
    if (!playing) return;
    if (step >= max) { setPlaying(false); return; }
    const t = setTimeout(() => setStep((s) => Math.min(s + 1, max)), speed);
    return () => clearTimeout(t);
  }, [playing, step, speed, max]);

  const visible = useMemo(() => events.slice(0, step), [events, step]);
  const jumps = useMemo(() => ({
    errors: events.map((e, i) => (e.status === 'failed' ? i + 1 : 0)).filter(Boolean),
    verification: events.map((e, i) => (['CLAIM_VERIFIED', 'CLAIM_REJECTED', 'TRANSACTION_CONFIRMED', 'RUN_COMPLETED'].includes(e.type) ? i + 1 : 0)).filter(Boolean),
  }), [events]);

  return (
    <div className="card">
      <div className="panel-title">Recorded execution replay <span className="badge neutral">NOT LIVE — recorded events</span></div>
      <div className="replay-controls">
        <button onClick={() => setPlaying((p) => !p)}>{playing ? '❚❚ Pause' : '▶ Play'}</button>
        <button onClick={() => setStep((s) => Math.max(0, s - 1))}>◀ Step</button>
        <button onClick={() => setStep((s) => Math.min(max, s + 1))}>Step ▶</button>
        <button onClick={() => { setStep(max); setPlaying(false); }}>Jump to end</button>
        <label className="tiny muted">Speed
          <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            <option value={2000}>0.5×</option><option value={1200}>1×</option><option value={500}>2×</option><option value={150}>6×</option>
          </select>
        </label>
        {jumps.errors.length > 0 && <button onClick={() => setStep(jumps.errors[0])}>Next error</button>}
        {jumps.verification.length > 0 && <button onClick={() => setStep(jumps.verification[0])}>Next verification</button>}
        <span className="tiny muted" style={{ marginLeft: 'auto' }}>{step}/{max} events</span>
      </div>
      <ol className="timeline">
        {visible.map((e) => (
          <li key={e.eventId} className={`evt-${e.status}`}>
            <div className="kv" style={{ justifyContent: 'space-between' }}>
              <strong style={{ fontSize: '0.92rem' }}>{STATUS_ICON[e.status] ?? '○'} {e.title}</strong>
              <span className="tiny mono muted">{e.timestamp.slice(11, 19)}Z</span>
            </div>
            <div className="tiny mono muted">{e.type}</div>
            {e.description && <div className="tiny muted">{e.description}</div>}
          </li>
        ))}
      </ol>
      {step === 0 && <p className="tiny muted">Press Play or Step to replay the recorded events of this run.</p>}
    </div>
  );
}
