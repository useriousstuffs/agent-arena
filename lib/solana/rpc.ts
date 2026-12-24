import { Connection, PublicKey } from '@solana/web3.js';

export const DEVNET_RPC = process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com';
export const EXPLORER_BASE = 'https://explorer.solana.com';

export function getConnection(rpcUrl: string = DEVNET_RPC): Connection {
  return new Connection(rpcUrl, { commitment: 'confirmed', disableRetryOnRateLimit: false });
}

export function explorerTxUrl(signature: string, cluster: 'devnet' | 'mainnet-beta' = 'devnet'): string {
  return `${EXPLORER_BASE}/tx/${signature}${cluster === 'devnet' ? '?cluster=devnet' : ''}`;
}

export function explorerAddressUrl(address: string, cluster: 'devnet' | 'mainnet-beta' = 'devnet'): string {
  return `${EXPLORER_BASE}/address/${address}${cluster === 'devnet' ? '?cluster=devnet' : ''}`;
}

const BASE58_RE = /^[1-9A-HJ-NP-Za-km-z]+$/;
const B58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

/** Decode base58 and return the byte length (null if not valid base58). */
export function base58ByteLength(s: string): number | null {
  if (!s) return null;
  let zeros = 0;
  while (zeros < s.length && s[zeros] === '1') zeros++;
  let num = 0n;
  for (const ch of s) {
    const idx = B58_ALPHABET.indexOf(ch);
    if (idx < 0) return null;
    num = num * 58n + BigInt(idx);
  }
  let bytes = 0;
  let t = num;
  while (t > 0n) { bytes++; t >>= 8n; }
  return zeros + bytes;
}

/** Structural signature check: base58, decodes to exactly 64 bytes. Does not prove existence. */
export function isPlausibleSignature(sig: unknown): sig is string {
  if (typeof sig !== 'string') return false;
  if (sig.length < 64 || sig.length > 90) return false;
  if (!BASE58_RE.test(sig)) return false;
  return base58ByteLength(sig) === 64;
}

export function isValidPublicKey(value: unknown): value is string {
  if (typeof value !== 'string' || value.length < 32 || value.length > 44) return false;
  try {
    new PublicKey(value);
    return true;
  } catch {
    return false;
  }
}

export function lamportsToSol(lamports: number): number {
  return lamports / 1_000_000_000;
}

export function solToLamports(sol: number): number {
  return Math.round(sol * 1_000_000_000);
}
