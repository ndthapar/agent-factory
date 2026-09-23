import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync } from 'node:fs';

const record = x => x !== null && typeof x === 'object' && !Array.isArray(x) ? x : {};
export function shapeDevice(value) {
  const v = record(value);
  if (v.type !== 'chatgptDeviceCode' || v.verificationUrl !== 'https://auth.openai.com/codex/device' ||
      typeof v.userCode !== 'string' || !/^[A-Z0-9-]{4,32}$/.test(v.userCode)) throw Error('invalid_device_response');
  // Never return loginId, OAuth tokens, or any unrecognized property.
  return {verificationUrl: v.verificationUrl, userCode: v.userCode, persistence: 'pending_host_storage'};
}
function windowValue(value) {
  const v = record(value);
  if (typeof v.usedPercent !== 'number' || !Number.isFinite(v.usedPercent) || v.usedPercent < 0 || v.usedPercent > 100 ||
      !Number.isSafeInteger(v.windowDurationMins) || v.windowDurationMins <= 0 ||
      !Number.isSafeInteger(v.resetsAt) || v.resetsAt <= 0) return null;
  return {usedPercent: v.usedPercent, remainingPercent: 100 - v.usedPercent,
    windowDurationMins: v.windowDurationMins, resetsAt: v.resetsAt};
}
export function shapeLimits(value) {
  const v = record(value);
  const rows = Object.entries(record(v.rateLimitsByLimitId)).slice(0, 20);
  if (!rows.length && v.rateLimits) rows.push(['codex', v.rateLimits]);
  return {observedAt: new Date().toISOString(), scope: 'account',
    limits: rows.filter(([id]) => /^[a-zA-Z0-9_-]{1,80}$/.test(id)).map(([id, raw]) => {
      const r = record(raw);
      return {id, primary: windowValue(r.primary), secondary: windowValue(r.secondary)};
    })};
}
export function shapeAccount(value) {
  const a = record(record(value).account);
  return {authenticated: a.type === 'chatgpt', persistence: 'pending_host_storage'};
}

// One private stdio connection. No thread/turn/reset/email methods are exposed.
export function makeRpc(child, timeoutMs = 20_000) {
  let counter = 0, buffer = '', dead = false;
  const pending = new Map();
  function stop() {
    dead = true;
    for (const p of pending.values()) {clearTimeout(p.timer); p.reject(Error('app_server_unavailable'));}
    pending.clear();
  }
  child.on('error', stop);
  child.on('exit', stop);
  child.stdin.on('error', stop);
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', chunk => {
    buffer += chunk;
    if (buffer.length > 262144) {child.kill(); stop(); return;}
    let at;
    while ((at = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, at); buffer = buffer.slice(at + 1);
      let message; try {message = record(JSON.parse(line));} catch {continue;}
      const p = pending.get(message.id);
      if (!p) continue; // Notifications and server requests are not relayed/logged.
      pending.delete(message.id); clearTimeout(p.timer);
      if (message.error) p.reject(Error('app_server_request_failed'));
      else p.resolve(message.result);
    }
  });
  function request(method, params) {
    if (!['initialize','account/login/start','account/read','account/rateLimits/read'].includes(method)) {
      return Promise.reject(Error('unsupported_method'));
    }
    if (dead) return Promise.reject(Error('app_server_unavailable'));
    const id = ++counter;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {pending.delete(id); reject(Error('app_server_timeout'));}, timeoutMs);
      pending.set(id, {resolve, reject, timer});
      child.stdin.write(JSON.stringify({id, method, ...(params === undefined ? {} : {params})}) + '\n');
    });
  }
  async function initialize() {
    await request('initialize', {clientInfo: {name: 'agent_factory_runtime', title: 'Agent Factory Runtime', version: '0.1.0'}});
    child.stdin.write(JSON.stringify({method: 'initialized', params: {}}) + '\n');
  }
  return {request, initialize};
}
export function makeHandler(rpc) {
  let device = null, starting = false;
  return async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    const send = (status, data) => {res.writeHead(status); res.end(JSON.stringify(data));};
    if (req.headers.origin || req.headers['transfer-encoding'] ||
        (req.headers['content-length'] && req.headers['content-length'] !== '0')) return send(400, {error: 'inputs_not_supported'});
    try {
      if (req.method === 'POST' && req.url === '/auth/start') {
        const account = shapeAccount(await rpc.request('account/read', {refreshToken: false}));
        if (account.authenticated) return send(200, account);
        if (starting) return send(409, {error: 'login_starting'});
        if (device) return send(200, device);
        starting = true;
        try {device = shapeDevice(await rpc.request('account/login/start', {type: 'chatgptDeviceCode'}));}
        finally {starting = false;}
        return send(200, device);
      }
      if (req.method === 'GET' && req.url === '/auth/status') {
        return send(200, shapeAccount(await rpc.request('account/read', {refreshToken: false})));
      }
      if (req.method === 'GET' && req.url === '/account/rate-limits') {
        const account = shapeAccount(await rpc.request('account/read', {refreshToken: false}));
        if (!account.authenticated) return send(409, {error: 'login_required'});
        return send(200, shapeLimits(await rpc.request('account/rateLimits/read')));
      }
      return send(404, {error: 'not_found'});
    } catch {return send(502, {error: 'app_server_request_failed'});}
  };
}

export async function start() {
  process.umask(0o077);
  mkdirSync('/tmp/hosted-codex-home', {recursive: true, mode: 0o700});
  const child = spawn('/opt/hosted-codex/node_modules/.bin/codex', [
    '-c', 'cli_auth_credentials_store="file"',
    '-c', 'forced_login_method="chatgpt"',
    'app-server', '--listen', 'stdio://',
  ], {cwd: '/tmp/hosted-codex-home', stdio: ['pipe','pipe','ignore'], env: {
    PATH: '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin',
    HOME: '/tmp/hosted-codex-home', CODEX_HOME: '/tmp/hosted-codex-home',
    RUST_LOG: 'off',
  }});
  const rpc = makeRpc(child);
  try {await rpc.initialize();} catch {child.kill('SIGKILL'); return process.exit(1);}
  const server = createServer(makeHandler(rpc));
  // Accessible only through containerFetch. No exposePort/proxy route exists.
  server.listen(8789, '0.0.0.0');
  const expire = () => {server.close(); child.kill('SIGKILL'); process.exit(0);};
  setTimeout(expire, 15 * 60_000);
  child.on('exit', () => {server.close(); process.exit(1);});
  process.on('SIGTERM', expire);
  process.on('SIGINT', expire);
}
if (process.argv[1] === '/opt/hosted-runtime/bridge.mjs') await start();
