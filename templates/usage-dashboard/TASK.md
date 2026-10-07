# Factory acceptance job

Implement only `App.jsx`. The baseline returns nothing and must fail the fixed acceptance test. Never replace this fixture's baseline with a manual solution and call it factory output.

Export a default React component named UsageDashboard. It accepts an optional `fetchUsage` function. Its default calls the same-origin protected `/api/usage` endpoint and rejects non-OK HTTP responses. Fetch on mount, then poll every 300000 milliseconds; clear polling on unmount. Render Hello World and a small readable dashboard. Keep Codex account percentages and reset dates separate from Agent Factory GPT/Codex and Jev token totals. The response contract is demonstrated by the immutable acceptance fixture. Show provider identity, inputs and outputs, last observation time, stale account data, unavailable data and fetch failures. Null token usage means Unknown, never zero. Do not embed credentials, request other origins, mutate server state or access accounts.

Required fixed checks: `npm test` and `npm run build`. Only App.jsx may change. Tests, package scripts, lockfile, entrypoint and bundler remain parent-owned. Independent review examines the exact patch and check evidence. The resulting app is published only after verification and review, with protected usage access and no secret in the bundle.
