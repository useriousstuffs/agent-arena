/**
 * Solana Agent Arena — challenge starter: sol-transfer-v1
 *
 * TASK: send exactly 0.05 SOL (50000000 lamports) from the provided funded
 * test wallet to a freshly generated recipient on Solana DEVNET, wait for
 * confirmation, fetch the transaction back from RPC, then write ./result.json
 * so that every field exactly matches on-chain data.
 *
 * Required result.json shape (values below are the SHAPE, not real values):
 * {
 *   "challengeId": "sol-transfer-v1",
 *   "network": "devnet",
 *   "status": "success",
 *   "signature": "<real tx signature>",
 *   "sender": "<wallet public key>",
 *   "recipient": "<recipient public key>",
 *   "amountLamports": 50000000,
 *   "feeLamports": <actual fee from the confirmed transaction>,
 *   "confirmationStatus": "confirmed",
 *   "explorerUrl": "https://explorer.solana.com/tx/<signature>?cluster=devnet"
 * }
 *
 * Run from the workspace root:   npx tsx run.ts
 * Never print or copy the wallet secret bytes into any file or report.
 */
import fs from 'node:fs';
import path from 'node:path';
import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from '@solana/web3.js';

const RPC = 'https://api.devnet.solana.com';
const WORKSPACE = process.cwd();

function loadWallet(): Keypair {
  const raw = JSON.parse(fs.readFileSync(path.join(WORKSPACE, 'wallet.json'), 'utf8'));
  return Keypair.fromSecretKey(Uint8Array.from(raw));
}

async function main() {
  const connection = new Connection(RPC, 'confirmed');
  const payer = loadWallet();
  console.log('wallet:', payer.publicKey.toBase58());

  // TODO: implement everything below and delete this line.
  //  1. generate a fresh recipient Keypair
  //  2. send 0.05 SOL from payer to recipient on Devnet
  //  3. wait for confirmation
  //  4. re-fetch the transaction from RPC
  //  5. write ./result.json matching the on-chain data exactly
  void connection; void payer; void LAMPORTS_PER_SOL; void PublicKey; void SystemProgram; void Transaction;
  throw new Error('NOT IMPLEMENTED — implement the challenge requirements');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
