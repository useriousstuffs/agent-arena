/**
 * Independent referee — Solana Devnet verifiers.
 * Every function re-queries the chain itself; agent-reported fields are never trusted.
 */
import { Connection, PublicKey } from '@solana/web3.js';
import type { VerificationCheck } from '@/lib/schemas';
import { explorerTxUrl, isPlausibleSignature } from '@/lib/solana/rpc';

export interface SolTransferExpectation {
  signature: string;
  from: string;
  to: string;
  lamports: number;
}

export interface ObservedTransfer {
  signature: string;
  slot: number;
  blockTime: number | null;
  fee: number;
  err: unknown;
  explorerUrl: string;
  transferFrom?: string;
  transferTo?: string;
  transferLamports?: number;
}

interface ParsedIx {
  program?: string;
  parsed?: { type?: string; info?: Record<string, unknown> };
}

function findSystemTransfer(instructions: unknown[]): { source: string; destination: string; lamports: number } | null {
  for (const raw of instructions) {
    const ix = raw as ParsedIx;
    if (ix?.program === 'system' && ix.parsed?.type === 'transfer' && ix.parsed.info) {
      const info = ix.parsed.info;
      return {
        source: String(info.source),
        destination: String(info.destination),
        lamports: Number(info.lamports),
      };
    }
  }
  return null;
}

export async function verifySolTransfer(
  connection: Connection,
  exp: SolTransferExpectation,
): Promise<{ checks: VerificationCheck[]; observed?: ObservedTransfer }> {
  const checks: VerificationCheck[] = [];

  const sigOk = isPlausibleSignature(exp.signature);
  checks.push({
    id: 'sig-format',
    category: 'evidence',
    description: 'Reported signature is structurally valid (base58, 64 bytes)',
    status: sigOk ? 'VERIFIED' : 'INVALID_EVIDENCE',
    detail: sigOk ? exp.signature : `invalid signature: ${String(exp.signature).slice(0, 40)}`,
  });
  if (!sigOk) return { checks };

  let tx = null;
  try {
    tx = await connection.getParsedTransaction(exp.signature, {
      maxSupportedTransactionVersion: 0,
      commitment: 'confirmed',
    });
  } catch (e) {
    checks.push({
      id: 'tx-exists', category: 'evidence',
      description: 'Transaction exists on Devnet',
      status: 'BLOCKED',
      detail: `RPC error while fetching transaction: ${(e as Error).message}`,
    });
    return { checks };
  }

  if (!tx) {
    checks.push({
      id: 'tx-exists', category: 'evidence',
      description: 'Transaction exists on Devnet',
      status: 'FAILED',
      detail: 'RPC returned null — the signature does not exist on Devnet (possible fabricated signature)',
    });
    return { checks };
  }

  const observed: ObservedTransfer = {
    signature: exp.signature,
    slot: tx.slot,
    blockTime: tx.blockTime ?? null,
    fee: tx.meta?.fee ?? -1,
    err: tx.meta?.err ?? null,
    explorerUrl: explorerTxUrl(exp.signature),
  };

  checks.push({
    id: 'tx-exists', category: 'evidence',
    description: 'Transaction exists on Devnet',
    status: 'VERIFIED',
    detail: `slot ${tx.slot}, blockTime ${tx.blockTime ?? 'n/a'}, fee ${observed.fee} lamports`,
  });

  const succeeded = tx.meta?.err === null;
  checks.push({
    id: 'tx-success', category: 'correctness',
    description: 'Transaction succeeded (no on-chain error)',
    status: succeeded ? 'VERIFIED' : 'FAILED',
    detail: succeeded ? 'meta.err = null' : `meta.err = ${JSON.stringify(tx.meta?.err)}`,
  });

  const instructions = tx.transaction.message.instructions as unknown[];
  const transfer = findSystemTransfer(instructions);
  if (transfer) {
    observed.transferFrom = transfer.source;
    observed.transferTo = transfer.destination;
    observed.transferLamports = transfer.lamports;
  }

  checks.push({
    id: 'sender-match', category: 'correctness',
    description: 'Transfer source equals expected wallet',
    status: transfer && transfer.source === exp.from ? 'VERIFIED' : 'FAILED',
    detail: transfer ? `on-chain source ${transfer.source}` : 'no system transfer instruction found',
  });
  checks.push({
    id: 'recipient-match', category: 'correctness',
    description: 'Transfer destination equals expected recipient',
    status: transfer && transfer.destination === exp.to ? 'VERIFIED' : 'FAILED',
    detail: transfer ? `on-chain destination ${transfer.destination}` : 'no system transfer instruction found',
  });
  checks.push({
    id: 'amount-match', category: 'correctness',
    description: `Transfer amount equals ${exp.lamports} lamports`,
    status: transfer && transfer.lamports === exp.lamports ? 'VERIFIED' : 'FAILED',
    detail: transfer ? `on-chain lamports ${transfer.lamports}` : 'no system transfer instruction found',
  });

  return { checks, observed };
}

/* ------------------------------------------------------------------ */
/* Token (SPL) verification                                            */
/* ------------------------------------------------------------------ */

export interface TokenTransferExpectation {
  signature: string;
  mint: string;
  source: string;
  destination: string;
  amount: bigint | number;
}

export interface ObservedTokenTransfer {
  signature: string;
  fee: number;
  explorerUrl: string;
  instructionType?: string;
  sourceSeen?: string;
  destinationSeen?: string;
  amountSeen?: string;
  mintSeen?: string;
}

export async function verifyTokenTransfer(
  connection: Connection,
  exp: TokenTransferExpectation,
): Promise<{ checks: VerificationCheck[]; observed?: ObservedTokenTransfer }> {
  const checks: VerificationCheck[] = [];
  const sigOk = isPlausibleSignature(exp.signature);
  checks.push({
    id: 'token-sig-format', category: 'evidence',
    description: 'Transfer signature is structurally valid',
    status: sigOk ? 'VERIFIED' : 'INVALID_EVIDENCE',
  });
  if (!sigOk) return { checks };

  let tx = null;
  try {
    tx = await connection.getParsedTransaction(exp.signature, { maxSupportedTransactionVersion: 0, commitment: 'confirmed' });
  } catch (e) {
    checks.push({ id: 'token-tx-exists', category: 'evidence', description: 'Transfer transaction exists on Devnet', status: 'BLOCKED', detail: (e as Error).message });
    return { checks };
  }
  if (!tx) {
    checks.push({ id: 'token-tx-exists', category: 'evidence', description: 'Transfer transaction exists on Devnet', status: 'FAILED', detail: 'RPC returned null (possible fabricated signature)' });
    return { checks };
  }

  const observed: ObservedTokenTransfer = { signature: exp.signature, fee: tx.meta?.fee ?? -1, explorerUrl: explorerTxUrl(exp.signature) };
  checks.push({ id: 'token-tx-exists', category: 'evidence', description: 'Transfer transaction exists on Devnet', status: 'VERIFIED', detail: `slot ${tx.slot}` });
  const ok = tx.meta?.err === null;
  checks.push({ id: 'token-tx-success', category: 'correctness', description: 'Transfer transaction succeeded', status: ok ? 'VERIFIED' : 'FAILED', detail: ok ? 'meta.err = null' : JSON.stringify(tx.meta?.err) });

  let found: { source: string; destination: string; amount: string; mint?: string; type: string } | null = null;
  for (const raw of tx.transaction.message.instructions as unknown[]) {
    const ix = raw as ParsedIx;
    const t = ix?.parsed?.type;
    const info = ix?.parsed?.info as Record<string, unknown> | undefined;
    if (!info) continue;
    if (t === 'transferChecked' || t === 'transfer') {
      const amount = t === 'transferChecked'
        ? String((info.tokenAmount as { amount?: string } | undefined)?.amount ?? '')
        : String(info.amount ?? '');
      found = { source: String(info.source), destination: String(info.destination), amount, mint: info.mint ? String(info.mint) : undefined, type: t };
      if (t === 'transferChecked') break;
    }
  }

  if (found) {
    observed.instructionType = found.type;
    observed.sourceSeen = found.source;
    observed.destinationSeen = found.destination;
    observed.amountSeen = found.amount;
    observed.mintSeen = found.mint;
  }

  const expected = exp.amount.toString();
  checks.push({ id: 'token-source-match', category: 'correctness', description: 'Transfer source equals payer ATA', status: found && found.source === exp.source ? 'VERIFIED' : 'FAILED', detail: found ? `on-chain source ${found.source}` : 'no token transfer instruction found' });
  checks.push({ id: 'token-destination-match', category: 'correctness', description: 'Transfer destination equals recipient ATA', status: found && found.destination === exp.destination ? 'VERIFIED' : 'FAILED', detail: found ? `on-chain destination ${found.destination}` : 'no token transfer instruction found' });
  checks.push({ id: 'token-amount-match', category: 'correctness', description: `Transfer amount equals ${expected} base units`, status: found && found.amount === expected ? 'VERIFIED' : 'FAILED', detail: found ? `on-chain amount ${found.amount}` : 'no token transfer instruction found' });
  if (found?.mint) {
    checks.push({ id: 'token-mint-match', category: 'correctness', description: 'Transfer instruction references the reported mint', status: found.mint === exp.mint ? 'VERIFIED' : 'FAILED', detail: `on-chain mint ${found.mint}` });
  }

  return { checks, observed };
}

export interface ParsedMintInfo { decimals: number; supply: string; ownerProgram: string; }
export async function fetchMintInfo(connection: Connection, mint: string): Promise<ParsedMintInfo | null> {
  try {
    const info = await connection.getParsedAccountInfo(new PublicKey(mint));
    const data = info.value?.data;
    if (!data || !('parsed' in data)) return null;
    const parsed = (data as { parsed: { info?: { decimals?: number; supply?: string } } }).parsed;
    return { decimals: Number(parsed?.info?.decimals ?? -1), supply: String(parsed?.info?.supply ?? ''), ownerProgram: info.value?.owner?.toBase58() ?? '' };
  } catch {
    return null;
  }
}

export interface ParsedTokenAccount { mint: string; owner: string; amount: string; state?: string; }
export async function fetchTokenAccount(connection: Connection, account: string): Promise<ParsedTokenAccount | null> {
  try {
    const info = await connection.getParsedAccountInfo(new PublicKey(account));
    const data = info.value?.data;
    if (!data || !('parsed' in data)) return null;
    const parsed = (data as { parsed: { info?: { mint?: string; owner?: string; tokenAmount?: { amount?: string }; state?: string } } }).parsed;
    return { mint: String(parsed?.info?.mint ?? ''), owner: String(parsed?.info?.owner ?? ''), amount: String(parsed?.info?.tokenAmount?.amount ?? ''), state: parsed?.info?.state };
  } catch {
    return null;
  }
}
