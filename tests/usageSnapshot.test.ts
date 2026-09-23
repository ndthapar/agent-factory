import { expect, it } from 'vitest';
import { accountReadout, usageSnapshot, type AccountSnapshot } from '../src/lib/usageSnapshot';
const now = Date.parse('2026-09-23T02:00:00Z');
const snapshot: AccountSnapshot = { source: 'codex-app-server', observed_at: new Date(now).toISOString(), windows: [{ used_percent: 23, window_minutes: 10080, resets_at: '2026-09-29T16:20:09Z' }] };
it('separates account limits from factory tokens', () => {
  const r = usageSnapshot(snapshot, [{ provider: 'typesafe', calls: 1, input_tokens: null, output_tokens: 5, calls_with_unknown_usage: 1 }], now);
  expect(r.poll_interval_ms).toBe(300000);
  expect(r.account.windows[0]!.remaining_percent).toBe(77);
  expect(r.factory.totals[0]!.input_tokens).toBeNull();
});
it('reports stale or unavailable account snapshots honestly', () => {
  expect(accountReadout(null, now).status).toBe('unavailable');
  expect(accountReadout(snapshot, now + 16 * 60000).status).toBe('stale');
});
it('rejects future snapshots and invalid quotas', () => {
  expect(() => accountReadout(snapshot, now - 1)).toThrow('Invalid');
  expect(() => accountReadout({ ...snapshot, windows: [{ ...snapshot.windows[0]!, used_percent: 120 }] }, now)).toThrow('Invalid');
});
