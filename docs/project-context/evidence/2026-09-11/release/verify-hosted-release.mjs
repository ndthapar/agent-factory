import { pathToFileURL } from 'node:url';
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string' && value.trim().length > 0;
const nullableText = value => value === null || text(value);
const strings = value => Array.isArray(value) && value.every(text);
const noChecks = value => record(value) && value.status === 'not_run' && Array.isArray(value.evidence) && value.evidence.length === 0;
function metadata(value) {
  return record(value) && record(value.taxonomy) && value.taxonomy.version === 'swe-qa-pro-2603.16124v1' && value.taxonomy.status === 'labeled' && strings(value.taxonomy.category_ids) && value.taxonomy.category_ids.includes('0.0') && new Set(value.taxonomy.category_ids).size === value.taxonomy.category_ids.length && ['complexity','risk','uncertainty'].every(k=>nullableText(value[k])) && strings(value.required_tools);
}
function validTask(task) {
  return metadata(task) && text(task.task_id) && text(task.run_id) && ['pending','leased','done','failed'].includes(task.status) && Array.isArray(task.attempts) && task.attempts.every(a=>record(a) && text(a.attempt_id) && a.task_id===task.task_id && a.run_id===task.run_id && a.project_id==='agent-mesh' && ['succeeded','failed'].includes(a.status) && nullableText(a.provider) && nullableText(a.model) && text(a.runtime) && metadata(a.metadata) && noChecks(a.checks) && noChecks(a.review) && nullableText(a.error) && Array.isArray(a.model_attempts) && a.model_attempts.every(m=>record(m)&&text(m.provider)&&text(m.model)&&['started','succeeded','failed'].includes(m.status))) && Array.isArray(task.task_reviews) && task.task_reviews.every(r=>record(r) && Number.isInteger(r.review_id) && r.task_id===task.task_id && r.run_id===task.run_id && ['pass','fix','reject'].includes(r.verdict));
}
const origin = 'https://agent-factory.ndthapar.workers.dev';
export async function verifyHostedRelease(token, fetchImpl = fetch) {
  if (typeof token !== 'string' || !token.trim()) return { state: 'blocked', reason: 'Supply the existing FACTORY_ADMIN_TOKEN through your authorized local secret mechanism; never paste it in chat.', checks: [] };
  const version = 'swe-qa-pro-2603.16124v1';
  const query = '/tasks?project_id=agent-mesh&category_id=0.0&taxonomy_version=' + version;
  const cases = [
    { name: 'health', path: '/health', auth: false, expected: 200, kind: 'health' },
    { name: 'unauthenticated retrieval rejected', path: query, auth: false, expected: 401, kind: 'unauthorized' },
    { name: 'authenticated category retrieval', path: query, auth: true, expected: 200, kind: 'tasks' },
    { name: 'unsupported taxonomy version rejected', path: query.replace(version, 'unsupported'), auth: true, expected: 400, error: 'Unsupported taxonomy version or category' },
    { name: 'unknown category rejected', path: query.replace('category_id=0.0', 'category_id=999.9'), auth: true, expected: 400, error: 'Unsupported taxonomy version or category' },
    { name: 'unapproved project rejected', path: query.replace('project_id=agent-mesh', 'project_id=release-unapproved-scope'), auth: true, expected: 403, error: 'Project is not allowed' },
  ];
  const checks = [];
  for (const item of cases) {
    try {
      const response = await fetchImpl(origin + item.path, { method: 'GET', redirect: 'error', signal: AbortSignal.timeout(15000), headers: item.auth ? { authorization: 'Bearer ' + token } : {} });
      let bodyValid = false;
      if (response.status === item.expected) {
        if (item.kind === 'unauthorized') bodyValid = (await response.text()) === 'unauthorized';
        else {
          const body = await response.json();
          if (body !== null && typeof body === 'object') {
            if (item.kind === 'health') bodyValid = body.ok === true && typeof body.version === 'string' && Number.isInteger(body.tables) && body.tables > 0;
            else if (item.kind === 'tasks') bodyValid = Array.isArray(body.tasks) && body.tasks.every(validTask);
            else bodyValid = body.error === item.error;
          }
        }
      } else await response.body?.cancel();
      const passed = response.status === item.expected && bodyValid;
      checks.push({ name: item.name, expected: item.expected, actual: response.status, passed });
      if (!passed) return { state: 'failed', checks };
    } catch {
      checks.push({ name: item.name, passed: false, reason: 'Request failed or timed out; response and credential omitted' });
      return { state: 'blocked', checks };
    }
  }
  return { state: 'passed', checks, scope: 'GET-only health, authenticated retrieval and retrieval validation. No job submission, POST validation or live model execution tested.' };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await verifyHostedRelease(process.env.FACTORY_ADMIN_TOKEN);
  process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  process.exitCode = result.state === 'passed' ? 0 : 1;
}
