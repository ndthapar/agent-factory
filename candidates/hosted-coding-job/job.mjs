import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, readFile, readdir, realpath, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const FILES = Object.freeze(['App.jsx', 'TASK.md', 'acceptance.mjs', 'build.mjs', 'main.jsx', 'package.json', 'package-lock.json']);
const EXPECTED_BASELINE = Object.freeze({
  'App.jsx': '81dcd34b2dfbaec456c962457757d7dc1b6b307b41e2c5906fa4ff390a77f952',
  'TASK.md': '74a62896949e8ba2006e777b04a85898cfc00369f4a1b367c561cb963c529529',
  'acceptance.mjs': '8fe548093e7b31e07629bf3ccdabe2d3912905f27e39895df5d371d601b0810e',
  'build.mjs': 'cb7b0c5de733e371ab217c496c7da48d5f600ac982341f2b7454d667163764ff',
  'main.jsx': 'f1108d9ee906642375834a52edf85507d090527716e5c90ecf3de5c2e40c4575',
  'package.json': '5866d849d639fc4066f6ed0869e326088c792fe04cc6171c066b3b96bb9aca4f',
  'package-lock.json': '137bcdc7935796fd4291c4d93e18d3eec528ca632096905df71d242aede1d042',
});
const MODELS = new Set(['gpt-6-sol', 'gpt-6-astra', 'gpt-6-luna']);
const EFFORTS = new Set(['low', 'medium', 'high']);
const MAX_CALL_MS = 300_000;
const MAX_SOURCE_BYTES = 120_000;
const MAX_EVENT_BYTES = 4_000_000;
const DISABLED_FEATURES = Object.freeze([
  'shell_tool', 'unified_exec', 'code_mode_host', 'apps', 'plugins',
  'browser_use', 'browser_use_external', 'browser_use_full_cdp_access',
  'computer_use', 'in_app_browser', 'hooks', 'multi_agent', 'skill_search',
  'image_generation', 'view_image', 'workspace_dependencies',
]);
const sha = x => createHash('sha256').update(x).digest('hex');
const own = (x, k) => Object.prototype.hasOwnProperty.call(x, k);
const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);

export function validateAssignment(value) {
  if (!object(value) || Object.keys(value).sort().join(',') !== 'reviewer,writer') throw Error('invalid_assignment');
  for (const role of ['writer', 'reviewer']) {
    const v = value[role];
    if (!object(v) || Object.keys(v).sort().join(',') !== 'effort,model' ||
      !MODELS.has(v.model) || !EFFORTS.has(v.effort)) throw Error('invalid_assignment');
  }
  return value;
}
export function parseUsage(jsonl) {
  let completed = null, count = 0, toolSeen = false;
  for (const line of jsonl.split('\n')) {
    if (!line.trim()) continue;
    let event; try {event = JSON.parse(line);} catch {throw Error('invalid_jsonl');}
    if (!object(event) || typeof event.type !== 'string') throw Error('invalid_jsonl');
    if (event.type === 'item.started' || event.type === 'item.completed') {
      const kind = event.item?.type;
      if (typeof kind === 'string' && kind !== 'agent_message' && kind !== 'reasoning') toolSeen = true;
    }
    if (event.type === 'turn.completed') {completed = event; count++;}
  }
  if (count > 1) throw Error('ambiguous_usage');
  const usage = completed?.usage;
  const integer = n => Number.isSafeInteger(n) && n >= 0 ? n : null;
  const input = integer(usage?.input_tokens), output = integer(usage?.output_tokens);
  return {outcome: count === 1 ? 'completed' : 'unknown', input_tokens: input,
    output_tokens: output, usage_known: input !== null && output !== null, tool_seen: toolSeen};
}
export function aggregateUsage(calls) {
  const input = calls.every(x => x.input_tokens !== null) ? calls.reduce((n,x) => n + x.input_tokens, 0) : null;
  const output = calls.every(x => x.output_tokens !== null) ? calls.reduce((n,x) => n + x.output_tokens, 0) : null;
  return {input_tokens: input, output_tokens: output,
    calls: calls.length, calls_with_unknown_usage: calls.filter(x => !x.usage_known).length};
}
async function snapshot(dir) {
  const result = {};
  const realDir = await realpath(dir);
  for (const name of FILES) {
    const p = path.join(dir, name);
    const info = await stat(p);
    if (!info.isFile() || info.size > 2_000_000 || await realpath(p) !== path.join(realDir, name)) throw Error('unsafe_fixture');
    result[name] = sha(await readFile(p));
  }
  return result;
}
function unchanged(before, after, exceptApp = false) {
  return FILES.every(name => (exceptApp && name === 'App.jsx') || before[name] === after[name]);
}
function modelPrompt(task, acceptance, source) {
  return `You are producing one React component file as data. Return only the schema object with app_jsx. Do not use tools, read files, run shell commands, fetch URLs or access accounts. The controller will write App.jsx and run fixed checks. The source must be self-contained and use only React and same-origin /api/usage. Task specification:\n${task}\nAcceptance fixture:\n${acceptance}\nCurrent baseline:\n${source}`;
}
function reviewPrompt(task, acceptance, source, checks, hashes) {
  return `Independently review the exact App.jsx source below against the task and acceptance fixture. Return only the schema object with approved and findings. Approve only if checks both passed, no security issue or missing requirement exists, and findings is empty. Do not use tools, read files, run shell commands, fetch URLs or access accounts.\nTask:\n${task}\nAcceptance fixture:\n${acceptance}\nChecks and source hashes:\n${JSON.stringify({checks, hashes})}\nExact App.jsx:\n${source}`;
}
async function spawnCapture(binary, argv, {cwd, stdin = '', timeoutMs, env}) {
  return new Promise(resolve => {
    const child = spawn(binary, argv, {cwd, env, detached: true, stdio: ['pipe','pipe','pipe']});
    let stdout = '', stderrBytes = 0, done = false, timedOut = false, overflow = false;
    const kill = () => {try {process.kill(-child.pid, 'SIGKILL');} catch {try {child.kill('SIGKILL');} catch {}}};
    const finish = code => {if (done) return; done = true; clearTimeout(timer); resolve({code, stdout, timedOut, overflow, stderrBytes});};
    const timer = setTimeout(() => {timedOut = true; kill();}, timeoutMs);
    child.stdout.on('data', b => {stdout += b.toString('utf8'); if (Buffer.byteLength(stdout) > MAX_EVENT_BYTES) {overflow = true; kill();}});
    child.stderr.on('data', b => {stderrBytes += b.length; /* Never surface stderr. */});
    child.on('error', () => finish(null));
    child.on('close', code => finish(code));
    child.stdin.on('error', () => {});
    child.stdin.end(stdin);
  });
}
function isolatedEnv(codexHome, modelCall) {
  const env = {PATH: process.env.PATH || '/usr/local/bin:/usr/bin:/bin', HOME: modelCall ? codexHome : '/tmp',
    LANG: 'C.UTF-8', CI: '1'};
  if (modelCall) env.CODEX_HOME = codexHome;
  return env;
}
export async function runModel({role, assignment, prompt, schema, scratch, codexHome}, execute = spawnCapture) {
  const output = path.join(scratch, `${role}.json`);
  const argv = ['exec', '--json', '--color', 'never', '--output-schema', schema,
    '--output-last-message', output, '--sandbox', 'read-only', '--ephemeral',
    '--ignore-user-config', '--ignore-rules', '--skip-git-repo-check',
    '-C', scratch, '-m', assignment.model,
    '-c', `model_reasoning_effort="${assignment.effort}"`,
    ...DISABLED_FEATURES.flatMap(f => ['--disable', f]), '-'];
  const result = await execute('/opt/hosted-codex/node_modules/.bin/codex', argv,
    {cwd: scratch, stdin: prompt, timeoutMs: MAX_CALL_MS, env: isolatedEnv(codexHome, true)});
  let usage;
  try {usage = parseUsage(result.stdout);} catch {usage = {outcome: 'unknown', input_tokens: null, output_tokens: null, usage_known: false, tool_seen: false};}
  const evidence = {role, model: assignment.model, effort: assignment.effort, ...usage,
    process_exit_code: result.code, timed_out: Boolean(result.timedOut), output_overflow: Boolean(result.overflow)};
  if (result.code !== 0 || result.timedOut || result.overflow || usage.outcome !== 'completed' || usage.tool_seen) {
    return {ok: false, evidence};
  }
  try {
    const body = await readFile(output);
    if (body.length > MAX_SOURCE_BYTES) return {ok: false, evidence};
    return {ok: true, evidence, response: JSON.parse(body.toString('utf8'))};
  } catch {return {ok: false, evidence};}
}
function validWriter(response) {
  return object(response) && Object.keys(response).join(',') === 'app_jsx' &&
    typeof response.app_jsx === 'string' && Buffer.byteLength(response.app_jsx) <= MAX_SOURCE_BYTES &&
    response.app_jsx.includes('export default');
}
function validReview(response) {
  return object(response) && Object.keys(response).sort().join(',') === 'approved,findings' &&
    typeof response.approved === 'boolean' && Array.isArray(response.findings) &&
    response.findings.every(x => typeof x === 'string' && x.length <= 500);
}
function matchingHashes(expected, actual) {
  return object(actual) && Object.keys(actual).sort().join(',') === [...FILES].sort().join(',') &&
    FILES.every(name => actual[name] === expected[name]);
}
function unknownCall(role, assignment) {
  return {role, model: assignment.model, effort: assignment.effort, outcome: 'unknown',
    input_tokens: null, output_tokens: null, usage_known: false, tool_seen: false,
    process_exit_code: null, timed_out: false, output_overflow: false};
}
async function invokeSafe(modelPort, request) {
  try {return await modelPort.invoke(request);}
  catch {return {ok: false, evidence: unknownCall(request.role, request.assignment)};}
}
function cleanPortResult(result) {
  return {passed: result?.passed === true && result?.exit_code === 0 && !result?.timed_out && !result?.output_overflow,
    exit_code: Number.isSafeInteger(result?.exit_code) ? result.exit_code : null,
    timed_out: Boolean(result?.timed_out), output_overflow: Boolean(result?.output_overflow)};
}
export async function runJob({fixtureDir, jobDir, assignment, modelPort, checkPort}) {
  validateAssignment(assignment);
  const report = {status: 'failed', stage: 'preflight', fixture: 'usage-dashboard',
    started_at: new Date().toISOString(), calls: [], checks: {}, source_hashes: {}, usage: null};
  let scratch, staged = false, destroyed = false;
  const finish = async () => {
    if (staged && !destroyed) {
      const failedStage = report.stage;
      try {destroyed = await checkPort.destroy() === true;} catch {destroyed = false;}
      if (!destroyed) {report.stage = 'cleanup_unconfirmed'; report.failure_stage = failedStage; report.status = 'failed';}
    }
    report.build_port_destroyed = destroyed;
    report.usage = aggregateUsage(report.calls);
    report.finished_at = new Date().toISOString();
    await mkdir(jobDir, {recursive: true, mode: 0o700});
    await writeFile(path.join(jobDir, 'result.json'), JSON.stringify(report, null, 2) + '\n', {mode: 0o600});
    return report;
  };
  try {
    if (!path.isAbsolute(fixtureDir) || !path.isAbsolute(jobDir) ||
      path.resolve(fixtureDir) === path.resolve(jobDir) ||
      !path.relative(path.resolve(fixtureDir), path.resolve(jobDir)).startsWith('..')) throw Error('invalid_paths');
    if (!modelPort || !checkPort || typeof modelPort.id !== 'string' || typeof checkPort.id !== 'string' ||
      !modelPort.id || !checkPort.id || modelPort.id === checkPort.id ||
      typeof modelPort.invoke !== 'function' || typeof checkPort.assertCredentialFree !== 'function' ||
      typeof checkPort.stage !== 'function' || typeof checkPort.run !== 'function' ||
      typeof checkPort.hashes !== 'function' || typeof checkPort.destroy !== 'function') throw Error('two_isolated_ports_required');
    if (!(await checkPort.assertCredentialFree())) throw Error('credential_free_port_required');
    const baseline = await snapshot(fixtureDir);
    report.source_hashes.baseline = baseline;
    if (!matchingHashes(EXPECTED_BASELINE, baseline)) throw Error('fixture_baseline_mismatch');
    const files = {};
    for (const name of FILES) files[name] = await readFile(path.join(fixtureDir,name),'utf8');
    const packageJson = JSON.parse(files['package.json']);
    if (packageJson.scripts?.test !== 'node --test acceptance.mjs' ||
      packageJson.scripts?.build !== 'node build.mjs') throw Error('unexpected_package_scripts');
    await mkdir(jobDir, {recursive: true, mode: 0o700});
    scratch = await mkdtemp(path.join(jobDir,'scratch-'));
    await writeFile(path.join(scratch,'writer.schema.json'), await readFile(path.join(ROOT,'writer.schema.json')));
    await writeFile(path.join(scratch,'review.schema.json'), await readFile(path.join(ROOT,'review.schema.json')));
    report.stage = 'writer';
    const writer = await invokeSafe(modelPort, {role:'writer',assignment:assignment.writer,
      prompt:modelPrompt(files['TASK.md'],files['acceptance.mjs'],files['App.jsx']),
      schema:path.join(scratch,'writer.schema.json'),scratch});
    report.calls.push(writer.evidence || unknownCall('writer', assignment.writer));
    if (!writer.ok || !validWriter(writer.response)) return await finish();
    files['App.jsx'] = writer.response.app_jsx;
    const candidate = {...baseline, 'App.jsx': sha(files['App.jsx'])};
    report.source_hashes.candidate = candidate;
    report.stage = 'stage';
    // Only the seven audited fixture files cross into the credential-free port.
    staged = true;
    await checkPort.stage(files);
    if (!matchingHashes(candidate, await checkPort.hashes())) {report.stage = 'fixture_modified'; return await finish();}
    for (const command of ['install','test','build']) {
      if (!(await checkPort.assertCredentialFree())) {report.stage = 'credential_boundary'; return await finish();}
      report.stage = command;
      report.checks[command] = cleanPortResult(await checkPort.run(command));
      if (!matchingHashes(candidate, await checkPort.hashes())) {report.stage = 'fixture_modified'; return await finish();}
      if (!report.checks[command].passed) return await finish();
    }
    report.stage = 'destroy_build_port';
    destroyed = await checkPort.destroy() === true;
    if (!destroyed) {report.stage = 'cleanup_unconfirmed'; return await finish();}
    report.stage = 'review';
    const reviewer = await invokeSafe(modelPort, {role:'reviewer',assignment:assignment.reviewer,
      prompt:reviewPrompt(files['TASK.md'],files['acceptance.mjs'],files['App.jsx'],report.checks,candidate),
      schema:path.join(scratch,'review.schema.json'),scratch});
    report.calls.push(reviewer.evidence || unknownCall('reviewer', assignment.reviewer));
    if (!reviewer.ok || !validReview(reviewer.response) || !reviewer.response.approved || reviewer.response.findings.length) {
      report.review = {approved:false, findings_count:validReview(reviewer.response)?reviewer.response.findings.length:null};
      return await finish();
    }
    report.review = {approved:true, findings_count:0};
    await writeFile(path.join(jobDir,'App.jsx'),files['App.jsx'],{mode:0o600});
    report.status = 'reviewer_approved'; report.stage = 'complete';
    return await finish();
  } catch {
    if (report.stage === 'preflight') report.stage = 'preflight';
    else report.stage = 'internal_failure';
    return await finish();
  } finally {if (scratch) await rm(scratch,{recursive:true,force:true});}
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.stderr.write('Trusted model and isolated check ports are required.\n');
  process.exitCode = 2;
}
