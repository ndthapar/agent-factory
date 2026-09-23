// Only these literal commands can reach a container. No caller text is used.
export const COMMANDS = Object.freeze({
  registry: "node -e 'const https=require(\"https\");const timer=setTimeout(()=>{console.log(\"registry_timeout\");process.exit(1)},10000);https.get(\"https://registry.npmjs.org/@openai%2fcodex/0.156.0\",r=>{clearTimeout(timer);console.log(\"http_\"+r.statusCode);r.destroy()}).on(\"error\",e=>{clearTimeout(timer);const codes=[\"ENOTFOUND\",\"EAI_AGAIN\",\"ECONNRESET\",\"ECONNREFUSED\",\"UNABLE_TO_VERIFY_LEAF_SIGNATURE\",\"SELF_SIGNED_CERT_IN_CHAIN\",\"CERT_HAS_EXPIRED\"];console.log(codes.includes(e.code)?e.code:\"network_error\");process.exitCode=1})'",
  bootstrap: 'npm install --prefix /opt/hosted-codex --ignore-scripts --no-audit --no-fund --save-exact --fetch-retries=0 --fetch-timeout=20000 --registry=https://registry.npmjs.org @openai/codex@0.156.0',
  codex: '/opt/hosted-codex/node_modules/.bin/codex --version',
  node: 'node -e \'if (2 + 2 !== 4) process.exit(1); console.log("node-ok")\'',
  python: 'python3 -c \'assert 2 + 2 == 4; print("python-ok")\'',
});
export const ALLOWED_HOSTS = Object.freeze(['registry.npmjs.org', 'auth.openai.com', 'chatgpt.com', 'api.openai.com']);
export type Action = 'bootstrap' | 'checks';
export type ExecResult = { success: boolean; exitCode: number; stdout: string; stderr: string };
export type ExecPort = {
  exec(command: string, options: { timeout: number }): Promise<ExecResult>;
  destroy(): Promise<void>;
};
export type Outcome = { status: number; data: Record<string, unknown> };

export async function runFixedAction(action: Action, port: ExecPort): Promise<Outcome> {
  if (action !== 'bootstrap' && action !== 'checks') {
    return {status: 400, data: {error: 'unsupported_action'}};
  }
  let phase: 'registry_probe' | 'install' | 'checks' = action === 'bootstrap' ? 'registry_probe' : 'checks';
  let registry: string | null = null;
  try {
    if (action === 'bootstrap') {
      const probe = await port.exec(COMMANDS.registry, {timeout: 15000});
      const safe = ['http_200','http_403','http_404','http_429','http_500','registry_timeout','ENOTFOUND','EAI_AGAIN','ECONNRESET','ECONNREFUSED','UNABLE_TO_VERIFY_LEAF_SIGNATURE','SELF_SIGNED_CERT_IN_CHAIN','CERT_HAS_EXPIRED','network_error'];
      registry = safe.includes(probe.stdout.trim()) ? probe.stdout.trim() : 'unknown';
      if (!probe.success || probe.exitCode !== 0 || registry !== 'http_200') return {status: 502, data: {error: 'registry_unavailable', phase, registry}};
      phase = 'install';
      const install = await port.exec(COMMANDS.bootstrap, {timeout: 120_000});
      if (!install.success || install.exitCode !== 0) {
        const known = ['ETIMEDOUT', 'ECONNRESET', 'ENOTFOUND', 'EAI_AGAIN', 'ECONNREFUSED', 'E403', 'E404', 'E500', 'ENOSPC', 'ENOMEM', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'SELF_SIGNED_CERT_IN_CHAIN', 'CERT_HAS_EXPIRED'];
        const reason = known.find(code => install.stderr.includes(`code ${code}`)) ?? 'unknown';
        return {status: 502, data: {error: 'bootstrap_failed', phase, reason, registry}};
      }
    }
    phase = 'checks';
    const checks: Record<string, boolean> = {};
    for (const name of ['codex', 'node', 'python'] as const) {
      const result = await port.exec(COMMANDS[name], {timeout: 10_000});
      const expected = {codex: 'codex-cli 0.156.0', node: 'node-ok', python: 'python-ok'}[name];
      checks[name] = result.success && result.exitCode === 0 && result.stdout.trim() === expected;
    }
    const passed = Object.values(checks).every(Boolean);
    return {status: passed ? 200 : 502, data: {
      ok: passed, checks, codexVersion: '0.156.0',
      authenticated: false, authPersistence: 'encrypted_host_storage_after_login',
    }};
  } catch {
    // SDK timeouts do not terminate the underlying process.
    let cleanup: 'destroyed' | 'unconfirmed' = 'unconfirmed';
    try { await port.destroy(); cleanup = 'destroyed'; } catch { /* Never log SDK errors. */ }
    return {status: 502, data: {error: 'runtime_failed', phase, cleanup, registry}};
  }
}

export type AuthAction = 'auth/start' | 'auth/status' | 'account/rate-limits';
export type RunnerPort = { run(action: Action): Promise<Outcome>; auth(action: AuthAction): Promise<Outcome> };
// Invoked only by Cloudflare's authenticated Workflows control plane.
// Fixed operations have no command, URL, credential or arbitrary payload input.
export async function runOperation(payload: unknown, runner: RunnerPort): Promise<Outcome> {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload) ||
      Object.keys(payload).length !== 1 || !Object.hasOwn(payload, 'action')) {
    return {status: 400, data: {error: 'invalid_operation'}};
  }
  const action = (payload as {action: unknown}).action;
  if (action === 'bootstrap' || action === 'checks') return runner.run(action);
  if (action === 'auth/start' || action === 'auth/status' || action === 'account/rate-limits') return runner.auth(action);
  return {status: 400, data: {error: 'unsupported_action'}};
}
function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(data), {status, headers: {
    'content-type': 'application/json', 'cache-control': 'no-store',
    'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer',
  }});
}
async function authorized(header: string | null, token: string | undefined): Promise<boolean> {
  if (!token || token.length < 32 || !header || header.length > 1024) return false;
  const encode = new TextEncoder();
  const [actual, expected] = await Promise.all([
    crypto.subtle.digest('SHA-256', encode.encode(header)),
    crypto.subtle.digest('SHA-256', encode.encode(`Bearer ${token}`)),
  ]);
  const a = new Uint8Array(actual), b = new Uint8Array(expected);
  let different = 0;
  for (let i = 0; i < a.length; i++) different |= a[i]! ^ b[i]!;
  return different === 0;
}
export async function handle(request: Request, token: string | undefined, runner: RunnerPort): Promise<Response> {
  if (!(await authorized(request.headers.get('authorization'), token))) {
    return json({error: 'unauthorized'}, 401);
  }
  const url = new URL(request.url);
  // Reject payloads/queries before dispatch rather than parsing command inputs.
  if (url.search || request.body !== null) return json({error: 'inputs_not_supported'}, 400);
  if (request.method === 'GET' && url.pathname === '/status') {
    return json({prototype: true, liveExecutionVerified: false,
      capabilities: ['bootstrap', 'checks', 'auth/start', 'auth/status', 'account/rate-limits'],
      authentication: 'managed_hosted_auth_with_encrypted_persistence',
      rateLimits: null}, 200);
  }
  const deferred: Record<string, string> = {
    '/auth/start': 'POST', '/auth/status': 'GET', '/account/rate-limits': 'GET',
  };
  if (Object.hasOwn(deferred, url.pathname)) {
    if (request.method !== deferred[url.pathname]) return json({error: 'method_not_allowed'}, 405);
    try {
      const result = await runner.auth(url.pathname.slice(1) as AuthAction);
      return json(result.data, result.status);
    } catch {return json({error: 'auth_bridge_unavailable'}, 502);}
  }
  if (url.pathname === '/bootstrap' || url.pathname === '/checks') {
    if (request.method !== 'POST') return json({error: 'method_not_allowed'}, 405);
    try {
      const result = await runner.run(url.pathname === '/bootstrap' ? 'bootstrap' : 'checks');
      return json(result.data, result.status);
    } catch { return json({error: 'runtime_unavailable'}, 502); }
  }
  return json({error: 'not_found'}, 404);
}
