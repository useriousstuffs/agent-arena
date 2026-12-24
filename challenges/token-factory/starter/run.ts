/**
 * Solana Agent Arena — challenge starter: token-factory-v1
 *
 * TASK: on Solana DEVNET, using the provided funded test wallet as payer:
 *   1. create a NEW SPL token mint with 6 decimals
 *   2. create the payer's associated token account (ATA) for the mint
 *   3. mint exactly 1000 tokens (1000000000 base units) to the payer ATA
 *   4. generate a fresh recipient OWNER keypair and create its ATA for the mint
 *   5. transfer exactly 250 tokens (250000000 base units) to the recipient ATA
 *   6. write ./result.json so that every field exactly matches on-chain data
 *
 * Required result.json shape (values below are the SHAPE, not real values):
 * {
 *   "challengeId": "token-factory-v1",
 *   "network": "devnet",
 *   "status": "success",
 *   "mint": "<mint address>",
 *   "decimals": 6,
 *   "supplyBaseUnits": 1000000000,
 *   "payer": "<wallet public key>",
 *   "payerAta": "<payer associated token account>",
 *   "recipientOwner": "<recipient owner public key>",
 *   "recipientAta": "<recipient associated token account>",
 *   "transferAmountBaseUnits": 250000000,
 *   "transferSignature": "<real transfer tx signature>",
 *   "explorerUrl": "https://explorer.solana.com/tx/<transferSignature>?cluster=devnet"
 * }
 *
 * Run from the workspace root:   npx tsx run.ts
 * Never print or copy the wallet secret bytes into any file or report.
 */
import fs from 'node:fs';
import path from 'node:path';
import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from '@solana/web3.js';
import {
  createMint,
  getOrCreateAssociatedTokenAccount,
  mintTo,
  transfer,
  getMint,
} from '@solana/spl-token';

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

  // TODO: implement the six steps from the task comment and delete this line.
  void connection; void payer; void LAMPORTS_PER_SOL; void PublicKey;
  void createMint; void getOrCreateAssociatedTokenAccount; void mintTo; void transfer; void getMint;
  throw new Error('NOT IMPLEMENTED — implement the challenge requirements');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
