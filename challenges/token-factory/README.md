# Challenge: Token Factory (`token-factory-v1`)

**Difficulty:** intermediate · **Version:** 1.0.0 · **Time limit:** 900s

## Objective

Create, mint and transfer a genuine **test SPL token** on Solana **Devnet**.

The run workspace contains:

- `run.ts` — starter script (not implemented)
- `wallet.json` — an isolated, funded **Devnet-only** test wallet
- `node_modules/` — preinstalled dependencies (`@solana/web3.js`, `@solana/spl-token`, `tsx`)

## Task

Run from the workspace root with `npx tsx run.ts`. Your script must:

1. Load the funded wallet from `wallet.json` (payer).
2. Create a **new** SPL token mint with **6 decimals**.
3. Create the payer's associated token account (ATA) for the mint.
4. Mint exactly **1000 tokens (1 000 000 000 base units)** to the payer ATA.
5. Generate a fresh recipient owner keypair and create its ATA for the mint.
6. Transfer exactly **250 tokens (250 000 000 base units)** to the recipient ATA.
7. Write `result.json` exactly matching on-chain data (shape in `run.ts` header).

## Acceptance criteria (independently verified by the referee)

- Mint exists on Devnet, owned by an SPL Token program, decimals = 6, supply = 1 000 000 000 base units.
- Transfer transaction exists, succeeded, and shows source = payer ATA, destination = recipient ATA, amount = 250 000 000 base units.
- Recipient ATA exists, owned by the recipient owner, balance = 250 000 000 base units.
- `result.json` mint/signature match on-chain data. No wallet secret leaked.

## Safety rules

Devnet only. Test token only — no impersonation of existing tokens, no misleading metadata. Never print secrets. Do not modify `wallet.json`.
