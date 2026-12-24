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

/** Structural signature check (does not prove existence — that is RPC's job). */
export function isPlausibleSignature(sig: unknown): sig is string {
  if (typeof sig !== 'string') return false;
  if (sig.length < 64 || sig.length > 90) return false;
  if (!BASE58_RE.test(sig)) return false;
  try {
    const bytes = new PublicKey(sig).toBuffer();
    return bytes.length === 64;
  } catch {
    return false;
  }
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
