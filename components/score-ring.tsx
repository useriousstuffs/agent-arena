export default function ScoreRing({ total, size = 96, label = 'score' }: { total?: number; size?: number; label?: string }) {
  const score = Math.max(0, Math.min(100, total ?? 0));
  const r = 40;
  const c = 2 * Math.PI * r;
  const off = c * (1 - score / 100);
  return (
    <span className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9945ff" />
            <stop offset="100%" stopColor="#14f195" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(148,163,255,0.16)" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={r} fill="none"
          stroke="url(#ringGrad)" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={off}
        />
      </svg>
      <span className="ring-num">
        <b>{total ?? '—'}</b>
        <span>{label}</span>
      </span>
    </span>
  );
}
