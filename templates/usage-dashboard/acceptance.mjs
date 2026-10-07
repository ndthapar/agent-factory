// Parent-owned failing baseline, invoked explicitly by the hosted acceptance job.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { JSDOM } from 'jsdom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

await build({ entryPoints: ['App.jsx'], outfile: '.test-build/App.mjs', format: 'esm', platform: 'node', jsx: 'automatic', bundle: true, packages: 'external' });
const { default: UsageDashboard } = await import('./.test-build/App.mjs');
test('honest separate telemetry, five-minute refresh and failure state', async () => {
  const dom = new JSDOM('<div id="root"></div>', { url: 'https://fixture.invalid/' });
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const oldInterval = globalThis.setInterval; const oldClear = globalThis.clearInterval;
  let callback; let delay; let cleared = false; let calls = 0; let fail = false;
  globalThis.setInterval = (fn, ms) => { callback = fn; delay = ms; return 42; };
  globalThis.clearInterval = id => { if (id === 42) cleared = true; };
  const data = {
    observed_at: '2026-09-23T02:00:00Z', poll_interval_ms: 300000,
    account: { status: 'current', source: 'codex-app-server', observed_at: '2026-09-23T02:00:00Z',
      windows: [{ used_percent: 26, remaining_percent: 74, resets_at: '2026-09-29T16:20:09Z', window_minutes: 10080 }] },
    factory: { source: 'provider_responses', totals: [
      { provider: 'codex-cli', input_tokens: 1234, output_tokens: 56, calls: 2, calls_with_unknown_usage: 0 },
      { provider: 'typesafe', input_tokens: null, output_tokens: 7, calls: 1, calls_with_unknown_usage: 1 },
    ] },
  };
  const fetchUsage = async () => { calls++; if (fail) throw new Error('offline'); return structuredClone(data); };
  const container = document.getElementById('root'); const root = createRoot(container);
  try {
    await act(async () => root.render(React.createElement(UsageDashboard, { fetchUsage })));
    const text = () => container.textContent.toLowerCase().replaceAll(',', '');
    assert.match(text(), /hello world/);
    assert.match(text(), /codex account/); assert.match(text(), /factory/);
    for (const value of ['26', '74', '1234', '56', '7']) assert.ok(text().includes(value), `Missing ${value}`);
    assert.match(text(), /unknown/); assert.match(text(), /typesafe|jev/);
    assert.match(text(), /updated|observed/);
    assert.equal(calls, 1); assert.equal(delay, 300000);
    data.account.status = 'stale';
    await act(async () => callback()); assert.equal(calls, 2); assert.match(text(), /stale/);
    fail = true;
    await act(async () => callback()); assert.equal(calls, 3); assert.match(text(), /unavailable|offline|failed|error/);
    await act(async () => root.unmount()); assert.ok(cleared, 'Unmount must stop polling');
  } finally {
    globalThis.setInterval = oldInterval; globalThis.clearInterval = oldClear; dom.window.close();
  }
});
