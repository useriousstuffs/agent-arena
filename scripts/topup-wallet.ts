/**
 * Top up a devnet wallet from the bank. Devnet-only utility.
 *   npx tsx scripts/topup-wallet.ts --to <pubkey> --lamports <n>
 */
import fs from 'node:fs';
import path from 'node:path';
import { Keypair, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } from '@solana/web3.js';
import { getConnection, explorerTxUrl } from '../lib/solana/rpc';

const arg = (n: string) => { const i = process.argv.indexOf(`--${n}`); return i >= 0 ? process.argv[i + 1] : undefined; };

async function main() {
  const to = arg('to');
  const lamports = Number(arg('lamports') ?? 0);
  if (!to || !lamports) throw new Error('usage: --to <pubkey> --lamports <n>');
  const bank = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), process.env.BANK_KEYPAIR_PATH || 'secrets/bank.json'), 'utf8'))));
  const conn = getConnection();
  const tx = new Transaction().add(SystemProgram.transfer({ fromPubkey: bank.publicKey, toPubkey: new PublicKey(to), lamports }));
  const sig = await sendAndConfirmTransaction(conn, tx, [bank], { commitment: 'confirmed' });
  console.log(`[topup] sent ${lamports} lamports to ${to} :: ${sig} :: ${explorerTxUrl(sig)}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
