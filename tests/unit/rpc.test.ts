import { test } from 'node:test';
import assert from 'node:assert/strict';
import { base58ByteLength, isPlausibleSignature, isValidPublicKey, lamportsToSol, solToLamports } from '../../lib/solana/rpc';

const REAL_SIG = '4SNbGcbD9sfEmdB29CJjYpnQ5k3GDzBN713Z67d4desPWTuGioyQedHmGcPaLqb8jd3tDcF8ncH8yGHUcBwvxTMp';
const REAL_PUBKEY = 'BJPkRFYx7vzP6SJBQtUSvfjvZfNroncPhA43y1SN4HL8';

test('a real 64-byte signature passes structural validation', () => {
  assert.equal(base58ByteLength(REAL_SIG), 64);
  assert.equal(isPlausibleSignature(REAL_SIG), true);
});

test('a 32-byte public key is NOT a valid signature', () => {
  assert.equal(base58ByteLength(REAL_PUBKEY), 32);
  assert.equal(isPlausibleSignature(REAL_PUBKEY), false);
});

test('garbage signatures are rejected', () => {
  assert.equal(isPlausibleSignature(''), false);
  assert.equal(isPlausibleSignature('not-a-signature'), false);
  assert.equal(isPlausibleSignature(REAL_SIG.slice(0, 80)), false);
  assert.equal(isPlausibleSignature(REAL_SIG.replace('4', '0')), false); // '0' is not base58
  assert.equal(isPlausibleSignature(12345), false);
});

test('pubkey validation accepts real keys and rejects junk', () => {
  assert.equal(isValidPublicKey(REAL_PUBKEY), true);
  assert.equal(isValidPublicKey('0OIl'), false);
  assert.equal(isValidPublicKey(''), false);
});

test('lamport conversions are exact for typical magnitudes', () => {
  assert.equal(solToLamports(0.05), 50_000_000);
  assert.equal(solToLamports(0.01), 10_000_000);
  assert.equal(lamportsToSol(50_000_000), 0.05);
  assert.equal(lamportsToSol(5_000), 5e-6);
});
