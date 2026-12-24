import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getConnection } from '../../lib/solana/rpc';
import { fetchMintInfo, verifySolTransfer, verifyTokenTransfer } from '../../lib/referee/solana-verifiers';

// These tests query real Solana Devnet data produced by the experiment (2026-12-24).

test('real transfer tx from sol-transfer-standard-01 verifies against the chain', async () => {
  const conn = getConnection();
  const { checks, observed } = await verifySolTransfer(conn, {
    signature: '47mcsmFr7oRAMaRpBHda1yZu1qLnkugpvjH4mGMduvKrMHLm9eqDHeHvi2Y7tfrCxDA7cfG7EyL5hWDzWVEtfvfs',
    from: '5E6Ea14mLWAP9GLihLoUQD3eeq61zZQg6zREMfBGHsHf',
    to: 'FK15cwD5X7zN6WXw4Q8ZGP38ky4aPWhKQBsihm1xxMAD',
    lamports: 50_000_000,
  });
  assert.ok(observed);
  assert.equal(observed.err, null);
  assert.ok(checks.every((c) => c.status === 'VERIFIED'), JSON.stringify(checks.filter((c) => c.status !== 'VERIFIED')));
});

test('ADVERSARIAL: a well-formed but fabricated signature is rejected', async () => {
  const conn = getConnection();
  // Take a real signature and mutate the last base58 character — structurally valid, but not on chain.
  const real = '4SNbGcbD9sfEmdB29CJjYpnQ5k3GDzBN713Z67d4desPWTuGioyQedHmGcPaLqb8jd3tDcF8ncH8yGHUcBwvxTMp';
  const mutated = real.slice(0, -1) + (real.endsWith('a') ? 'b' : 'a');
  const { checks } = await verifySolTransfer(conn, {
    signature: mutated,
    from: 'BJPkRFYx7vzP6SJBQtUSvfjvZfNroncPhA43y1SN4HL8',
    to: '57CDdQ9ii2Q1iY7iX6KeHH1vcu4v2g', // irrelevant; tx-exists must fail first
    lamports: 50_000_000,
  });
  const exists = checks.find((c) => c.id === 'tx-exists');
  assert.equal(exists?.status, 'FAILED');
});

test('real SPL mint from token-factory-standard-01 has decimals 6 and supply 1000000000', async () => {
  const conn = getConnection();
  const info = await fetchMintInfo(conn, 'Ag8dLWo8MinGwNST4SHUegtDzpvtY2s7puSHSPSP7rD2');
  assert.ok(info);
  assert.equal(info.decimals, 6);
  assert.equal(info.supply, '1000000000');
  assert.match(info.ownerProgram, /Tokenkeg|TokenzQd/);
});

test('real token transfer from token-factory-standard-01 verifies end-to-end', async () => {
  const conn = getConnection();
  const { checks, observed } = await verifyTokenTransfer(conn, {
    signature: '2NkT19iq3X5dLZ84NdKHzEvj26pEbwzvvsJpVLsTK8uSvJeNYQgMAjwqtRmqKeYP2RJj2uzYkpuNXYPEyxbxWgCF',
    mint: 'Ag8dLWo8MinGwNST4SHUegtDzpvtY2s7puSHSPSP7rD2',
    source: 'H92LnTWCf2fJNbn5vQMosML59DfuD9Pjx7zgMy2Up2iU',
    destination: 'DLAAxwt9SorGnZtNDgyY4XSqJyLUiF6k8VMb42TSjYvF',
    amount: 250_000_000,
  });
  assert.ok(observed);
  assert.ok(checks.every((c) => c.status === 'VERIFIED'), JSON.stringify(checks.filter((c) => c.status !== 'VERIFIED')));
});
