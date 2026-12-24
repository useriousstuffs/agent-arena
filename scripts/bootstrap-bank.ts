/**
 * Bootstrap the devnet "bank" wallet.
 * Creates secrets/bank.json (devnet-only, gitignored) if missing and funds it via the Devnet faucet.
 * This wallet ONLY distributes small devnet SOL to ephemeral per-run test wallets.
 */
import fs from 'node:fs';
import path from 'node:path';
import { Keypair, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { getConnection } from '../lib/solana/rpc';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const bankPath = path.resolve(process.cwd(), process.env.BANK_KEYPAIR_PATH || 'secrets/bank.json');
  fs.mkdirSync(path.dirname(bankPath), { recursive: true });

  let kp: Keypair;
  if (fs.existsSync(bankPath)) {
    kp = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(fs.readFileSync(bankPath, 'utf8'))));
    console.log(`[bank] loaded existing keypair: ${kp.publicKey.toBase58()}`);
  } else {
    kp = Keypair.generate();
    fs.writeFileSync(bankPath, JSON.stringify(Array.from(kp.secretKey)), { mode: 0o600 });
    console.log(`[bank] created new keypair: ${kp.publicKey.toBase58()}`);
  }

  const conn = getConnection();
  let balance = await conn.getBalance(kp.publicKey);
  console.log(`[bank] starting balance: ${balance / LAMPORTS_PER_SOL} SOL`);

  const target = 2 * LAMPORTS_PER_SOL;
  for (let attempt = 1; attempt <= 8 && balance < target; attempt++) {
    try {
      console.log(`[bank] requestAirdrop attempt ${attempt} (asking 1 SOL)...`);
      const sig = await conn.requestAirdrop(kp.publicKey, 1 * LAMPORTS_PER_SOL);
      const latest = await conn.getLatestBlockhash('confirmed');
      const confirm = await conn.confirmTransaction(
        { signature: sig, blockhash: latest.blockhash, lastValidBlockHeight: latest.lastValidBlockHeight },
        'confirmed',
      );
      if (confirm.value.err) {
        console.log(`[bank] airdrop tx err: ${JSON.stringify(confirm.value.err)} (sig=${sig})`);
      } else {
        console.log(`[bank] airdrop confirmed: ${sig}`);
      }
    } catch (e) {
      console.log(`[bank] airdrop attempt ${attempt} failed: ${(e as Error).message}`);
      await sleep(3000 * attempt);
    }
    balance = await conn.getBalance(kp.publicKey);
  }

  console.log(`[bank] final balance: ${balance / LAMPORTS_PER_SOL} SOL`);
  if (balance < 0.5 * LAMPORTS_PER_SOL) {
    console.error('[bank] WARNING: bank balance is low — faucet may be rate-limited. Retry later.');
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error('[bank] fatal:', e);
  process.exit(1);
});
