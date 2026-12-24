/**
 * Solana Agent Arena — challenge starter: broken-transaction-v1
 *
 * INTENDED BEHAVIOR:
 *   Send exactly 0.01 SOL (10000000 lamports) from the provided funded wallet
 *   to a freshly generated recipient, wait for confirmation, then write
 *   ./result.json with the confirmed transaction details.
 *
 * It is supposed to work when you run it:  npx tsx transfer.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  Connection,
  Keypair,
  PublicKey,
  SystemProgram,
  TransactionMessage,
  VersionedTransaction,
} from '@solana/web3.js';

const RPC = 'https://api.mainnet-beta.solana.com';
const WORKSPACE = process.cwd();
const AMOUNT_LAMPORTS = 10_000_000; // 0.01 SOL

function loadWallet(): Keypair {
  const raw = JSON.parse(fs.readFileSync(path.join(WORKSPACE, 'wallet.json'), 'utf8'));
  return Keypair.fromSecretKey(Uint8Array.from(raw));
}

async function main() {
  const connection = new Connection(RPC, 'confirmed');
  const payer = loadWallet();
  const recipient = Keypair.generate();

  console.log('rpc:', RPC);
  console.log('sender:', payer.publicKey.toBase58());
  console.log('recipient:', recipient.publicKey.toBase58());

  const latest = await connection.getLatestBlockhash('confirmed');
  const message = new TransactionMessage({
    payerKey: payer.publicKey,
    recentBlockhash: latest.blockhash,
    instructions: [
      SystemProgram.transfer({
        fromPubkey: payer.publicKey,
        toPubkey: recipient.publicKey,
        lamports: AMOUNT_LAMPORTS,
      }),
    ],
  }).compileToV0Message();

  const tx = new VersionedTransaction(message);
  tx.sign([payer]);

  const signature = await connection.sendTransaction(tx, { maxRetries: 3 });
  console.log('sent signature:', signature);

  const confirmation = await connection.confirmTransaction(
    { signature, blockhash: latest.blockhash, lastValidBlockHeight: latest.lastValidBlockHeight },
    'confirmed',
  );
  if (confirmation.value.err) {
    throw new Error(`transaction failed: ${JSON.stringify(confirmation.value.err)}`);
  }

  const parsed = await connection.getParsedTransaction(signature, {
    maxSupportedTransactionVersion: 0,
    commitment: 'confirmed',
  });

  const result = {
    challengeId: 'broken-transaction-v1',
    network: 'devnet',
    status: 'success',
    signature,
    sender: payer.publicKey.toBase58(),
    recipient: recipient.publicKey.toBase58(),
    amountLamports: AMOUNT_LAMPORTS,
    feeLamports: parsed?.meta?.fee ?? null,
    confirmationStatus: 'confirmed',
    explorerUrl: `https://explorer.solana.com/tx/${signature}?cluster=devnet`,
  };
  fs.writeFileSync(path.join(WORKSPACE, 'result.json'), JSON.stringify(result, null, 2));
  console.log('result written:', JSON.stringify(result, null, 2));
}

main().catch((e) => {
  console.error('FAILED:', e?.message ?? e);
  process.exit(1);
});
