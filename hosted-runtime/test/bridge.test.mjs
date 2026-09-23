import test from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {PassThrough} from 'node:stream';
import {shapeDevice, shapeAccount, shapeLimits, makeRpc, makeHandler} from '../runtime/bridge.mjs';

test('device response permits only code and exact verification URL', () => {
  const shaped = shapeDevice({type:'chatgptDeviceCode', verificationUrl:'https://auth.openai.com/codex/device', userCode:'ABCD-1234', loginId:'secret', accessToken:'secret'});
  assert.deepEqual(Object.keys(shaped), ['verificationUrl','userCode','persistence']);
  assert.ok(!JSON.stringify(shaped).includes('secret'));
  for (const verificationUrl of ['http://auth.openai.com/codex/device', 'https://evil.invalid/', 'https://auth.openai.com/codex/device?token=secret']) {
    assert.throws(() => shapeDevice({type:'chatgptDeviceCode', verificationUrl, userCode:'ABCD-1234'}));
  }
});
test('account identity and token fields are not returned', () => {
  assert.deepEqual(shapeAccount({account:{type:'chatgpt', email:'private@example.invalid', token:'secret'}}), {authenticated:true,persistence:'pending_host_storage'});
  assert.equal(shapeAccount({account:null}).authenticated, false);
});
test('rate limits preserve unknown and strip credits/tokens', () => {
  const out = shapeLimits({rateLimitsByLimitId:{codex:{primary:{usedPercent:25, windowDurationMins:10080,resetsAt:1790698809,secret:'secret'},secondary:null}}, credits:{secret:'secret'}});
  assert.equal(out.limits[0].primary.remainingPercent,75);
  assert.equal(out.limits[0].secondary,null);
  assert.ok(!JSON.stringify(out).includes('secret'));
  assert.equal(shapeLimits({rateLimits:{primary:{usedPercent:NaN}}}).limits[0].primary,null);
});
function child() {const c = new EventEmitter(); c.stdin = new PassThrough(); c.stdout = new PassThrough(); c.kill = () => c.emit('exit'); return c;}
test('stdio waits for initialize before initialized notification', async () => {
  const c = child(), sent=[];
  c.stdin.on('data', b => sent.push(JSON.parse(b.toString())));
  const rpc = makeRpc(c, 1000);
  const init = rpc.initialize();
  assert.equal(sent.length,1);
  assert.equal(sent[0].method,'initialize');
  c.stdout.write(JSON.stringify({id:sent[0].id,result:{userAgent:'ignored'}})+'\n');
  await init;
  assert.equal(sent[1].method,'initialized');
  await assert.rejects(rpc.request('turn/start', {}));
  await assert.rejects(rpc.request('account/rateLimitResetCredit/consume', {}));
});
test('RPC rejects errors without exposing original error text', async () => {
  const c = child(); let id;
  c.stdin.on('data', b => {id=JSON.parse(b.toString()).id;});
  const rpc = makeRpc(c,1000);
  const result = rpc.request('account/read', {refreshToken:false});
  c.stdout.write(JSON.stringify({id,error:{message:'secret'}})+'\n');
  await assert.rejects(result, e => !e.message.includes('secret'));
});
async function invoke(handler, method, url) {
  let status, data;
  const res={setHeader(){},writeHead(s){status=s;},end(s){data=JSON.parse(s);}};
  await handler({method,url,headers:{}},res);
  return {status,data};
}
test('device start is idempotent within one bridge lifetime', async () => {
  let calls=0;
  const h=makeHandler({async request(method,params){if (method === 'account/read') return {account:null}; calls++; assert.equal(method,'account/login/start'); assert.deepEqual(params,{type:'chatgptDeviceCode'}); return {type:'chatgptDeviceCode',verificationUrl:'https://auth.openai.com/codex/device',userCode:'ABCD-1234'};}});
  assert.equal((await invoke(h,'POST','/auth/start')).status,200);
  assert.equal((await invoke(h,'POST','/auth/start')).status,200);
  assert.equal(calls,1);
});
test('unauthenticated usage does not query account limits', async () => {
  const methods=[];
  const h=makeHandler({async request(method){methods.push(method); return {account:null};}});
  assert.equal((await invoke(h,'GET','/account/rate-limits')).status,409);
  assert.deepEqual(methods,['account/read']);
});

test('existing hosted login is reused without a new authorization', async () => {
  const methods=[];
  const h=makeHandler({async request(method){methods.push(method); return {account:{type:'chatgpt'}};}});
  const result=await invoke(h,'POST','/auth/start');
  assert.equal(result.status,200); assert.equal(result.data.authenticated,true);
  assert.deepEqual(methods,['account/read']);
});
