import test from 'node:test';
import assert from 'node:assert/strict';
import {COMMANDS, handle, runFixedAction, runOperation, type ExecPort, type RunnerPort} from '../src/core.js';
const token = 'a'.repeat(40);
const success = (stdout = '') => ({success: true, exitCode: 0, stdout, stderr: ''});
test('account-authorized workflow accepts only one literal operation', async () => {
  const r = runner();
  for (const payload of [null, [], {}, {action:'exec'}, {action:'bootstrap', command:'arbitrary'}, {action:{}}]) {
    assert.equal((await runOperation(payload, r.port)).status, 400);
  }
  assert.deepEqual(r.calls, []);
  await runOperation({action:'bootstrap'}, r.port);
  await runOperation({action:'auth/status'}, r.port);
  assert.deepEqual(r.calls, ['bootstrap', 'auth/status']);
});
function request(path: string, method = 'GET', auth: string | undefined = token, body?: string) {
  return new Request(`https://test.invalid${path}`, {method, headers: auth ? {authorization: `Bearer ${auth}`} : {}, body});
}
function runner() {
  const calls: string[] = [];
  const port: RunnerPort = {
    async run(action) {calls.push(action); return {status: 200, data: {ok: true}};},
    async auth(action) {calls.push(action); return {status: 200, data: {authenticated: false}};},
  };
  return {port, calls};
}
test('missing, wrong and weak tokens do not call the runtime', async () => {
  for (const [provided, configured] of [['bad', token], ['', token], [token, undefined], ['short','short']]) {
    const r = runner();
    assert.equal((await handle(request('/bootstrap', 'POST', provided), configured, r.port)).status, 401);
    assert.deepEqual(r.calls, []);
  }
});
test('queries, bodies, unsupported paths and methods never dispatch', async () => {
  const r = runner();
  for (const req of [request('/checks?command=rm', 'POST'), request('/checks', 'POST', token, '{"command":"env"}'), request('/checks'), request('/exec', 'POST')]) {
    assert.ok((await handle(req, token, r.port)).status >= 400);
  }
  assert.deepEqual(r.calls, []);
});
test('only fixed capability routes dispatch with no-store', async () => {
  const r = runner();
  const res = await handle(request('/bootstrap', 'POST'), token, r.port);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  await handle(request('/auth/start', 'POST'), token, r.port);
  await handle(request('/auth/status'), token, r.port);
  await handle(request('/account/rate-limits'), token, r.port);
  assert.deepEqual(r.calls, ['bootstrap','auth/start','auth/status','account/rate-limits']);
});
test('bootstrap executes pinned CLI and actual language checks', async () => {
  const calls: string[] = [];
  const port: ExecPort = {async exec(command) {
    calls.push(command);
    return success(command === COMMANDS.registry ? 'http_200\n' : command === COMMANDS.codex ? 'codex-cli 0.156.0\n' : command === COMMANDS.node ? 'node-ok\n' : command === COMMANDS.python ? 'python-ok\n' : '');
  }, async destroy() {throw Error('unexpected');}};
  const out = await runFixedAction('bootstrap', port);
  assert.equal(out.status, 200);
  assert.deepEqual(calls, Object.values(COMMANDS));
  assert.equal(out.data.authenticated, false);
});
test('wrong CLI version cannot be reported as passing', async () => {
  const out = await runFixedAction('checks', {async exec() {return success('codex-cli 0.1');}, async destroy(){}});
  assert.equal(out.status, 502);
  assert.equal(out.data.ok, false);
});
test('failed install suppresses raw output and stops checking', async () => {
  let count = 0;
  const out = await runFixedAction('bootstrap', {async exec(command) {count++; if (command === COMMANDS.registry) return success('http_200'); return {success: false, exitCode: 1, stdout: 'secret', stderr: 'secret'};}, async destroy(){}});
  assert.equal(count, 2);
  assert.equal(out.status, 502);
  assert.ok(!JSON.stringify(out).includes('secret'));
});
test('timeout destroys runtime and reports cleanup honestly', async () => {
  for (const fails of [false, true]) {
    let destroyed = false;
    const out = await runFixedAction('checks', {async exec() {throw Error('secret');}, async destroy(){destroyed = true; if (fails) throw Error('secret');}});
    assert.equal(destroyed, true);
    assert.equal(out.data.cleanup, fails ? 'unconfirmed' : 'destroyed');
    assert.ok(!JSON.stringify(out).includes('secret'));
  }
});
test('status is not live proof and causes no container start', async () => {
  const r = runner();
  const body = await (await handle(request('/status'), token, r.port)).json();
  assert.equal(body.liveExecutionVerified, false);
  assert.deepEqual(r.calls, []);
});

test('installation diagnostics expose only allowlisted error classes', async () => {
  for (const [stderr, reason] of [['npm error code E403\nsecret fixture value', 'E403'], ['npm error code PRIVATE_SECRET', 'unknown']]) {
    const result = await runFixedAction('bootstrap', {async exec(command){if (command === COMMANDS.registry) return success('http_200'); return {success:false,exitCode:1,stdout:'private output',stderr};},async destroy(){}});
    assert.deepEqual(result, {status:502,data:{error:'bootstrap_failed',phase:'install',reason,registry:'http_200'}});
  }
  assert.match(COMMANDS.bootstrap, /--fetch-retries=0 --fetch-timeout=20000/);
});

test('failed registry probe prevents install and suppresses unknown output', async () => {
  let calls=0;
  const out=await runFixedAction('bootstrap',{async exec(){calls++;return {success:false,exitCode:1,stdout:'private provider body',stderr:'secret'};},async destroy(){}});
  assert.equal(calls,1);
  assert.deepEqual(out,{status:502,data:{error:'registry_unavailable',phase:'registry_probe',registry:'unknown'}});
});
