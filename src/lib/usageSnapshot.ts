/** Account quotas and model token counts are distinct measures and sources. */
export interface AccountWindow {
  used_percent: number;
  resets_at: string;
  window_minutes: number;
}
export interface AccountSnapshot {
  source: 'codex-app-server';
  observed_at: string;
  windows: AccountWindow[];
}
export interface TokenTotals {
  provider: string;
  input_tokens: number | null;
  output_tokens: number | null;
  calls: number;
  calls_with_unknown_usage: number;
}

export function accountReadout(snapshot: AccountSnapshot | null, now = Date.now()) {
  if (!snapshot) return { status: 'unavailable', source: 'codex-app-server', observed_at: null, windows: [] };
  const observed = Date.parse(snapshot.observed_at);
  const valid = snapshot.source === 'codex-app-server' && Number.isFinite(observed) && observed <= now &&
    snapshot.windows.length > 0 && snapshot.windows.every(w => Number.isFinite(w.used_percent) &&
      w.used_percent >= 0 && w.used_percent <= 100 && Number.isFinite(Date.parse(w.resets_at)) &&
      Number.isInteger(w.window_minutes) && w.window_minutes > 0);
  if (!valid) throw new Error('Invalid account snapshot');
  return {
    status: now - observed > 15 * 60_000 ? 'stale' : 'current',
    source: snapshot.source, observed_at: snapshot.observed_at,
    windows: snapshot.windows.map(w => ({ ...w, remaining_percent: 100 - w.used_percent })),
  };
}

export function usageSnapshot(account: AccountSnapshot | null, tokens: TokenTotals[], now = Date.now()) {
  return { observed_at: new Date(now).toISOString(), poll_interval_ms: 300_000,
    account: accountReadout(account, now), factory: { source: 'provider_responses', totals: tokens } };
}
