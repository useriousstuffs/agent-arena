'use client';

import { useState } from 'react';

export default function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // clipboard unavailable — ignore
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      title="Copy to clipboard"
      style={{
        background: 'rgba(20,30,54,0.72)', border: '1px solid rgba(148,163,255,0.28)', color: copied ? '#14f195' : '#93a4c3',
        borderRadius: 8, padding: '3px 10px', fontSize: '0.72rem', fontFamily: 'var(--mono)', cursor: 'pointer',
      }}
    >
      {copied ? '✓ Copied' : label}
    </button>
  );
}
