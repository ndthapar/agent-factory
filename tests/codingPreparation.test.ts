import { afterEach, expect, it } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const dirs: string[] = [];
afterEach(() => dirs.splice(0).forEach(p => rmSync(p, { recursive: true, force: true })));
function fixture(scenario: 'stale' | 'nofit' | 'failed') {
  const root = mkdtempSync(join(tmpdir(), 'factory-preparation-')); dirs.push(root);
  const ev = join(root, 'evidence'); mkdirSync(ev);
  const request = { contract_version: '1', project_id: 'agent-mesh', goal: 'fixture', tasks: [{ agent_key: 'coder', role: 'code', brief: 'fixture', scope_in: 'fixture', scope_out: 'no accounts', output_contract: 'fixed checks', required_tools: [], taxonomy: { version: 'swe-qa-pro-2603.16124v1', status: 'unmapped', category_ids: [] } }] };
  const policy = { request: { projects: ['agent-mesh'], roles: ['code'] }, catalog: [], category_ids: [], allowed_tools: [], relevance_threshold: 0.8,
    routes: [{ id: 'gpt', provider: 'codex-cli', model: 'gpt-6-sol', effort: 'medium', roles: ['planner', 'code', 'review'], tools: [], projects: ['agent-mesh'], available: true, description: 'fixture' }] };
  const assignment = { id: 'fixture', repository: join(root, 'missing'), base: 'HEAD', allowed_files: ['value.py'], checks: [['python3', '-c', 'pass']] };
  for (const [name, value] of Object.entries({ request, policy, assignment })) writeFileSync(join(root, name + '.json'), JSON.stringify(value));
  writeFileSync(join(root, 'key'), 'TYPESAFE_API_KEY=apikey_SYNTHETIC_FIXTURE\n', { mode: 0o600 });
  writeFileSync(join(root, 'mock.mjs'), `globalThis.fetch=async (_url, init) => {const q=JSON.parse(init.body);return Response.json({model:'jev-test', usage:{input_tokens:20,output_tokens:5},answers:Object.fromEntries(Object.entries(q.questions).map(([id,v])=>[id,{type:'choice',choice:'${scenario === 'nofit' ? 'none' : 'gpt'}',confidence:1,probabilities:{none:${scenario === 'nofit' ? 1 : 0},gpt:${scenario === 'nofit' ? 0 : 1}}}]))});};`);
  if (scenario === 'stale') {
    mkdirSync(join(ev, 'fixture')); writeFileSync(join(ev, 'fixture', 'receipt.json'), JSON.stringify({ id: 'fixture', state: 'verified', fingerprint: 'unrelated-old-assignment' }));
  }
  const child = spawnSync(process.execPath, ['--import', join(root, 'mock.mjs'), resolve('scripts/prepare-coding-job.mjs'), '--request', join(root, 'request.json'), '--policy', join(root, 'policy.json'), '--assignment', join(root, 'assignment.json'), '--evidence', ev, '--key-file', join(root, 'key'), '--run-local'], { encoding: 'utf8', timeout: 15_000 });
  return { child, directory: join(ev, 'fixture-preparation') };
}
it('rejects stale runner success before any model dispatch', () => {
  const { child, directory } = fixture('stale');
  expect(child.status).toBe(1); expect(child.stdout).not.toContain('verified');
  expect(child.stderr).toContain('already exists');
  expect(readdirSync(directory).filter(x => x.startsWith('provider-'))).toHaveLength(0);
});
it('cannot report success after a failed actual runner invocation', () => {
  const { child, directory } = fixture('failed');
  expect(child.status).toBe(1); expect(child.stdout).not.toContain('verified');
  const result = JSON.parse(readFileSync(join(directory, 'execution.json'), 'utf8'));
  expect(result.exit).not.toBe(0); expect(result.state).toBe('blocked');
});
it('persists provider tokens on a valid no-fit response', () => {
  const { child, directory } = fixture('nofit'); expect(child.status).toBe(1);
  const receipt = readdirSync(directory).find(x => x.startsWith('provider-'))!;
  expect(JSON.parse(readFileSync(join(directory, receipt), 'utf8')).usage).toEqual({ input_tokens: 20, output_tokens: 5 });
});
