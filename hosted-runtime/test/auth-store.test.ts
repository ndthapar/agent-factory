import test from 'node:test';
import assert from 'node:assert/strict';
import {sealAuth, openAuth} from '../src/auth-store.js';
const fixture = JSON.stringify({tokens:{access_token:'synthetic-access',refresh_token:'synthetic-refresh'}});
const key = '1'.repeat(64);
test('hosted credentials survive encrypted storage without plaintext', async () => {
  const a = await sealAuth(fixture, key), b = await sealAuth(fixture, key);
  assert.notDeepEqual(a.iv, b.iv);
  assert.equal(JSON.stringify(a).includes('synthetic'), false);
  assert.equal(await openAuth(JSON.parse(JSON.stringify(a)), key), fixture);
});
test('tampered ciphertext and wrong keys fail closed', async () => {
  const a = await sealAuth(fixture, key);
  await assert.rejects(openAuth(a, '2'.repeat(64)), /hosted_auth_unavailable/);
  a.ciphertext[0]! ^= 1;
  await assert.rejects(openAuth(a, key), /hosted_auth_unavailable/);
});
test('missing key or invalid credential input is rejected', async () => {
  await assert.rejects(sealAuth(fixture, undefined), /auth_storage_unconfigured/);
  await assert.rejects(sealAuth('{"secret":"synthetic"}', key), /invalid_hosted_auth/);
  await assert.rejects(sealAuth('synthetic invalid json', key), /invalid_hosted_auth/);
});
